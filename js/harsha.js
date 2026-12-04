/* Harsha Hospital: count-up numbers and staggered reveal. Respects reduced motion. */
(() => {
  'use strict';
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-reveal]').forEach((el, i) => { if (!el.style.getPropertyValue('--s')) el.style.setProperty('--s', (i % 4) * 70 + 'ms'); });
  if (calm || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    const el = e.target, end = +el.dataset.count, from = end > 1900 ? end - 24 : 0, t0 = performance.now(), dur = 1100;
    const step = t => { const k = Math.min(1, (t - t0) / dur), v = Math.round(from + (end - from) * (1 - Math.pow(1 - k, 3))); el.textContent = v; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: .6 });
  document.querySelectorAll('[data-count]').forEach(el => io.observe(el));
})();
