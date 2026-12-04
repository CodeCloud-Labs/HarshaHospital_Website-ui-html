/* Home hero carousel: crossfade + slow zoom, progress dots, swipe, keyboard. Pauses on hover/focus/hidden tab. */
(() => {
  'use strict';
  const root = document.querySelector('[data-hero-slider]');
  if (!root) return;
  const imgs = [...root.querySelectorAll('.hh__s')], txt = [...root.querySelectorAll('.hh__t')], dots = [...root.querySelectorAll('.hh__dot')];
  const n = txt.length; if (n < 2) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const DUR = 6500; let cur = 0, timer = 0, paused = false, started = 0, left = DUR;
  const go = i => {
    i = (i + n) % n; if (i === cur) return;
    [imgs, txt, dots].forEach(list => { list[cur].classList.remove('is-on'); list[i].classList.add('is-on'); });
    dots.forEach((d, k) => d.setAttribute('aria-selected', k === i));
    cur = i; left = DUR; arm();
  };
  const arm = () => { clearTimeout(timer); root.style.setProperty('--dur', DUR + 'ms'); root.classList.remove('is-run'); void root.offsetWidth; if (calm.matches || paused) return; started = performance.now(); root.classList.add('is-run'); timer = setTimeout(() => go(cur + 1), DUR); };
  const pause = () => { if (paused) return; paused = true; clearTimeout(timer); root.classList.remove('is-run'); };
  const play = () => { if (!paused) return; paused = false; arm(); };
  root.querySelector('[data-prev]').addEventListener('click', () => go(cur - 1));
  root.querySelector('[data-next]').addEventListener('click', () => go(cur + 1));
  dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
  root.addEventListener('mouseenter', pause); root.addEventListener('mouseleave', play);
  root.addEventListener('focusin', pause); root.addEventListener('focusout', play);
  document.addEventListener('visibilitychange', () => document.hidden ? pause() : play());
  root.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(cur + 1); if (e.key === 'ArrowLeft') go(cur - 1); });
  let x0 = null;
  root.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  root.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1)); }, { passive: true });
  calm.addEventListener && calm.addEventListener('change', arm);
  arm();
})();
