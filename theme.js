// Runs before the page draws, so a dark choice never flashes white. Follows the device until someone chooses.
const root = document.documentElement, device = matchMedia('(prefers-color-scheme: dark)');
const chosen = () => { try { return localStorage.getItem('theme'); } catch { return null; } };
const dark = () => root.dataset.theme === 'dark';
function set(theme) {
  root.dataset.theme = theme;
  for (const b of document.querySelectorAll('.theme')) b.setAttribute('aria-pressed', theme === 'dark');
}
set(chosen() ?? (device.matches ? 'dark' : 'light'));
device.addEventListener('change', () => { if (!chosen()) set(device.matches ? 'dark' : 'light'); });

// Switching makes the whole page blink. The iris leaves the button, the lids close, the colours change while
// the eye is shut, and the iris lands back in the button as the new sun or moon.
const SHUT = 0.5, LAST = 1.1, IRIS = { light: '#0a5cff', dark: '#fff' };
const step = (t, a, b) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x < 0.5 ? 4 * x ** 3 : 1 - (2 - 2 * x) ** 3 / 2; };
const quick = (t, a, b) => 1 - (1 - Math.min(1, Math.max(0, (t - a) / (b - a)))) ** 3;
let blinking = false;
function blink(button, next) {
  blinking = true;
  // These two purples stand out on white, on Solve Purple and on Night.
  const el = (name, fill) => { const e = document.createElementNS('http://www.w3.org/2000/svg', name); if (fill) e.setAttribute('fill', fill); return e; };
  const eye = el('svg'), iris = el('circle', IRIS[root.dataset.theme]), top = el('path', '#a78bfa'), bottom = el('path', '#4c1d95');
  eye.setAttribute('aria-hidden', 'true');
  eye.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:2147483647';
  eye.append(iris, top, bottom);
  const draw = (t) => {
    const w = eye.clientWidth, h = eye.clientHeight, mid = h / 2, r = button.getBoundingClientRect();
    // The curve runs past both sides, so a wide open eye clears every corner.
    const lift = 1.8 * h * (t < SHUT ? 1 - step(t, 0.06, 0.44) : step(t, 0.56, LAST));
    const lid = (y, dir, edge) => `M${-w / 4} ${y}Q${w / 2} ${y + dir * lift} ${w * 1.25} ${y}V${edge}H${-w / 4}Z`;
    top.setAttribute('d', lid(mid, -1, -1));
    bottom.setAttribute('d', lid(mid - 1, 1, h + 1));
    const k = t < SHUT ? quick(t, 0, 0.4) : 1 - step(t, 0.62, LAST - 0.04), x = r.x + r.width / 2, y = r.y + r.height / 2;
    iris.setAttribute('cx', x + (w / 2 - x) * k);
    iris.setAttribute('cy', y + (mid - y) * k);
    iris.setAttribute('r', 11 + (Math.min(w, h) * 0.17 - 11) * k);
  };
  const icon = button.firstElementChild;
  icon.style.visibility = 'hidden';
  root.append(eye);
  draw(0);
  let start;
  const frame = (now) => {
    const t = (now - (start ??= now)) / 1000;
    if (t >= SHUT && root.dataset.theme !== next) { set(next); iris.setAttribute('fill', IRIS[next]); }
    if (t < LAST) { draw(t); return requestAnimationFrame(frame); }
    eye.remove();
    icon.style.visibility = '';
    blinking = false;
  };
  requestAnimationFrame(frame);
}
addEventListener('DOMContentLoaded', () => {
  set(root.dataset.theme);
  for (const b of document.querySelectorAll('.theme')) b.addEventListener('click', () => {
    if (blinking) return;
    const next = dark() ? 'light' : 'dark';
    try { localStorage.setItem('theme', next); } catch {}
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) set(next); else blink(b, next);
  });
});
// The year in the footer moves on by itself. The one in the page is for browsers without scripts.
addEventListener('DOMContentLoaded', () => {
  const year = document.querySelector('.legal p')?.firstChild;
  if (year) year.data = year.data.replace(/\d{4}/, (written) => Math.max(written, new Date().getFullYear()));
});
