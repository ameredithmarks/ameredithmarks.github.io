// Small touches: scroll reveal, count-up stats, map-style crosshair, sticky header border.
document.documentElement.classList.add('js');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    if (e.target.dataset.count) countUp(e.target);
    io.unobserve(e.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal, [data-count]').forEach((el) => io.observe(el));

function countUp(el) {
  const end = +el.dataset.count, pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
  if (still) { el.textContent = pre + end.toLocaleString() + suf; return; }
  const t0 = performance.now(), dur = 1400;
  (function step(t) {
    const p = Math.min((t - t0) / dur, 1), v = Math.round(end * (1 - Math.pow(1 - p, 3)));
    el.textContent = pre + v.toLocaleString() + suf;
    if (p < 1) requestAnimationFrame(step);
  })(t0);
}

// Crosshair + coordinate readout over the hero photo, like hovering a GIS map
const frame = document.querySelector('[data-crosshair]');
if (frame) {
  const hair = frame.querySelector('.crosshair'), out = frame.querySelector('.coords');
  const base = { lat: 35.9940, lon: -78.8986 }; // Durham, NC
  frame.addEventListener('pointermove', (ev) => {
    const r = frame.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height;
    hair.style.setProperty('--x', x * 100 + '%');
    hair.style.setProperty('--y', y * 100 + '%');
    out.textContent = `${(base.lat + (0.5 - y) * 0.05).toFixed(4)}° N, ${Math.abs(base.lon + (x - 0.5) * 0.05).toFixed(4)}° W`;
  });
}

const header = document.querySelector('.site-header');
addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 10), { passive: true });
