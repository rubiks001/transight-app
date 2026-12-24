// The two longer animations: the logo intro and the app opening on a phone. Each returns a function that plays it again.
import { blink, idle, io, mix, path, rig, seg, word } from './eye.js';
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let made = 0;

/** Runs draw(seconds) while the picture is on screen, starting again each time it comes back into view. */
function play(svg, draw) {
  let from = 0, seen = false;
  const again = () => { from = performance.now(); };
  if (calm) { draw(4.4); return again; }
  draw(0);
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting === seen) return;
    seen = e.isIntersecting;
    if (seen) { again(); requestAnimationFrame(step); }
  }, { threshold: .35 }).observe(svg);
  function step(now) { if (seen) { draw(Math.max(0, now - from) / 1000); requestAnimationFrame(step); } }
  return again;
}

/** Two halves meet, the eye opens and the name follows it out. Afterwards the eye goes on looking about. */
export function intro(svg) {
  const id = 'wc' + ++made;
  svg.innerHTML = `<defs><clipPath id="${id}"><rect x="-6" y="-10" height="130"/></clipPath></defs><g transform="translate(265 136)"><g clip-path="url(#${id})"><g class="name">${word}</g></g></g><g class="mark"></g>`;
  const mark = svg.querySelector('.mark'), pose = rig(mark), wipe = svg.querySelector('clipPath rect'), name = svg.querySelector('.name');
  return play(svg, (t) => {
    const j = seg(t, .1, .75), m = seg(t, 1.95, 2.65, io), k = mix(1.35, .8, m), cx = mix(400, 170, m), w = seg(t, 2.2, 3.1), after = t > 4.4 ? idle(t - 4.4) : { x: 0, y: 0, blink: 1 };
    mark.setAttribute('transform', `translate(${cx - 100 * k} ${175 - 100 * k}) scale(${k})`);
    pose({ ty: -70 * (1 - j), by: 70 * (1 - j), op: seg(t, .1, .45), h: 44 * seg(t, .95, 1.4) * blink(t, 3.75) * after.blink, r: 28 * seg(t, 1.1, 1.5), y: after.y,
      x: after.x + path(t, [[1.4, 0], [1.7, -26], [1.95, -26], [2.5, 28], [3.15, 28], [3.5, 0]]) });
    const edge = Math.max(-6, cx + 86 * k + 10 - 265);
    wipe.setAttribute('x', edge); wipe.setAttribute('width', Math.max(0, 450 * w - edge));
    name.setAttribute('transform', `translate(${-40 * (1 - w)} 0)`);
  });
}

/** The icon is tapped, fills the screen, and its eye opens. Plays again every six seconds. */
export function opening(svg) {
  const id = 'scr' + ++made, apps = Array.from({ length: 16 }, (_, i) => (i === 9 ? '' : `<rect x="${27 + (i % 4) * 50}" y="${60 + Math.floor(i / 4) * 66}" width="38" height="38" rx="9" fill="#f3effd"/>`)).join('');
  svg.innerHTML = `<defs><clipPath id="${id}"><rect x="9" y="9" width="222" height="472" rx="30"/></clipPath></defs><rect x=".75" y=".75" width="238.5" height="488.5" rx="38" fill="#1a1033" stroke="var(--line)" stroke-width="1.5"/><g clip-path="url(#${id})"><rect x="9" y="9" width="222" height="472" fill="#d6c7fb"/>${apps}<rect x="21" y="405" width="198" height="60" rx="20" fill="#f3effd"/><rect class="tile" fill="#7c3aed"/><g class="purple mark"></g><g class="purple name" transform="translate(56 300) scale(.295)">${word}</g><g class="line"><image href="img/rubiks-white.png" x="58" y="431" width="22" height="16"/><text x="86" y="443" fill="#fff" style="font:500 9.5px 'JetBrains Mono',monospace;letter-spacing:.12em">MADE BY RUBIKS</text></g></g>`;
  const q = (s) => svg.querySelector(s), tile = q('.tile'), mark = q('.mark'), name = q('.name'), line = q('.line'), pose = rig(mark);
  return play(svg, (t) => {
    t = Math.max(0, t % 6 - .5);
    const tap = 1 - .12 * (seg(t, .25, .4) - seg(t, .4, .55)), k = seg(t, .55, 1.15, io), w = mix(38 * tap, 222, k), h = mix(38 * tap, 472, k), cx = mix(96, 120, k), cy = mix(211, 245, k);
    for (const [a, v] of Object.entries({ x: cx - w / 2, y: cy - h / 2, width: w, height: h, rx: mix(9, 30, k) })) tile.setAttribute(a, v);
    const s = mix(.14 * tap, .56, k), my = mix(211, 222, k), o = 1 - seg(t, .55, .8) + seg(t, 1.15, 1.55);
    mark.setAttribute('transform', `translate(${cx - 100 * s} ${my - 100 * s}) scale(${s})`);
    pose({ h: 44 * o * blink(t, 3.6), r: 28 * o });
    name.style.opacity = seg(t, 1.4, 1.8); line.style.opacity = seg(t, 1.8, 2.2);
  });
}
