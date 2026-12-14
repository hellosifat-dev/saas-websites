// The engine behind the maker and the slot machine: a few choices in, a loading animation out.
export const SHAPES = { dot: ['Dot', 'border-radius: 50%;'], square: ['Square', 'border-radius: 12%;'], bar: ['Bar', 'border-radius: .04em; width: calc(var(--s) * .42); height: calc(var(--s) * 1.6);'], ring: ['Ring', 'border-radius: 50%; background: none; border: calc(var(--s) * .24) solid var(--k);'], drop: ['Drop', 'border-radius: 0 50% 50% 50%; rotate: 45deg;'], star: ['Star', 'clip-path: polygon(50% 0, 63% 36%, 100% 38%, 71% 61%, 82% 98%, 50% 76%, 18% 98%, 29% 61%, 0 38%, 37% 36%);'], half: ['Half', 'border-radius: 99em 99em 0 0; height: calc(var(--s) * .5);'] };
const P = Math.PI * 2, r3 = (v) => +v.toFixed(3);
export const PLACES = { row: ['Row', (i, n) => [(i + 0.5) / n, 0.5, 0]], circle: ['Circle', (i, n) => [0.5 + Math.sin((i / n) * P) * 0.38, 0.5 - Math.cos((i / n) * P) * 0.38, (i / n) * 360]], grid: ['Grid', (i, n) => { const c = Math.ceil(Math.sqrt(n)), r = Math.ceil(n / c); return [((i % c) + 0.5) / c, 0.5 + (Math.floor(i / c) + 0.5 - r / 2) / c, 0]; }], steps: ['Steps', (i, n) => [(i + 0.5) / n, 1 - (i + 0.5) / n, 0]], spiral: ['Spiral', (i, n) => { const a = (i / n) * P * 1.6, q = 0.08 + (i / n) * 0.36; return [0.5 + Math.cos(a) * q, 0.5 + Math.sin(a) * q, (a * 360) / P]; }], smile: ['Smile', (i, n) => { const a = n < 2 ? 0.5 : i / (n - 1), t = Math.PI * (0.12 + a * 0.76); return [0.5 - Math.cos(t) * 0.42, 0.3 + Math.sin(t) * 0.42, 0]; }] };
export const MOVES = { hop: ['Hop', '0%, 60%, 100% { transform: none; } 30% { transform: translateY(-.22em); }'], grow: ['Grow', '0%, 100% { transform: scale(.3); } 40% { transform: scale(1.15); }'], fade: ['Fade', '0%, 100% { opacity: .15; } 35% { opacity: 1; }'], turn: ['Turn', '0%, 20% { transform: none; } 80%, 100% { transform: rotate(180deg); }'], stretch: ['Stretch', '0%, 60%, 100% { transform: scaleY(.45); } 30% { transform: scaleY(1.6); }'], swing: ['Swing', '0%, 100% { transform: translateX(-.09em); } 50% { transform: translateX(.09em); }'], flip: ['Flip', '0%, 25% { transform: none; } 75%, 100% { transform: rotateY(180deg) rotateX(180deg); }'], drip: ['Drip', '0% { transform: translateY(-.16em) scale(.4); opacity: 0; } 30%, 60% { transform: none; opacity: 1; } 100% { transform: translateY(.2em) scale(.4); opacity: 0; }'] };
export const START = { shape: 'dot', place: 'circle', move: 'grow', n: 8, t: 1.2, c: '#2b22e0', d: '#ff5a3c', mix: 'two', s: 260 };
const SIZE = (c) => r3(c.place === 'row' || c.place === 'steps' || c.place === 'smile' ? Math.min(0.26, 0.82 / c.n) : c.place === 'grid' ? Math.min(0.4, 0.78 / Math.ceil(Math.sqrt(c.n))) : Math.min(0.3, 1.5 / c.n));
const colour = (c) => c.mix === 'two' ? `.my-loader i:nth-child(even) {\n  --k: var(--d);\n}\n` : c.mix === 'one' ? `.my-loader i:first-child {\n  --k: var(--d);\n}\n` : '';
/** Keep only known values: the settings can come from a link. */
export const tidy = (o = {}) => { const a = { ...START }, hex = (v) => /^#[0-9a-f]{6}$/i.test(v), num = (v, lo, hi, d) => (Number.isFinite(+v) ? Math.min(hi, Math.max(lo, +v)) : d); for (const [k, set] of [['shape', SHAPES], ['place', PLACES], ['move', MOVES]]) if (Object.hasOwn(set, o[k])) a[k] = o[k]; if (['two', 'one', 'none'].includes(o.mix)) a.mix = o.mix; if (hex(o.c)) a.c = o.c; if (hex(o.d)) a.d = o.d; a.n = Math.round(num(o.n, 1, 16, a.n)); a.t = num(o.t, 0.4, 4, a.t); a.s = Math.round(num(o.s, 24, 400, a.s)); return a; };
export const dots = (c) => Array.from({ length: c.n }, (_, i) => { const [x, y, a] = PLACES[c.place][1](i, c.n); return `<i style="--i:${i};--x:${r3(x)};--y:${r3(y)}${a ? `;--a:${Math.round(a)}deg` : ''}"></i>`; });
export const make = (c) => ({ html: `<span class="my-loader" role="status" aria-label="Loading">\n  ${dots(c).join('\n  ')}\n</span>`, css: `.my-loader {
  --c: ${c.c};
  --d: ${c.d};
  --t: ${c.t}s;
  --s: ${SIZE(c)}em;
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
  font-size: ${c.s}px;
}
.my-loader i {
  --k: var(--c);
  position: absolute;
  left: calc(var(--x) * 1em);
  top: calc(var(--y) * 1em);
  rotate: var(--a, 0deg);
}
${colour(c)}.my-loader i::before {
  content: '';
  position: absolute;
  width: var(--s);
  height: var(--s);
  box-sizing: border-box;
  translate: -50% -50%;
  background: var(--k);
  ${SHAPES[c.shape][1].replace(/; /g, ';\n  ')}
  animation: my-loader-${c.move} var(--t) calc(var(--i) * var(--t) / -${c.n}) ease-in-out infinite;
}
@keyframes my-loader-${c.move} {
  ${MOVES[c.move][1].replace(/} /g, '}\n  ')}
}
@media (prefers-reduced-motion: reduce) {
  .my-loader i::before { animation-duration: calc(var(--t) * 4); }
}` });
/** The same animation on this page, under its own class name so that several can live side by side. */
export const live = (host, c, size) => { const id = host.dataset.mk ??= 'mk' + Math.random().toString(36).slice(2, 7), o = make(c); host.innerHTML = `<style>${o.css.replace(/my-loader/g, id).replace(`font-size: ${c.s}px`, `font-size: ${size || c.s + 'px'}`)}</style><span class="${id}" aria-hidden="true">${dots(c).join('')}</span>`; };
