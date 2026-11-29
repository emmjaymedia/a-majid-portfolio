(() => {
  const header = document.querySelector('.portfolio-nav, .case-header');
  const links = header?.querySelectorAll('.site-menu a, nav a');
  if (!links?.length) return;

  const floating = document.createElement('nav');
  floating.className = 'floating-nav';
  floating.setAttribute('aria-label', 'Quick navigation');
  floating.hidden = true;
  floating.innerHTML = `
    <button class="floating-toggle" type="button" aria-expanded="false" aria-controls="floating-links" aria-label="Open quick navigation">
      <span aria-hidden="true"></span><span aria-hidden="true"></span>
    </button>
    <div id="floating-links" class="floating-links" hidden></div>`;
  document.body.append(floating);

  const toggle = floating.querySelector('button');
  const panel = floating.querySelector('.floating-links');
  const rollingLabel = link => {
    const label = link.textContent.trim();
    const roll = document.createElement('span');
    roll.className = 'hover-label';
    const primary = document.createElement('span');
    primary.textContent = label;
    const duplicate = primary.cloneNode(true);
    duplicate.setAttribute('aria-hidden', 'true');
    roll.append(primary, duplicate);
    link.replaceChildren(roll);
  };

  for (const link of links) {
    const item = document.createElement('a');
    item.href = link.getAttribute('href');
    item.textContent = link.textContent.trim();
    rollingLabel(item);
    panel.append(item);
    rollingLabel(link);
  }

  const setOpen = (open, restoreFocus = false) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close quick navigation' : 'Open quick navigation');
    panel.hidden = !open;
    if (restoreFocus) toggle.focus();
  };

  toggle.addEventListener('click', () => setOpen(panel.hidden));
  panel.addEventListener('click', event => {
    if (event.target.closest('a')) setOpen(false, true);
  });
  document.addEventListener('pointerdown', event => {
    if (!panel.hidden && !floating.contains(event.target)) setOpen(false, panel.contains(document.activeElement));
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.hidden) setOpen(false, true);
  });

  const pointerHover = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  document.querySelector('.work-gallery')?.addEventListener('pointermove', event => {
    if (!pointerHover.matches || document.documentElement.dataset.motion === 'off') return;
    const media = event.target.closest('.project-media');
    if (!media) return;
    const bounds = media.getBoundingClientRect();
    media.style.setProperty('--hover-x', `${event.clientX - bounds.left}px`);
    media.style.setProperty('--hover-y', `${event.clientY - bounds.top}px`);
  });

  new IntersectionObserver(([entry]) => {
    const passedHeader = entry.boundingClientRect.bottom <= 0;
    if (!passedHeader && !panel.hidden) setOpen(false);
    floating.hidden = !passedHeader;
  }).observe(header);
})();
