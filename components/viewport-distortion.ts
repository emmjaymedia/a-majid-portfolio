/** A single viewport mesh renderer. DOM content remains the interactive/accessibility layer. */
const vertex = `
attribute vec2 point;
uniform vec2 viewport;
uniform vec4 rect;
uniform float velocity;
varying vec2 uv;
varying vec2 local;
varying vec3 lighting;
float smoother(float t) { return t*t*t*(t*(t*6.0-15.0)+10.0); }
void main() {
  uv = point; local = point * rect.zw;
  vec2 p = rect.xy + local;
  float y = clamp(p.y / viewport.y, 0.0, 1.0);
  float zone = pow(smoothstep(.65, 1.0, y), 1.75);
  float taper = smoother(pow(clamp((y-.82)/.18, 0.0, 1.0), 2.6));
  float bend = zone - .07 * taper;
  float edge = pow(smoothstep(0.0, 1.0, clamp(1.0-min(p.x,viewport.x-p.x)/(viewport.x*.29),0.0,1.0)),1.25);
  float x = p.x - viewport.x*.5;
  p.x += x * bend * edge * (.065 + abs(velocity)*.065);
  p.y += bend * edge * (velocity*5.0 + abs(x/(viewport.x*.5))*5.0);
  lighting = vec3(y, edge, bend);
  gl_Position = vec4(p.x/viewport.x*2.0-1.0, 1.0-p.y/viewport.y*2.0, 0.0, 1.0);
}`;
const fragment = `
precision mediump float;
uniform sampler2D picture;
uniform vec2 box;
uniform vec2 imageSize;
uniform float textured;
uniform float opacity;
uniform float radius;
uniform float zoom;
uniform float cardShade;
uniform vec2 translation;
varying vec2 uv;
varying vec2 local;
varying vec3 lighting;
void main() {
  vec2 q = abs(local-box*.5)-(box*.5-vec2(radius));
  float distance = length(max(q,0.0))+min(max(q.x,q.y),0.0)-radius;
  float alpha = 1.0-smoothstep(-.75,.75,distance);
  vec4 color = vec4(vec3(17.0/255.0),1.0);
  if(textured > .5) {
    float cover = max(box.x/imageSize.x,box.y/imageSize.y);
    vec2 sampleUv = ((uv-.5-translation)/zoom)*box/(imageSize*cover)+.5;
    color = texture2D(picture,sampleUv);
  }
  float shade = max(1.0-uv.y/.3, (uv.y-.7)/.3);
  color.rgb *= 1.0-max(0.0,shade)*cardShade;
  // Very faint light on the lower curve, matching the reference's 3% gloss.
  float band = clamp((lighting.x-.82)/.18, 0.0, 1.0);
  float gloss = pow(max(0.0,sin(band*3.14159265)), .9) * smoothstep(.01,.23,lighting.z);
  color.rgb = mix(color.rgb,vec3(1.0),gloss*.03*mix(.42,1.0,lighting.y));
  float coverage = color.a*alpha*opacity;
  gl_FragColor = vec4(color.rgb*coverage,coverage);
}`;

type Surface = {
  node: HTMLElement;
  image: HTMLImageElement | HTMLVideoElement | null;
  texture: WebGLTexture | null;
  source: string;
  failedSource: string;
  visible: boolean;
};

export function connectViewportDistortion() {
  if (!window.IntersectionObserver || !window.ResizeObserver) return;
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  let disconnect: (() => void) | undefined;
  function configure() {
    disconnect?.();
    disconnect = preference.matches ? undefined : mountRenderer();
  }
  configure();
  preference.addEventListener('change', configure);
  return () => { preference.removeEventListener('change', configure); disconnect?.(); };
}

