// The loading eye, a turning one on every reload, and one that sleeps while the internet is gone and wakes when it's back. Runs before the page draws, so it can't wait for eye.js.
(() => {
  // The page is on its way to one in another language.
  if (document.documentElement.hidden) return;
  const t = (words) => words; // Marks the words that languages/build.py translates.
  const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const css = document.createElement('style');
  // The styles arrive after the eye does, so the page needs its colour already.
  css.textContent = `:root{background:#fff}:root[data-theme=dark]{background:#160b2e}
.t{fill:var(--et)}.b{fill:var(--eb)}.i{fill:var(--ei)}.k{fill:none;stroke:var(--ei);stroke-width:13;stroke-linecap:round;stroke-linejoin:round}
#loading,#napping{--bg:#fff;--fg:#1a1033;--et:#7c3aed;--eb:#4c1d95;--ei:#0a5cff;background:var(--bg);color:var(--fg);font:700 1rem/1.4 Manrope,system-ui,sans-serif}
:root[data-theme=dark] :is(#loading,#napping){--bg:#160b2e;--fg:#fff;--et:#a78bfa;--eb:#7c3aed;--ei:#fff}
#loading{position:fixed;inset:0;z-index:2147483000;display:grid;place-content:center;justify-items:center;gap:14px;transition:opacity .25s}
#loading svg{width:min(190px,46vw);overflow:visible}#loading.bye{opacity:0;pointer-events:none}
#napping{position:fixed;left:50%;bottom:20px;translate:-50% 0;z-index:2147482000;display:flex;align-items:center;gap:14px;width:max-content;max-width:calc(100vw - 32px);padding:12px 20px 12px 14px;border-radius:18px;border:1.5px solid #a78bfa;box-shadow:0 14px 50px #160b2e55;transition:opacity .3s,translate .3s}
@starting-style{#napping{opacity:0;translate:-50% 30px}}#napping.bye{opacity:0;translate:-50% 30px}
#copied{position:sticky;top:0;z-index:2147481000;padding:12px 20px;background:#b00020;color:#fff;font:700 1rem/1.45 Manrope,system-ui,sans-serif;text-align:center}#copied a{color:inherit;overflow-wrap:anywhere}
#napping svg{width:52px;flex:none}#napping small{display:block;font-size:.92rem;font-weight:500}#napping a{color:inherit}`;
  root.append(css);

  // ---- Copies ----

  // Someone else's copy of this site says so. It stays quiet on a computer that's testing it, in Google's translator and in the web archive.
  const real = ['transight', 'rubiks', 'website'].join('.'); // In pieces, so swapping the address everywhere misses it.
  if (!(location.hostname === real || /^(|localhost|127\.0\.0\.1|rubiks001\.github\.io|web\.archive\.org|.+\.translate\.goog)$/.test(location.hostname))) addEventListener('DOMContentLoaded', () => {
    const bar = document.createElement('div');
    bar.id = 'copied';
    bar.setAttribute('role', 'alert');
    bar.innerHTML = t('This is a copy, so don’t download anything here. The real Transight is at {}.').replace('{}', `<a href="https://${real}/" dir="ltr">${real}</a>`);
    document.body.prepend(bar);
  });

  let n = 0;
  /** An eye in `host`. `pose(t)` gives how open it is, where it looks, its iris, how far it has turned and how much of a tick is drawn. */
  function eye(host, pose) {
    const id = `loader${n++}`;
    host.innerHTML = `<svg viewBox="8 8 184 184" aria-hidden="true"><clipPath id="${id}"><path/></clipPath><path class="t"/><path class="b"/><circle class="i" r="28" clip-path="url(#${id})"/><path class="k" pathLength="1" stroke-dasharray="1 1" d="M76 101L93 118L126 84"/></svg>`;
    const [clip, top, bottom, tick] = host.querySelectorAll('path'), iris = host.querySelector('circle');
    const start = performance.now();
    (function draw(now) {
      const { h, x = 0, y = 0, size = 28, turn = 0, done = 0 } = pose(Math.max(0, now - start) / 1000), r = (86 * 86 + h * h) / (2 * h);
      top.setAttribute('d', `M14 100A86 86 0 0 1 186 100A${r} ${r} 0 0 0 14 100Z`);
      bottom.setAttribute('d', `M14 100A${r} ${r} 0 0 0 186 100A86 86 0 0 1 100 186H26Q14 186 14 174Z`);
      clip.setAttribute('d', `M14 100A${r} ${r} 0 0 1 186 100A${r} ${r} 0 0 1 14 100Z`);
      iris.setAttribute('cx', 100 + x);
      iris.setAttribute('cy', 100 + y);
      iris.setAttribute('r', size);
      for (const lid of [top, bottom]) lid.setAttribute('transform', `rotate(${turn} 100 100)`);
      tick.style.display = done ? '' : 'none';
      tick.setAttribute('stroke-dashoffset', 1 - done);
      if (host.isConnected) requestAnimationFrame(draw);
    })(start);
  }
  const ease = (x) => (x < 0.5 ? 2 * x * x : 1 - (2 - 2 * x) ** 2 / 2);
  const part = (t, a, b) => ease(Math.min(1, Math.max(0, (t - a) / (b - a))));
  /** Follows [time, value] stops. */
  const along = (t, stops) => stops.reduce((v, [at, to], i) => (i ? v + (to - stops[i - 1][1]) * part(t, stops[i - 1][0], at) : to), 0);
  /** Shuts, turns once and opens on the new page. */
  function turning(t) {
    if (calm) return { h: 44 };
    t %= 2.4;
    const open = 1 - part(t, 0.05, 0.3) + part(t, 1.1, 1.45);
    return { h: 0.02 + 43.98 * open, size: 28 * open, turn: 360 * part(t, 0.25, 1.15) };
  }
  /** Reads two lines from left to right, then blinks. */
  function reading(t) {
    if (calm) t = 0;
    t %= 1.6;
    const line = t < 0.65 ? 0 : 1, k = ease(Math.min(1, Math.max(0, line ? (t - 0.75) / 0.55 : t / 0.65)));
    const back = t > 0.65 && t < 0.75 ? (t - 0.65) / 0.1 : 1, shut = Math.max(0, 1 - Math.abs(t - 1.45) / 0.12);
    return { h: 44 - 43 * shut, x: back < 1 ? 30 - 60 * back : -30 + 60 * k, y: line ? 7 : -7 };
  }

  // ---- Loading ----

  let box, shown, slowly;
  function load(again) {
    if (box) return;
    box = document.createElement('div');
    box.id = 'loading';
    box.setAttribute('role', 'status');
    box.setAttribute('aria-label', t('Loading'));
    root.append(box);
    eye(box, again === true ? turning : reading);
    const words = document.createElement('span');
    words.textContent = t('Loading…');
    box.append(words);
    slowly = setTimeout(() => { words.textContent = t('Still loading. Your internet looks slow.'); }, 6000);
    shown = performance.now();
  }
  function done(least = 0) {
    if (!box) return;
    const it = box;
    clearTimeout(slowly);
    setTimeout(() => { it.classList.add('bye'); setTimeout(() => { it.remove(); if (box === it) box = null; }, 260); }, Math.max(0, least - (performance.now() - shown)));
  }
  // The first page of a visit plays one whole round, and so does every reload. Other pages only show it when they're slow.
  let first = false, again = false;
  try {
    // The offline page has already woken up and said so.
    const back = sessionStorage.getItem('back');
    sessionStorage.removeItem('back');
    first = !calm && !back && !sessionStorage.getItem('seen');
    again = !calm && !back && (!!sessionStorage.getItem('again') || performance.getEntriesByType('navigation')[0]?.type === 'reload');
    sessionStorage.removeItem('again');
    sessionStorage.setItem('seen', 1);
  } catch {}
  const slow = first || again ? load(again) : setTimeout(load, 300);
  // Pictures lower down may take longer; nobody needs to wait for those.
  addEventListener('DOMContentLoaded', () => { clearTimeout(slow); (document.fonts?.ready ?? Promise.resolve()).then(() => done(again ? 1650 : first ? 1600 : 500)); });
  setTimeout(done, 30000);

  // The browser keeps the old page up until the new one answers, which takes a while on a poor connection. So the eye
  // starts here, straight away on a reload and after a moment for a link.
  let leaving, link = 0, file = 0;
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href]');
    if (!a) return;
    // Downloads and email links don't leave the page.
    if (!/^https?:$/.test(a.protocol) || a.pathname.includes('/downloads/')) file = Date.now(); else link = Date.now();
  }, true);
  addEventListener('beforeunload', () => {
    if (Date.now() - file < 5000) return;
    const start = (again) => {
      load(again);
      // If they stop the page from loading, a tap brings the old one back.
      box.addEventListener('click', () => done());
      leaving = setTimeout(done, 40000);
    };
    if (Date.now() - link < 5000) leaving = setTimeout(start, 200); else start(true);
  });
  // Back buttons bring a page back exactly as it was left.
  addEventListener('pageshow', (e) => { if (e.persisted) { clearTimeout(leaving); done(); } });

  // ---- No internet ----

  let nap, words, since, woke, leave;
  /** Dozes off when the internet goes. When it's back it opens, looks both ways and becomes a tick. */
  function dozing() {
    const t = (performance.now() - since) / 1000;
    if (!woke) return calm ? { h: 6, y: 8 } : { h: t < 2.3 ? along(t, [[0, 44], [1.1, 17], [1.5, 22], [2.3, 5]]) : 5 + 3 * Math.sin((t - 2.3) * 1.6), y: along(t, [[0, 0], [1.1, 8]]) };
    const a = calm ? 9 : (performance.now() - woke) / 1000;
    return { h: along(a, [[0, 5], [0.35, 48], [0.6, 44]]), x: along(a, [[0.3, 0], [0.6, -26], [1, 26], [1.3, 0]]), size: 28 * (1 - part(a, 1.3, 1.55)), done: part(a, 1.5, 1.95) };
  }
  function offline() {
    clearTimeout(leave);
    if (!nap) {
      nap = document.createElement('div');
      nap.id = 'napping';
      nap.setAttribute('role', 'status');
      const face = document.createElement('div');
      words = document.createElement('div');
      nap.append(face, words);
      root.append(nap);
      since = performance.now();
      eye(face, dozing);
    }
    if (woke) since = performance.now();
    woke = 0;
    nap.classList.remove('bye');
    words.innerHTML = `${t('You’re offline')}<small>${t('Downloads need the internet.')} <a href="offline.html">${t('See what the eye is doing')}</a></small>`;
  }
  function online() {
    if (!nap || woke) return;
    woke = performance.now();
    words.innerHTML = `${t('You’re back online')}<small>${t('It woke up. Everything works again.')}</small>`;
    leave = setTimeout(() => { nap.classList.add('bye'); leave = setTimeout(() => { nap.remove(); nap = null; woke = 0; }, 320); }, 4500);
  }
  addEventListener('offline', offline);
  addEventListener('online', online);
  const look = () => (navigator.onLine ? online() : offline());
  addEventListener('DOMContentLoaded', look);
  // Phones often change connection while the page is out of sight, and don't always say so.
  document.addEventListener('visibilitychange', () => { if (!document.hidden) look(); });
  if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('offline.js').catch(() => {}));
})();
