// NRB – interaksjoner. Kjøres én gang; sidespesifikke deler re-initialiseres på astro:page-load.
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let pageObservers = [];
let lastY = window.scrollY;
let ticking = false;

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const norm = (p) => decodeURI(p).replace(/index\.html$/, '').replace(/\.html$/, '/').replace(/\/?$/, '/');

/* ---------- Header: aktiv side + glidende indikator ---------- */
function moveIndicator(link) {
  const ind = $('[data-nav-indicator]');
  const nav = $('[data-nav]');
  if (!ind || !nav) return;
  if (!link) { ind.style.width = '0px'; return; }
  const nr = nav.getBoundingClientRect();
  const lr = link.getBoundingClientRect();
  ind.style.width = `${lr.width}px`;
  ind.style.transform = `translateX(${lr.left - nr.left}px)`;
  requestAnimationFrame(() => ind.classList.add('is-ready'));
}
function activeLink() {
  return $('[data-nav] [data-nav-link][aria-current="page"]');
}
function setActive() {
  const here = norm(location.pathname);
  $$('[data-nav-link]').forEach((a) => {
    const target = norm(new URL(a.href, location.href).pathname);
    if (target === here) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  moveIndicator(activeLink());
}
function bindHeaderOnce() {
  const nav = $('[data-nav]');
  if (!nav || nav.dataset.bound) return;
  nav.dataset.bound = '1';
  $$('[data-nav-link]', nav).forEach((a) => {
    a.addEventListener('mouseenter', () => moveIndicator(a));
    a.addEventListener('focus', () => moveIndicator(a));
  });
  nav.addEventListener('mouseleave', () => moveIndicator(activeLink()));
  nav.addEventListener('focusout', () => moveIndicator(activeLink()));
  window.addEventListener('resize', () => moveIndicator(activeLink()));

  const burger = $('[data-burger]');
  const menu = $('[data-mobile-menu]');
  const header = $('[data-header]');
  const close = () => {
    if (!menu || menu.hidden) return;
    burger.setAttribute('aria-expanded', 'false');
    burger.querySelector('.sr-only').textContent = 'Åpne meny';
    menu.classList.remove('is-open');
    header.classList.remove('menu-open');
    document.body.style.overflow = '';
    setTimeout(() => { if (!menu.classList.contains('is-open')) menu.hidden = true; }, 600);
  };
  const open = () => {
    menu.hidden = false;
    requestAnimationFrame(() => menu.classList.add('is-open'));
    burger.setAttribute('aria-expanded', 'true');
    burger.querySelector('.sr-only').textContent = 'Lukk meny';
    header.classList.add('menu-open');
    document.body.style.overflow = 'hidden';
  };
  burger?.addEventListener('click', () => (burger.getAttribute('aria-expanded') === 'true' ? close() : open()));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  document.addEventListener('astro:before-preparation', close);
  $$('a', menu).forEach((a) => a.addEventListener('click', close));
  window.matchMedia('(min-width: 901px)').addEventListener('change', close);
}

/* ---------- Scroll: header, fremdrift, ord-markering, foto ---------- */
function onScroll() {
  const y = window.scrollY;
  const header = $('[data-header]');
  if (header) {
    header.classList.toggle('is-scrolled', y > 8);
    const goingDown = y > lastY + 4;
    const goingUp = y < lastY - 4;
    if (goingDown && y > 420) header.classList.add('is-hidden');
    else if (goingUp || y < 120) header.classList.remove('is-hidden');
  }
  lastY = y;

  const vh = window.innerHeight;
  const bar = $('[data-progress]');
  const target = $('[data-progress-target]');
  if (bar) {
    if (target) {
      const r = target.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh * 0.4 - r.top) / (r.height - vh * 0.4)));
      bar.style.transform = `scaleX(${p})`;
    } else bar.style.transform = 'scaleX(0)';
  }

  if (reduce) return;
  $$('[data-words]').forEach((el) => {
    const r = el.getBoundingClientRect();
    const start = vh * 0.88, end = vh * 0.38;
    const p = Math.min(1, Math.max(0, (start - r.top) / (start - end + r.height * 0.6)));
    const words = el._words || [];
    const n = words.length;
    words.forEach((w, i) => {
      const local = Math.min(1, Math.max(0, p * n - i));
      w.style.setProperty('--o', (0.18 + local * 0.82).toFixed(3));
    });
  });
  $$('[data-parallax]').forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.bottom < 0 || r.top > vh) return;
    const p = Math.min(1, Math.max(0, 1 - r.top / vh));
    el.style.setProperty('--photo-scale', (1.08 - p * 0.08).toFixed(4));
  });
}
function requestScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { onScroll(); ticking = false; });
}

/* ---------- Sidespesifikt ---------- */
function splitWords(el) {
  if (el._words) return;
  const walk = (node) => {
    Array.from(node.childNodes).forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(part));
          else { const s = document.createElement('span'); s.className = 'w'; s.textContent = part; frag.appendChild(s); }
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) walk(n);
    });
  };
  walk(el);
  el._words = $$('.w', el);
}

function countUp(el) {
  const to = Number(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  if (reduce || !Number.isFinite(to)) { el.textContent = to + suffix; return; }
  const dur = 1400;
  const t0 = performance.now();
  const tick = (t) => {
    const p = Math.min(1, (t - t0) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    el.firstChild.nodeValue = String(Math.round(to * eased));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function initPage() {
  pageObservers.forEach((o) => o.disconnect());
  pageObservers = [];
  setActive();

  const revealIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-visible');
      $$('[data-count]', e.target).concat(e.target.matches('[data-count]') ? [e.target] : []).forEach((c) => {
        if (!c.dataset.done) { c.dataset.done = '1'; countUp(c); }
      });
      revealIO.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
  $$('[data-reveal], [data-clip]').forEach((el) => revealIO.observe(el));
  pageObservers.push(revealIO);

  $$('[data-words]').forEach(splitWords);

  // Innholdsfortegnelse (scrollspy)
  const tocLinks = $$('[data-toc] a');
  if (tocLinks.length) {
    const map = new Map(tocLinks.map((a) => [a.getAttribute('href').slice(1), a]));
    const spyIO = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        tocLinks.forEach((a) => a.classList.remove('is-active'));
        const a = map.get(e.target.id);
        if (!a) return;
        a.classList.add('is-active');
        const row = a.closest('ol');
        if (row && row.scrollWidth > row.clientWidth) row.scrollTo({ left: a.parentElement.offsetLeft - 16, behavior: reduce ? 'auto' : 'smooth' });
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    $$('[data-spy]').forEach((s) => spyIO.observe(s));
    pageObservers.push(spyIO);
  }

  // Kopier e-post
  $$('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const label = btn.querySelector('[data-copy-label]');
      const original = label.textContent;
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        label.textContent = 'Kopiert';
        btn.classList.add('is-done');
      } catch {
        label.textContent = btn.dataset.copy;
      }
      setTimeout(() => { label.textContent = original; btn.classList.remove('is-done'); }, 2200);
    });
  });

  // Skriv ut
  $$('[data-print]').forEach((b) => b.addEventListener('click', () => { try { window.print(); } catch {} }));

  onScroll();
}

bindHeaderOnce();
window.addEventListener('scroll', requestScroll, { passive: true });
window.addEventListener('resize', requestScroll);
document.addEventListener('astro:page-load', () => { bindHeaderOnce(); initPage(); });
document.addEventListener('astro:after-swap', () => { document.documentElement.classList.add('js'); lastY = window.scrollY; });
