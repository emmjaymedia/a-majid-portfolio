(() => {
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(min-width: 761px) and (min-height: 540px)');
  const themeToggle = document.querySelector('.theme-toggle');
  const menuToggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.site-menu');
  const stage = document.querySelector('.hero-stage');
  const title = stage.querySelector('h1');
  const canvas = stage.querySelector('canvas');
  const context = canvas.getContext('2d');
  const statement = document.querySelector('.hero-statement');
  const gallery = document.querySelector('.work-gallery');
  const projectList = gallery.querySelector('.project-list');
  const projectProgress = gallery.querySelector('.project-progress');
  const projectPin = gallery.querySelector('.project-pin');
  const projectHeading = projectPin.querySelector('.project-pin-heading');
  const projectCount = projectHeading.querySelector('span');
  const viewToggle = document.querySelector('.view-toggle');
  const filters = [...document.querySelectorAll('.project-filters button')];
  const tabs = [...document.querySelectorAll('[data-hat]')];
  const roles = ['Product Engineer', 'UX Researcher', 'Product Designer', 'Full-stack Developer'];
  const particles = Array.from({length: 780}, (_, index) => ({
    angle: index * 2.399963,
    position: (index + .5) / 780,
    radius: .4 + index % 7 * .19,
    brightness: .22 + index % 13 * .037
  }));

  let motion = false;
  let activeFilter = 'all';
  let scrollView = true;
  let frame = 0;
  let width = 0;
  let height = 0;
  let heroVisible = true;
  let heroStarted = performance.now();
  let shownTitle = '';
  let defaultTitle = ['Product', 'Engineer'];
  let pointer = null;
  let statementWords = [];
  let statementText = '';
  let dark = false;
  let activeProject;
  let visibleProjects = [];
  const enteringObserver = 'IntersectionObserver' in window && new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      delete entry.target.dataset.entering;
      enteringObserver.unobserve(entry.target);
    }
  }, {threshold: .13});

  function read(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }

  function save(key, value) {
    try { localStorage.setItem(key, value); } catch {}
  }

  function applyTheme(theme) {
    dark = theme === 'dark';
    root.dataset.theme = dark ? 'dark' : 'light';
    themeToggle.setAttribute('aria-pressed', String(dark));
    document.querySelector('meta[name="theme-color"]').content = dark ? '#181916' : '#f1f1ed';
    schedule();
  }

  function applyMotion() {
    motion = !reduced.matches;
    root.dataset.motion = motion ? 'on' : 'off';
    heroStarted = performance.now();
    if (!motion) displayRole(defaultTitle);
    if (!motion) projectList.querySelectorAll('[data-entering]').forEach(card => delete card.dataset.entering);
    schedule();
  }

  function toggleMenu(open) {
    menu.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
  }

  function displayRole(lines) {
    const value = lines.join('\n');
    if (value === shownTitle) return;
    shownTitle = value;
    title.replaceChildren(...lines.map(line => {
      const span = document.createElement('span');
      span.textContent = line;
      return span;
    }));
  }

  function animateTitle(now) {
    const elapsed = now - heroStarted;
    const index = Math.floor(elapsed / 4100) % roles.length;
    const lines = index === 0 ? defaultTitle : roles[index].split(' ');
    const withinRole = elapsed % 4100;
    const symbols = '·+×░/';
    if (elapsed < 4100 || withinRole >= 240) {
      displayRole(lines);
      return;
    }
    const step = Math.floor(withinRole / 45);
    displayRole(lines.map(line => [...line].map((letter, offset) =>
      letter === ' ' || offset < line.length * step / 5 ? letter : symbols[(offset + step) % symbols.length]
    ).join('')));
  }

  function drawField(time) {
    if (!context || !width || !height) return;
    context.clearRect(0, 0, width, height);
    const scale = Math.min(width, height);
    context.fillStyle = dark ? '#ffe2a2' : '#8e5832';
    for (const {angle, position, radius, brightness} of particles) {
      const t = position * Math.PI * 2;
      const x = width * .52 + Math.cos(t * 2 + time) * width * .34 + Math.cos(angle) * scale * .053;
      const y = height * .49 + Math.sin(t * 3 - time) * height * .30 + Math.sin(angle) * scale * .051;
      const distance = pointer ? Math.hypot(pointer.x - x, pointer.y - y) : Infinity;
      const strength = Math.max(0, 1 - distance / 160);
      const shimmer = .78 + Math.sin(angle + time * 11) * .22;
      context.globalAlpha = Math.min(1, brightness * shimmer * (dark ? 1 : .65) + strength * .32);
      context.beginPath();
      context.arc(x + strength * 9 * Math.cos(angle), y + strength * 9 * Math.sin(angle), radius + strength * 1.3, 0, Math.PI * 2);
      context.fill();
    }
    context.globalAlpha = 1;
  }

  function sizeField() {
    if (!context) return;
    width = stage.clientWidth;
    height = stage.clientHeight;
    const ratio = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    schedule();
  }

  function prepareStatement() {
    const text = statement.textContent;
    if (text === statementText) return;
    statementText = text;
    const walker = document.createTreeWalker(statement, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    statementWords = [];
    for (const node of nodes) {
      if (node.parentElement.classList.contains('reveal-word')) {
        statementWords.push(node.parentElement);
        continue;
      }
      const words = node.textContent.split(/(\s+)/);
      node.replaceWith(...words.map(word => {
        if (!word.trim()) return document.createTextNode(word);
        const span = document.createElement('span');
        span.className = 'reveal-word';
        span.textContent = word;
        statementWords.push(span);
        return span;
      }));
    }
    schedule();
  }

  function updateStatement() {
    const rect = statement.getBoundingClientRect();
    const progress = Math.min(1, Math.max(0, (innerHeight * .96 - rect.top) / (innerHeight * .32)));
    statementWords.forEach((word, index) => {
      const opacity = motion ? Math.min(1, .32 + Math.max(0, progress * statementWords.length - index) * .32) : 1;
      word.style.opacity = opacity;
    });
  }

  function filterProjects(announce = false) {
    activeProject = null;
    const cards = [...projectList.children];
    const matching = cards.filter(card => activeFilter === 'all' || card.dataset.collections.split(' ').includes(activeFilter));
    visibleProjects = matching;
    const visible = new Set(matching);
    for (const card of cards) {
      card.hidden = !visible.has(card);
      if (motion && enteringObserver && !card.hidden) {
        card.dataset.entering = '';
        enteringObserver.observe(card);
      }
    }
    const count = matching.length;
    const message = count === 0 ? 'No projects in this category yet.' : count + (count === 1 ? ' project' : ' projects');
    const status = document.querySelector('.project-status');
    status.classList.toggle('sr-only', count !== 0);
    if (announce || count === 0) status.textContent = message;
    buildProjectProgress();
    applyGalleryView(count > 0);
    schedule();
  }

  function applyGalleryView(hasProjects = Boolean(projectList.querySelector('.project:not([hidden])'))) {
    const enabled = desktop.matches && scrollView && hasProjects;
    gallery.classList.toggle('is-scroll-view', enabled);
    projectProgress.hidden = !enabled;
    projectHeading.hidden = !enabled;
    gallery.style.setProperty('--project-steps', Math.max(0, visibleProjects.length - 1));
    if (!enabled) {
      for (const card of projectList.children) card.inert = false;
      activeProject = null;
    }
    viewToggle.setAttribute('aria-pressed', String(enabled));
    viewToggle.textContent = enabled ? 'Gallery view' : 'Scroll view';
    schedule();
  }

  function buildProjectProgress() {
    projectProgress.replaceChildren(...visibleProjects.map((card, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      const number = document.createElement('span');
      number.textContent = String(index + 1).padStart(2, '0');
      number.setAttribute('aria-hidden', 'true');
      button.append(number, card.querySelector('h3').textContent);
      button.addEventListener('click', () => {
        const travel = gallery.offsetHeight - projectPin.offsetHeight;
        const fraction = index / Math.max(1, visibleProjects.length - 1);
        window.scrollTo({
          top: scrollY + gallery.getBoundingClientRect().top + travel * fraction,
          behavior: motion ? 'smooth' : 'instant'
        });
      });
      return button;
    }));
  }

  function updateProgress() {
    if (projectProgress.hidden) return;
    const travel = gallery.offsetHeight - projectPin.offsetHeight;
    const fraction = travel > 0 ? Math.max(0, Math.min(1, -gallery.getBoundingClientRect().top / travel)) : 0;
    const slide = fraction * (visibleProjects.length - 1);
    const closest = Math.round(slide);
    const outgoing = Math.floor(slide);
    const blend = Math.max(0, Math.min(1, (slide - outgoing - .36) / .28));
    visibleProjects.forEach((card, index) => {
      let opacity = Number(index === closest);
      if (motion) {
        opacity = index === outgoing ? 1 - blend : index === outgoing + 1 ? blend : 0;
      }
      card.style.setProperty('--slide-opacity', opacity);
      card.style.setProperty('--slide-blur', (1 - opacity) * 8 + 'px');
      card.style.setProperty('--slide-visibility', opacity > 0 ? 'visible' : 'hidden');
      projectProgress.children[index].style.setProperty('--project-fill', Math.max(0, Math.min(1, slide - index + .5)) * 100 + '%');
    });
    if (closest === activeProject) return;
    activeProject = closest;
    projectCount.textContent = String(closest + 1).padStart(2, '0') + ' / ' + String(visibleProjects.length).padStart(2, '0');
    visibleProjects.forEach((card, index) => {
      if (index !== closest && card.contains(document.activeElement)) {
        projectProgress.children[closest].focus({preventScroll: true});
      }
      card.inert = index !== closest;
    });
    [...projectProgress.children].forEach((button, index) => {
      if (index === closest) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
  }

  function render(now) {
    frame = 0;
    updateStatement();
    updateProgress();
    if (heroVisible || !motion) {
      if (motion) animateTitle(now);
      drawField(motion ? now / 8500 : 0);
    }
    if (motion && heroVisible && !document.hidden) schedule();
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  function revealHash() {
    const id = location.hash.slice(1);
    const target = document.getElementById(id);
    const details = target?.closest('details.portfolio-more');
    if (details && details !== target && !details.open) {
      details.open = true;
      target.scrollIntoView();
    }
  }

  tabs.forEach((tab, index) => {
    function select(next, focus) {
      tabs.forEach(item => {
        const selected = item === next;
        item.setAttribute('aria-selected', String(selected));
        item.tabIndex = selected ? 0 : -1;
        document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
      });
      if (focus) next.focus();
    }
    tab.addEventListener('click', () => select(tab, false));
    tab.addEventListener('keydown', event => {
      const targets = {ArrowRight: (index + 1) % tabs.length, ArrowLeft: (index - 1 + tabs.length) % tabs.length, Home: 0, End: tabs.length - 1};
      if (!Object.hasOwn(targets, event.key)) return;
      event.preventDefault();
      select(tabs[targets[event.key]], true);
    });
  });

  for (const button of filters) {
    button.addEventListener('click', () => {
      activeFilter = button.dataset.filter;
      filters.forEach(filter => filter.setAttribute('aria-pressed', String(filter === button)));
      filterProjects(true);
    });
  }

  document.addEventListener('visibilitychange', schedule);
  document.addEventListener('click', event => {
    if (!event.target.closest('.portfolio-nav')) toggleMenu(false);
  });
  menu.addEventListener('click', event => { if (event.target.closest('a')) toggleMenu(false); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('is-open')) {
      toggleMenu(false);
      menuToggle.focus();
    }
  });
  menuToggle.addEventListener('click', () => toggleMenu(!menu.classList.contains('is-open')));
  viewToggle.addEventListener('click', () => { scrollView = !scrollView; applyGalleryView(); });
  themeToggle.addEventListener('click', () => {
    const theme = dark ? 'light' : 'dark';
    applyTheme(theme);
    save('portfolio-theme', theme);
  });
  const cursor = document.querySelector('.portfolio-cursor');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  document.addEventListener('pointermove', event => {
    if (!finePointer.matches || event.pointerType !== 'mouse') return;
    const target = event.target;
    const input = target.closest('input, textarea, select, [contenteditable], video, iframe');
    const state = input ? '' : target.closest('a, button, summary, [role="tab"]') ? 'action'
      : target.closest('h1, h2, h3, p, li, strong') ? 'text' : 'default';
    root.classList.toggle('has-round-cursor', Boolean(state));
    cursor.hidden = !state;
    cursor.dataset.state = state;
    cursor.style.left = event.clientX + 'px';
    cursor.style.top = event.clientY + 'px';
  }, {passive: true});
  function hideCursor() {
    root.classList.remove('has-round-cursor');
    cursor.hidden = true;
  }
  document.documentElement.addEventListener('pointerleave', hideCursor);
  window.addEventListener('blur', hideCursor);
  finePointer.addEventListener('change', hideCursor);

  stage.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    const bounds = stage.getBoundingClientRect();
    pointer = {x: event.clientX - bounds.left, y: event.clientY - bounds.top};
  });
  stage.addEventListener('pointerleave', () => { pointer = null; });
  reduced.addEventListener('change', applyMotion);
  desktop.addEventListener('change', () => { toggleMenu(false); applyGalleryView(); });
  addEventListener('scroll', schedule, {passive: true});
  addEventListener('resize', sizeField);
  addEventListener('hashchange', revealHash);
  addEventListener('projectsupdated', () => filterProjects());
  addEventListener('portfoliocontentupdated', () => {
    const lines = (title.children.length ? [...title.children].map(line => line.textContent) : title.textContent.split(/\n+/)).map(line => line.trim()).filter(Boolean);
    if (lines.length) {
      defaultTitle = lines;
      title.setAttribute('aria-label', lines.join(' '));
      shownTitle = '';
      displayRole(lines);
    }
    prepareStatement();
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      heroVisible = entries[0].isIntersecting;
      if (heroVisible) heroStarted = performance.now();
      schedule();
    }).observe(stage);
  }

  applyTheme(read('portfolio-theme'));
  applyMotion();
  prepareStatement();
  filterProjects();
  sizeField();
  revealHash();
})();
