(() => {
  const canvas = document.querySelector('#runner');
  const ctx = canvas.getContext('2d');
  const action = document.querySelector('#game-action');
  const pause = document.querySelector('#game-pause');
  const status = document.querySelector('#game-status');
  const scoreText = document.querySelector('#score');
  const bestText = document.querySelector('#best');
  const width = canvas.width;
  const ground = 242;
  const playerX = 88;
  const playerHeight = 64;
  let best = 0;
  try { best = Number(localStorage.getItem('brick-hop-best')) || 0; } catch {}
  bestText.textContent = best;

  let mode = 'ready';
  let score = 0;
  let distance = 0;
  let height = 0;
  let velocity = 0;
  let previous = 0;
  let frame = 0;
  let obstacles = [];
  const palette = [
    ['#c63d4c','#fa6271','#8b233d'],
    ['#d98a23','#ffd66c','#a75b19'],
    ['#267d74','#5ac7a5','#17564f']
  ];

  function block(x, y, w, h, [front, top, side], studs = 0) {
    ctx.fillStyle = side;
    ctx.fillRect(x + 4, y + 4, w, h - 4);
    ctx.fillStyle = front;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = top;
    ctx.fillRect(x, y, w, 5);
    for (let i = 0; i < studs; i++) {
      const center = x + w * (i + .5) / studs;
      ctx.fillRect(center - 4, y - 4, 8, 5);
    }
  }

  function obstacle(x) {
    return { x, w: 32 + Math.floor(Math.random() * 20), h: Math.random() < .42 ? 50 : 27,
      colors: palette[Math.floor(Math.random() * palette.length)] };
  }

  function draw() {
    ctx.fillStyle = '#adcef6';
    ctx.fillRect(0, 0, width, canvas.height);
    ctx.fillStyle = '#ffe7a1';
    ctx.beginPath();
    ctx.arc(628, 69, 33, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 8; i++) {
      const x = i * 114 - (distance * .18 % 114);
      const h = 16 + (i * 19 % 38);
      block(x, ground - h, 85, h, ['#87a9d3','#9abadf','#7496c3'], 4);
    }
    block(0, ground, width, 58, ['#263655','#456084','#17213a']);
    for (let x = -(distance % 30); x < width; x += 30) {
      ctx.fillStyle = '#5b789c';
      ctx.fillRect(x, ground + 14, 13, 4);
    }
    for (const item of obstacles) {
      const y = ground - item.h;
      block(item.x, y, item.w, item.h, item.colors, 3);
      if (item.h > 30) block(item.x, ground - 24, item.w, 24, item.colors);
    }
    const y = ground - playerHeight - height;
    const stride = mode === 'running' && !height ? Math.sin(distance / 13) * 4 : 0;
    block(playerX + 7, y + 47 + stride, 12, 17, ['#243655','#4b6699','#182842']);
    block(playerX + 21, y + 47 - stride, 12, 17, ['#243655','#4b6699','#182842']);
    block(playerX + 2, y + 24, 33, 25, ['#2968c0','#78b5fd','#1d498f']);
    block(playerX + 25, y + 31, 10, 14, ['#e3a734','#ffe17f','#b27821']);
    block(playerX + 6, y + 3, 25, 22, ['#efb63d','#ffe17f','#bd831a'], 1);
    ctx.fillStyle = '#203355';
    ctx.fillRect(playerX + 15, y + 10, 3, 4);
    ctx.fillRect(playerX + 24, y + 10, 3, 4);
    ctx.fillRect(playerX + 18, y + 17, 7, 2);
  }

  function setMode(next, message) {
    mode = next;
    status.textContent = message;
    action.textContent = {ready:'Play', running:'Jump', paused:'Resume', over:'Play again'}[mode];
    pause.hidden = mode !== 'running';
  }

  function tick(now) {
    const dt = Math.min(.035, (now - (previous || now)) / 1000);
    previous = now;
    const speed = 252 + Math.min(score * 14, 185);
    distance += speed * dt;
    velocity -= 1240 * dt;
    height = Math.max(0, height + velocity * dt);
    if (!height) velocity = 0;
    const last = obstacles.at(-1);
    if (last.x < width - 285) obstacles.push(obstacle(width + 28));
    for (const item of obstacles) {
      item.x -= speed * dt;
      if (item.x < playerX + 30 && item.x + item.w > playerX + 8 && height < item.h - 3) {
        setMode('over', 'Run over. Score ' + score + '. Press Space or select Play again.');
        draw();
        return;
      }
      if (!item.passed && item.x + item.w < playerX + 8) {
        item.passed = true;
        scoreText.textContent = ++score;
        if (score > best) {
          bestText.textContent = best = score;
          try { localStorage.setItem('brick-hop-best', best); } catch {}
        }
      }
    }
    obstacles = obstacles.filter(item => item.x + item.w > 0);
    draw();
    frame = requestAnimationFrame(tick);
  }

  function engage() {
    if (mode === 'running') {
      if (!height && !velocity) velocity = 445;
      return;
    }
    if (mode !== 'paused') {
      distance = height = velocity = score = 0;
      scoreText.textContent = score;
      obstacles = [obstacle(width - 180)];
    }
    previous = 0;
    setMode('running', 'Press Space or tap the game to jump.');
    frame = requestAnimationFrame(tick);
  }

  function pauseGame() {
    if (mode !== 'running') return;
    cancelAnimationFrame(frame);
    setMode('paused', 'Paused. Press Space or select Resume to continue.');
  }

  action.addEventListener('click', engage);
  canvas.addEventListener('click', engage);
  pause.addEventListener('click', () => { pauseGame(); action.focus(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) pauseGame(); });
  document.addEventListener('keydown', event => {
    if (event.code !== 'Space' || event.repeat || event.altKey || event.ctrlKey || event.metaKey ||
        event.target.closest('a, button, input, textarea, select, [contenteditable]')) return;
    event.preventDefault();
    engage();
  });

  obstacles = [obstacle(width - 155)];
  draw();
})();
