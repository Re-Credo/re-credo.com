(() => {
  try {
    if (document.documentElement.lang !== 'en' || localStorage.getItem('lang')) return;
    if (!/^ru\b/i.test(navigator.language || '')) return;
    if (document.referrer && new URL(document.referrer).host === location.host) return;
    const s = document.currentScript; const to = (s && s.dataset.ru) || 'ru/';
    location.replace(new URL(to, location.href).href + location.hash);
  } catch (e) { /* stay on this page */ }
})();
