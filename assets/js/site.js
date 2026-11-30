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

// Click a gallery tile to see the whole image (tiles are cropped to 4:3)
const tiles = [...document.querySelectorAll('.gallery a')];
if (tiles.length) {
  const box = document.createElement('dialog');
  box.className = 'lightbox';
  box.setAttribute('aria-label', 'Image viewer');
  box.innerHTML = `<figure><img alt=""><figcaption></figcaption></figure>
    <button class="lb-prev" aria-label="Previous image">&larr;</button>
    <button class="lb-next" aria-label="Next image">&rarr;</button>
    <button class="lb-close" aria-label="Close">&times;</button>`;
  document.body.append(box);
  const img = box.querySelector('img'), cap = box.querySelector('figcaption');
  let i = 0;
  const show = (n) => {
    i = (n + tiles.length) % tiles.length;
    img.src = tiles[i].href;
    cap.textContent = `${i + 1} / ${tiles.length}`;
  };
  tiles.forEach((a, n) => a.addEventListener('click', (ev) => {
    ev.preventDefault();
    show(n);
    box.showModal();
  }));
  box.querySelector('.lb-prev').onclick = () => show(i - 1);
  box.querySelector('.lb-next').onclick = () => show(i + 1);
  box.querySelector('.lb-close').onclick = () => box.close();
  // Clicking the dark area around the image closes it
  box.addEventListener('click', (ev) => { if (ev.target === box || ev.target.tagName === 'FIGURE') box.close(); });
  box.addEventListener('keydown', (ev) => {
    if (ev.key === 'ArrowLeft') show(i - 1);
    if (ev.key === 'ArrowRight') show(i + 1);
  });
  box.addEventListener('close', () => tiles[i].focus());
}

const header = document.querySelector('.site-header');
addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 10), { passive: true });
