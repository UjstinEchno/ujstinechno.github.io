// ─── Hover previews (film posters, album covers, studio photo) ───
// The preview itself is shown by CSS (:hover); this only keeps it next to the cursor.
document.addEventListener('mousemove', (e) => {
  document.querySelectorAll('.hit-poster').forEach((poster) => {
    const offset = 20;
    const w = 175;
    const h = poster.offsetHeight || 300;
    const left = e.clientX + offset + w > window.innerWidth
      ? e.clientX - offset - w
      : e.clientX + offset;
    const top = e.clientY + offset + h > window.innerHeight
      ? e.clientY - offset - h
      : e.clientY + offset;
    poster.style.left = left + 'px';
    poster.style.top = top + 'px';
  });
});

// ─── Extended CV accordion ───
(function () {
  const toggle = document.getElementById('cv-toggle');
  const panel = document.getElementById('cv-panel');
  if (!toggle || !panel) return;

  const label = toggle.querySelector('.cv-toggle-text');

  function setOpen(open) {
    panel.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    if (label) label.textContent = open ? 'Hide' : 'Show';
  }

  toggle.addEventListener('click', () => {
    setOpen(!panel.classList.contains('open'));
  });

  // Landing on /#cv, or clicking a "CV" link while already on the page, opens the accordion
  function openIfCvHash() {
    if (window.location.hash === '#cv') setOpen(true);
  }
  window.addEventListener('hashchange', openIfCvHash);
  document.querySelectorAll('a[href$="#cv"]').forEach((a) => {
    a.addEventListener('click', () => setOpen(true));
  });
  openIfCvHash();
})();

// ─── Homepage: show the nav once the big name has scrolled out of view ───
(function () {
  const nav = document.querySelector('.top-nav');
  const name = document.querySelector('.header-name');
  if (!nav || !name || !document.body.classList.contains('home')) return;
  if (!('IntersectionObserver' in window)) { nav.classList.add('show'); return; }
  new IntersectionObserver(([entry]) => {
    nav.classList.toggle('show', !entry.isIntersecting);
  }).observe(name);
})();

// ─── Links inside posts that leave the site open in a new tab ───
document.querySelectorAll('.prose a[href^="http"]').forEach((a) => {
  if (a.hostname !== window.location.hostname) { a.target = '_blank'; a.rel = 'noopener'; }
});
