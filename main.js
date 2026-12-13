(() => {
  'use strict';
  const root = document.documentElement;
  root.classList.add('js');
  const ru = root.lang === 'ru';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  const yr = $('#yr'); if (yr) yr.textContent = String(new Date().getFullYear());

  // remember the language a visitor picks
  $$('.lang').forEach(a => a.addEventListener('click', () => {
    try { localStorage.setItem('lang', a.hreflang); } catch (e) { /* private mode */ }
  }));

  // header: solid background once the page scrolls
  const top = $('.top');
  if (top) {
    const onScroll = () => top.classList.toggle('solid', scrollY > 40);
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  // progress bar fallback for browsers without scroll-driven animations
  const bar = $('.progress');
  if (bar && !(window.CSS && CSS.supports('animation-timeline: scroll()'))) {
    let raf = 0;
    const draw = () => { raf = 0; const h = root.scrollHeight - innerHeight; bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`; };
    addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(draw); }, { passive: true }); draw();
  }

  // mobile menu
  const burger = $('.burger'), nav = $('.nav');
  if (burger && nav) {
    const set = open => {
      nav.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.textContent = open ? (ru ? 'ЗАКРЫТЬ' : 'CLOSE') : (ru ? 'МЕНЮ' : 'MENU');
      document.body.style.overflow = open ? 'hidden' : '';
      if (open) { const f = $('a', nav); if (f) f.focus(); }
    };
    burger.addEventListener('click', () => set(!nav.classList.contains('open')));
    nav.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); burger.focus(); } });
    matchMedia('(min-width: 901px)').addEventListener('change', e => { if (e.matches) set(false); });
  }

  // Discord: copy the handle
  const dc = $('#dc'), live = $('#live');
  if (dc) {
    const label = $('.v', dc);
    dc.addEventListener('click', async () => {
      let ok = false;
      try { await navigator.clipboard.writeText('re_credo'); ok = true; } catch (e) { ok = false; }
      const msg = ok ? (ru ? 'скопировано' : 'copied') : 're_credo';
      label.textContent = msg; if (live) live.textContent = ok ? msg : '';
      setTimeout(() => { label.textContent = '@re_credo'; }, 1800);
    });
  }

  // reveal on scroll + active menu item
  const secs = $$('section[id]');
  const links = $$('.menu a');
  if ('IntersectionObserver' in window) {
    const show = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); show.unobserve(e.target); }
    }), { threshold: 0.06 });
    const spy = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => {
        const on = a.getAttribute('href') === '#' + e.target.id;
        a.classList.toggle('on', on);
        if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    }), { rootMargin: '-45% 0px -50% 0px' });
    secs.forEach(s => { show.observe(s); spy.observe(s); });
  } else secs.forEach(s => s.classList.add('in'));

  // emblem: a slight tilt that follows the pointer (mouse only, motion allowed)
  const tilt = $('.tilt'), hero = $('.hero');
  if (tilt && hero && !reduce && matchMedia('(pointer: fine)').matches) {
    let raf = 0, x = 0, y = 0;
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      x = (e.clientX - r.left) / r.width - 0.5; y = (e.clientY - r.top) / r.height - 0.5;
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; tilt.style.transform = `rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg)`; });
    });
    hero.addEventListener('pointerleave', () => { tilt.style.transform = ''; });
  }
})();
