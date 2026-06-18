/* Studio Meridian — interactions */

// ====== Custom cursor ======
const cursor = document.querySelector('.cursor');
const cursorLabel = document.querySelector('.cursor-label');
let mx = window.innerWidth / 2, my = window.innerHeight / 2;
let cx = mx, cy = my;

window.addEventListener('mousemove', (e) => {
  mx = e.clientX;
  my = e.clientY;
  if (cursorLabel) {
    cursorLabel.style.left = mx + 'px';
    cursorLabel.style.top = my + 'px';
  }
});

function tick() {
  cx += (mx - cx) * 0.22;
  cy += (my - cy) * 0.22;
  if (cursor) cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
  requestAnimationFrame(tick);
}
tick();

// Cursor hover targets
document.querySelectorAll('a, button, .service, .work-item, .post-row, .filter-chip, input').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor?.classList.add('is-hover');
    const label = el.dataset.cursor;
    if (label && cursorLabel) {
      cursor?.classList.add('is-view');
      cursorLabel.textContent = label;
      cursorLabel.classList.add('show');
    }
  });
  el.addEventListener('mouseleave', () => {
    cursor?.classList.remove('is-hover', 'is-view');
    cursorLabel?.classList.remove('show');
  });
});

// ====== Magnetic buttons ======
document.querySelectorAll('[data-magnetic]').forEach(el => {
  el.addEventListener('mousemove', (e) => {
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
  });
  el.addEventListener('mouseleave', () => {
    el.style.transform = 'translate(0,0)';
  });
});

// ====== Reveal on scroll ======
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -80px 0px' });

document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ====== Live clock ======
function updateClock() {
  const el = document.querySelector('[data-clock]');
  if (!el) return;
  const now = new Date();
  const opts = { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, timeZone: 'Europe/Lisbon' };
  el.textContent = new Intl.DateTimeFormat('en-GB', opts).format(now) + ' LIS';
}
updateClock();
setInterval(updateClock, 1000);

// ====== Counter animation ======
const counterIO = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const dur = 1600;
      const start = performance.now();
      function step(t) {
        const p = Math.min((t - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(target * eased);
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = target;
      }
      requestAnimationFrame(step);
      counterIO.unobserve(el);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-count]').forEach(el => counterIO.observe(el));

// ====== Blog filters ======
const chips = document.querySelectorAll('.filter-chip');
const rows = document.querySelectorAll('.post-row');
chips.forEach(chip => {
  chip.addEventListener('click', () => {
    chips.forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    const f = chip.dataset.filter;
    rows.forEach(r => {
      const match = f === 'all' || r.dataset.cat === f;
      r.style.display = match ? '' : 'none';
    });
  });
});

// ====== Work hover image follow ======
document.querySelectorAll('.work-item').forEach(item => {
  const cover = item.querySelector('.work-cover img');
  if (!cover) return;
  item.addEventListener('mousemove', (e) => {
    const r = item.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 14;
    const y = ((e.clientY - r.top) / r.height - 0.5) * 14;
    cover.style.transform = `scale(1.06) translate(${x}px, ${y}px)`;
  });
  item.addEventListener('mouseleave', () => {
    cover.style.transform = '';
  });
});
