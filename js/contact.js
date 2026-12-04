/* Contact page: copy buttons and click-to-load map. */
(() => {
  'use strict';
  document.querySelectorAll('[data-copy]').forEach(b => {
    const label = b.innerHTML;
    b.addEventListener('click', async () => {
      const v = b.dataset.copy;
      try { await navigator.clipboard.writeText(v); } catch (_) { const i = document.createElement('input'); i.value = v; document.body.append(i); i.select(); try { document.execCommand('copy'); } catch (__) {} i.remove(); }
      b.classList.add('is-done'); b.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i> Copied';
      setTimeout(() => { b.classList.remove('is-done'); b.innerHTML = label; }, 1800);
    });
  });
  const m = document.querySelector('[data-map]');
  if (m) m.querySelector('[data-load]').addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.src = 'https://www.google.com/maps?q=' + encodeURIComponent(m.dataset.q) + '&output=embed';
    f.title = 'Map showing Harsha Hospital'; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade'; f.allowFullscreen = true;
    m.innerHTML = ''; m.append(f);
  });
})();