function mountRenderer(): (() => void) | undefined {
  const nodes = document.querySelectorAll<HTMLElement>('.project-card-link:not([data-image-fit=contain]), .media, .profile-panel, .project-overview, .bio-copy, .cs-panel');
  if (!nodes.length) return;
  const canvas = document.createElement('canvas');
  canvas.className = 'viewport-distortion';
  canvas.setAttribute('aria-hidden', 'true');
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true });
  if (!gl) return;
  const shaders: WebGLShader[] = [];
  let program: WebGLProgram | null = null;
  let buffer: WebGLBuffer | null = null;
  let blank: WebGLTexture | null = null;
  let contextLost = false;
  const surfaces: Surface[] = Array.from(nodes, node => ({ node, image: node.querySelector<HTMLImageElement | HTMLVideoElement>('img, video'), texture: null, source: '', failedSource: '', visible: false }));
  let frame = 0;
  let disposed = false;
  let lastTime = 0;
  let lastScroll = window.scrollY;
  let velocity = 0;
  let animateUntil = performance.now() + 2000;
  const restore = () => surfaces.forEach(({ node }) => node.classList.remove('distortion-ready'));
  function release() {
    surfaces.forEach(s => { if (s.texture) gl!.deleteTexture(s.texture); });
    if (buffer) gl!.deleteBuffer(buffer);
    if (blank) gl!.deleteTexture(blank);
    if (program) gl!.deleteProgram(program);
    shaders.forEach(s => gl!.deleteShader(s));
  }
  try {
    program = gl.createProgram();
    if (!program) throw Error('Program unavailable');
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type);
      if (!shader) throw Error('Shader unavailable');
      shaders.push(shader);
      gl.shaderSource(shader, source); gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader) || 'Shader compilation failed');
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program) || 'Program link failed');
    gl.useProgram(program);
    const vertices: number[] = [];
    // Vertical subdivisions keep the viewport edge smooth even on tall panels.
    for (let y = 0; y < 96; y++) for (let x = 0; x < 24; x++) {
      const a = x / 24, b = y / 96, c = (x + 1) / 24, d = (y + 1) / 96;
      vertices.push(a,b,c,b,a,d,a,d,c,b,c,d);
    }
    buffer = gl.createBuffer();
    if (!buffer) throw Error('Buffer unavailable');
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);
    const point = gl.getAttribLocation(program, 'point');
    gl.enableVertexAttribArray(point); gl.vertexAttribPointer(point, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const uniforms = Object.fromEntries(['viewport','rect','velocity','picture','box','imageSize','textured','opacity','radius','zoom','translation','cardShade'].map(name => [name, gl.getUniformLocation(program!, name)]));
    gl.uniform1i(uniforms.picture, 0);
    blank = gl.createTexture();
    if (!blank) throw Error('Texture unavailable');
    gl.bindTexture(gl.TEXTURE_2D,blank);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([255,255,255,255]));
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    document.body.append(canvas);

    function queue() {
      if (!frame && !disposed && !contextLost && !document.hidden) frame = requestAnimationFrame(draw);
    }
    function animate() { animateUntil = performance.now() + 800; queue(); }
    function upload(surface: Surface) {
      const image = surface.image;
      if (!image) return true;
      const video = image instanceof HTMLVideoElement ? image : null;
      // A playing video gets a fresh texture every frame; a paused one keeps its last frame.
      const source = (image.currentSrc || image.src) + (video ? `#${video.paused ? 'still' : video.currentTime}` : '');
      const ready = video ? video.readyState >= 2 && video.videoWidth > 0 : (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0;
      if (!ready || source === surface.failedSource) {
        // Keep showing the previous frame while a video seeks or loops.
        if (video && surface.source) return true;
        surface.node.classList.remove('distortion-ready');
        return false;
      }
      if (surface.source === source) return true;
      surface.node.classList.remove('distortion-ready');
      try {
        if (!surface.texture) surface.texture = gl!.createTexture();
        if (!surface.texture) return false;
        gl!.bindTexture(gl!.TEXTURE_2D, surface.texture);
        gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_S, gl!.CLAMP_TO_EDGE);
        gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_T, gl!.CLAMP_TO_EDGE);
        gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MIN_FILTER, gl!.LINEAR);
        gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MAG_FILTER, gl!.LINEAR);
        gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGBA, gl!.RGBA, gl!.UNSIGNED_BYTE, image);
        if (gl!.getError() !== gl!.NO_ERROR) throw Error('Texture upload failed');
        surface.source = source;
        return true;
      } catch { surface.failedSource = source; return false; }
    }
    function draw(time: number) {
      frame = 0;
      if (disposed || contextLost || gl!.isContextLost()) return;
      const width = window.innerWidth, height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      if (canvas.width !== Math.round(width*dpr) || canvas.height !== Math.round(height*dpr)) {
        canvas.width = Math.round(width*dpr); canvas.height = Math.round(height*dpr);
        gl!.viewport(0,0,canvas.width,canvas.height);
      }
      const dt = lastTime ? Math.max(1, Math.min(time-lastTime, 50)) : 16;
      const target = Math.max(-1,Math.min(1,(window.scrollY-lastScroll)/dt/1.8));
      velocity += (target-velocity)*(1-Math.exp(-dt/(Math.abs(target)>Math.abs(velocity)?45:105)));
      if (Math.abs(velocity)<.002 && target===0) velocity=0;
      lastTime=time; lastScroll=window.scrollY;
      gl!.clearColor(0,0,0,0); gl!.clear(gl!.COLOR_BUFFER_BIT);
      gl!.uniform2f(uniforms.viewport,width,height); gl!.uniform1f(uniforms.velocity,velocity);
      let visible = false;
      let playing = false;
      for (const surface of surfaces) {
        if (!surface.visible) continue;
        const rect = surface.node.getBoundingClientRect();
        if (rect.bottom < -30 || rect.top > height+30 || !rect.width || !rect.height) continue;
        visible = true;
        if (surface.image instanceof HTMLVideoElement && !surface.image.paused) playing = true;
        if (!upload(surface)) continue;
        const style = getComputedStyle(surface.node);
        let opacity = Number(style.opacity);
        for (let parent = surface.node.parentElement; parent && parent !== document.body; parent = parent.parentElement) opacity *= Number(getComputedStyle(parent).opacity);
        let zoom = 1, tx = 0, ty = 0;
        if (surface.image) {
          const imageStyle = getComputedStyle(surface.image);
          zoom = parseFloat(imageStyle.scale) || 1;
          if (imageStyle.transform !== 'none') {
            const matrix = new DOMMatrixReadOnly(imageStyle.transform);
            zoom *= matrix.a; tx = matrix.e/rect.width; ty = matrix.f/rect.height;
          }
          gl!.bindTexture(gl!.TEXTURE_2D,surface.texture);
        } else gl!.bindTexture(gl!.TEXTURE_2D,blank);
        gl!.uniform4f(uniforms.rect,rect.left,rect.top,rect.width,rect.height);
        gl!.uniform2f(uniforms.box,rect.width,rect.height);
        const media = surface.image;
        const naturalWidth = media instanceof HTMLVideoElement ? media.videoWidth : media?.naturalWidth;
        const naturalHeight = media instanceof HTMLVideoElement ? media.videoHeight : media?.naturalHeight;
        gl!.uniform2f(uniforms.imageSize,naturalWidth || 1,naturalHeight || 1);
        gl!.uniform1f(uniforms.textured,surface.image ? 1 : 0);
        gl!.uniform1f(uniforms.opacity,opacity);
        gl!.uniform1f(uniforms.radius,Math.min(parseFloat(style.borderRadius)||6,rect.width/2,rect.height/2));
        gl!.uniform1f(uniforms.cardShade,surface.node.classList.contains('project-card-link') ? .2 : 0);
        gl!.uniform1f(uniforms.zoom,zoom); gl!.uniform2f(uniforms.translation,tx,ty);
        gl!.drawArrays(gl!.TRIANGLES,0,vertices.length/2);
        surface.node.classList.add('distortion-ready');
      }
      if (visible && (time < animateUntil || velocity !== 0 || playing)) queue();
      else lastTime=0;
    }
    const intersection = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const surface = surfaces.find(s => s.node === entry.target);
        if (surface) surface.visible = entry.isIntersecting;
      }
      animate();
    }, { rootMargin: '30px' });
    const resize = new ResizeObserver(animate);
    surfaces.forEach(({ node, image }) => {
      intersection.observe(node); resize.observe(node);
      image?.addEventListener('load', animate);
      image?.addEventListener('loadeddata', animate);
      image?.addEventListener('play', animate);
    });
    const visibility = () => {
      cancelAnimationFrame(frame); frame = 0; lastTime=0; lastScroll=window.scrollY; velocity=0;
      if (!document.hidden) animate();
    };
    const lost = (event: Event) => { event.preventDefault(); contextLost=true; restore(); canvas.style.visibility='hidden'; cancelAnimationFrame(frame); frame=0; };
    // A lost GPU context deliberately stays on the readable DOM fallback until navigation.
    canvas.addEventListener('webglcontextlost', lost);
    window.addEventListener('scroll', animate, { passive: true });
    window.addEventListener('resize', animate);
    document.addEventListener('pointerover', animate);
    document.addEventListener('pointerout', animate);
    document.addEventListener('focusin', animate);
    document.addEventListener('focusout', animate);
    document.addEventListener('visibilitychange', visibility);
    animate();
    return () => {
      disposed=true; cancelAnimationFrame(frame); restore();
      intersection.disconnect(); resize.disconnect();
      surfaces.forEach(({ image }) => { image?.removeEventListener('load',animate); image?.removeEventListener('loadeddata',animate); image?.removeEventListener('play',animate); });
      window.removeEventListener('scroll',animate); window.removeEventListener('resize',animate);
      document.removeEventListener('pointerover',animate); document.removeEventListener('pointerout',animate);
      document.removeEventListener('focusin',animate); document.removeEventListener('focusout',animate);
      document.removeEventListener('visibilitychange',visibility); canvas.removeEventListener('webglcontextlost',lost);
      release(); canvas.remove();
      gl!.getExtension('WEBGL_lose_context')?.loseContext();
    };
  } catch (error) {
    console.warn("Viewport distortion unavailable:", error);
    restore(); release(); canvas.remove();
  }
}
