// Home: the stuck number, the five-second button, the luggage belt, the ticket and the lever.
import { $, $$, reduced, isReel, clamp, wait, SAND, motion, blip, ding, seg, text, fontReady } from './core.js';
import { Sand, onscreen, dirOf } from './sand.js';
import { SHAPES, PLACES, MOVES, live, tidy } from './make.js';
import { adviceFor, secondsAt, label } from './advice.js';
const phone = innerWidth < 900;

/* ---------- 1. 99% made of sand ---------- */
{
  const c = $('#sand'), hero = $('#top'), s = new Sand(c, { grain: phone ? 4 : 5, colors: SAND }), says = ['99%', '99%', '98%', '99%', '100%', '0%', '99%'];
  let k = 0, busy = true, full = 1, wave = null, tilt = false, since = 0, chk = 0, lx, ly, rz;
  const build = async (time = 1.1) => {
    busy = true; await fontReady; const w = c.clientWidth, h = c.clientHeight, t = says[k % says.length], lines = phone ? [t.slice(0, -1), '%'] : [t], b = $('.h-txt'), top = b.offsetTop + b.offsetHeight + (phone ? 22 : 10);
    const cells = s.cells(text(lines, w * (phone ? 0.06 : 0.04), top, w * (phone ? 0.88 : 0.92), h - top - (phone ? 74 : 96))); full = cells.length; $('#pct').textContent = `Loading, ${t}`; await s.gather(cells, time); busy = false;
  };
  const fall = (x = c.clientWidth / 2, y = c.clientHeight * 0.6) => { if (busy) return; busy = true; blip([330, 262, 196], 0.07); wave = { x, y, r: 10 }; };
  for (let y = s.H - 1; y > s.H - (phone ? 22 : 18); y--) for (let x = 0; x < s.W; x++) s.put(x, y);
  build(reduced ? 0.02 : 0.95);
  onscreen(c, (dt) => {
    if (wave) { wave.r += dt * (reduced ? 9000 : 1500); s.release(wave.x, wave.y, wave.r); if (wave.r > c.clientWidth * 1.3) { wave = null; since = 1.5; } }
    else if (since > 0) { since -= dt; if (since <= 0) { if (tilt) s.turn(0); k++; build(); } }
    else if (!busy && ++chk % 20 === 0 && s.held() < full * 0.62) fall();
    s.step(); s.step(); s.draw(dt);
  });
  const at = (e) => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const ask = motion((x, y) => { tilt = true; if (!s.fly) s.turn(dirOf(x, y)); }, () => fall());
  hero.addEventListener('pointermove', (e) => { const [x, y] = at(e); if (lx !== undefined && !s.fly && Math.hypot(x - lx, y - ly) > 1) s.push(x, y, x - lx, y - ly, phone ? 22 : 30); lx = x; ly = y; });
  hero.addEventListener('pointerleave', () => (lx = undefined));
  hero.addEventListener('pointerdown', (e) => { [lx, ly] = at(e); if (e.target === c) { s.release(lx, ly, phone ? 26 : 34); blip([220 + Math.random() * 80], 0.05); } });
  const over = async () => { if (busy) return; fall(); s.turn(4); await wait(reduced ? 50 : 1300); s.turn(0); };
  $('#turn').addEventListener('click', () => { ask(); over(); }); addEventListener('turned', () => setTimeout(over, 900));
  addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { const w = s.W; s.size(); if (s.W !== w) { s.fly = null; s.clear(); build(0.5); } }, 250); });
}

/* ---------- 2. hold for five seconds ---------- */
{
  const b = $('#h-btn'), scr = $('#h-screen'), out = $('#h-out'), tube = $('.tube'), cv = $('#h-sand'), s = new Sand(cv, { grain: 5, colors: SAND }), got = {}, NAME = { none: 'Nothing', ring: 'Ring', kettle: 'Kettle' }; let what = 'ring', t0 = 0, poured = 0;
  scr.dataset.w = what; $$('#h-what button').forEach((x) => x.setAttribute('aria-pressed', x.dataset.v === what));
  seg($('#h-what'), (v) => { what = v; scr.dataset.w = v; scr.classList.remove('done'); tube.classList.remove('open'); });
  const y = (t) => clamp((t / 5) * 0.6, 0.02, 0.97) * 100;
  const down = () => { if (t0) return; s.size(); s.clear(); poured = 0; t0 = performance.now(); b.classList.add('down'); scr.classList.remove('done'); scr.classList.add('on'); tube.classList.remove('open'); blip([196], 0.05); };
  const up = () => {
    if (!t0) return; const t = (performance.now() - t0) / 1000; t0 = 0; b.classList.remove('down'); scr.classList.remove('on'); scr.classList.add('done');
    if (t < 0.5) { out.innerHTML = 'Keep holding<small>Press and do not let go yet.</small>'; return; }
    got[what] = t; const d = t - 5, a = Math.abs(d); out.innerHTML = `${t.toFixed(1)} s<small>${a < 0.25 ? 'That is five seconds. Are you a clock?' : d < 0 ? `You let go ${a.toFixed(1)} s early. It felt longer than it was.` : `You held on ${a.toFixed(1)} s too long. It felt shorter than it was.`}</small>`;
    tube.classList.add('open'); ding(); $('#h-marks').innerHTML = Object.entries(got).map(([k, v]) => `<li style="bottom:${y(v)}%">${NAME[k]} ${v.toFixed(1)}</li>`).join('');
  };
  b.addEventListener('pointerdown', (e) => { if (e.button) return; e.preventDefault(); b.focus({ preventScroll: true }); try { b.setPointerCapture(e.pointerId); } catch { /* gone */ } down(); });
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture', 'blur']) b.addEventListener(n, up);
  b.addEventListener('contextmenu', (e) => e.preventDefault()); b.addEventListener('keydown', (e) => { if ([' ', 'Enter'].includes(e.key)) { e.preventDefault(); if (!e.repeat) down(); } }); b.addEventListener('keyup', (e) => [' ', 'Enter'].includes(e.key) && up());
  onscreen(cv, (dt) => { if (t0) { const want = ((s.W * s.H * 0.6) / 5) * Math.min(8.1, (performance.now() - t0) / 1000); for (let i = 0; poured < want && i < 200; i++) { s.put(s.W / 2 + (Math.random() - 0.5) * 5, Math.random() * 3); poured++; } } s.step(); s.step(); s.step(); s.draw(dt); });
}

/* ---------- 3. the luggage belt ---------- */
{
  const run = $('#run'), bags = $$('.bag', run), slats = $('.slats', run), L = $$('.flaps.l i', run), R = $$('.flaps.r i', run), gap = phone ? 22 : 44, base = reduced ? 0 : phone ? 38 : 62; let x = 0, v = 0, drag = null, moved = 0, W = 0, pos = [], total = 0, focus = false, tt = 0; const fl = [0, 0]; x = phone ? 46 : 170;
  const lay = () => { W = run.clientWidth; let p = 0; pos = bags.map((b) => { const w = b.offsetWidth, o = { p, w }; p += w + gap; return o; }); total = p; };
  const place = () => {
    const hit = [0, 0]; bags.forEach((b, i) => { const w = pos[i].w; let q = (((pos[i].p + x + w + 60) % total) + total) % total - w - 60; const vis = q < W + 20 && q + w > -20; if (b.vis !== vis) { b.vis = vis; b.classList.toggle('away', !vis); } if (!vis) return; b.style.transform = `translate3d(${q.toFixed(1)}px, 0, 0)`; if (q < 130 && q + w > 20) hit[0] = 1; if (q + w > W - 130 && q < W - 20) hit[1] = 1; });
    slats.style.setProperty('--x', `${(x % 92).toFixed(1)}px`); return hit;
  };
  lay(); document.fonts.ready.then(lay); addEventListener('resize', lay);
  onscreen(run, (dt) => { if (!drag) { v += ((focus ? 0 : base) - v) * Math.min(1, dt * 2.2); x += v * dt; } const h = place(); tt += dt; if (!reduced) [L, R].forEach((set, j) => { fl[j] += (h[j] - fl[j]) * Math.min(1, dt * 5); set.forEach((f, i) => f.style.setProperty('--r', `${(fl[j] * (clamp(v / 60, -1.6, 1.6) * -(5 + ((i * 37) % 5)) + Math.sin(tt * 5 + i * 1.7) * 1.4)).toFixed(2)}deg`)); }); });
  run.addEventListener('pointerdown', (e) => { if (e.button) return; drag = { x: e.clientX, t: performance.now() }; moved = 0; v = 0; });
  addEventListener('pointermove', (e) => { if (!drag) return; const d = e.clientX - drag.x, n = performance.now(); moved += Math.abs(d); if (moved > 6) run.classList.add('drag'); x += d; v = v * 0.6 + (d / Math.max(8, n - drag.t)) * 400; drag = { x: e.clientX, t: n }; });
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { if (drag) { drag = null; v = clamp(v, -2400, 2400); run.classList.remove('drag'); } });
  run.addEventListener('click', (e) => { if (moved > 8) e.preventDefault(); }); run.addEventListener('dragstart', (e) => e.preventDefault());
  // hidden cases cannot take focus, so the arrow keys and Tab bring the next one to the middle
  run.addEventListener('focusin', (e) => { if (!e.target.matches(':focus-visible')) return; focus = true; const i = bags.indexOf(e.target.closest('.bag')); if (i >= 0) { x = W / 2 - pos[i].p - pos[i].w / 2; v = 0; place(); } }); run.addEventListener('focusout', () => (focus = false));
  run.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key], i = bags.indexOf(document.activeElement); if (!d || i < 0) return; e.preventDefault(); const n = bags[(i + d + bags.length) % bags.length]; n.classList.remove('away'); n.vis = true; n.focus(); });
  place();
}

/* ---------- 4. pull the ticket ---------- */
{
  const t = $('#tick'), m = $('#mach'), r = $('#p-range'), min = phone ? 262 : 270, max = phone ? 500 : 640, room = () => Math.max(min + 60, Math.min(max, m.clientHeight - (phone ? 120 : 190))); let v = 46, cur, g = null, notch = 0, tearing = false;
  const set = (n, quiet) => {
    v = clamp(n, 0, 100); t.style.setProperty('--len', `${min + ((room() - min) * v) / 100}px`); const s = secondsAt(v), a = adviceFor(s); $('#t-s').textContent = label(s); r.value = v; r.setAttribute('aria-valuetext', `${label(s)}. ${a.head}`);
    if (a !== cur) { cur = a; $('#t-h').textContent = a.head; $('#t-p').textContent = a.text; const l = $('#t-a'); l.hidden = !a.id; l.href = `library.html#${a.id || ''}`; l.textContent = a.link || ''; }
    const step = Math.round(v / 4); if (!quiet && step !== notch) blip([900 + step * 14], 0.018, 'square', 0.03); notch = step;
  };
  const end = () => { g = null; t.classList.remove('held'); m.classList.remove('hot'); };
  const tear = async () => { if (tearing) return; tearing = true; end(); blip([140, 90], 0.05, 'sawtooth'); t.classList.add('torn'); await wait(reduced ? 20 : 560); t.classList.remove('torn'); t.style.setProperty('--len', '30px'); void t.offsetWidth; t.style.transition = 'height .6s cubic-bezier(.3,1.2,.5,1)'; set(0, true); setTimeout(() => (t.style.transition = ''), 650); tearing = false; };
  set(v, true); r.addEventListener('input', () => set(+r.value)); addEventListener('resize', () => set(v, true));
  t.addEventListener('pointerdown', (e) => { if (e.button || e.target.closest('a')) return; e.preventDefault(); g = { y: e.clientY, v }; t.classList.add('held'); m.classList.add('hot'); t.setPointerCapture(e.pointerId); });
  t.addEventListener('pointermove', (e) => { if (!g) return; const n = g.v + ((e.clientY - g.y) / (room() - min)) * 100; set(n); if (n > 114) tear(); });
  for (const n of ['pointerup', 'pointercancel']) t.addEventListener(n, end);
}

/* ---------- 5. the slot machine ---------- */
{
  const lists = [SHAPES, PLACES, MOVES].map((o) => Object.entries(o).map(([k, a]) => [k, a[0]])), reels = $$('.reel-w ul'), lever = $('#lever'), INK = [['#2b22e0', '#ff5a3c'], ['#ff5a3c', '#14104a'], ['#14104a', '#ffb71c'], ['#0a8f5c', '#ff5a3c'], ['#2b22e0', '#ffb71c']], at = [0, 0, 0]; let cfg = tidy({ shape: 'dot', place: 'circle', move: 'grow' }), spin = false, g = null, skip = false;
  const H = () => reels[0].firstElementChild.offsetHeight, show = () => { live($('#sl-scr'), cfg, `${phone ? 130 : 180}px`); $('#sl-go').href = 'maker.html?' + new URLSearchParams(cfg); };
  const rest = (i, idx) => { at[i] = idx; const u = reels[i]; u.style.transition = 'none'; u.style.transform = `translateY(${-idx * H()}px)`; void u.offsetWidth; u.style.transition = ''; };
  reels.forEach((u, i) => (u.innerHTML = Array.from({ length: 5 }, () => lists[i].map((a) => `<li>${a[1]}</li>`).join('')).join(''))); ['dot', 'circle', 'grow'].forEach((k, i) => rest(i, lists[i].findIndex((a) => a[0] === k))); show();
  const pull = async () => {
    if (spin) return; spin = true; const p = lists.map((l) => (Math.random() * l.length) | 0), ink = INK[(Math.random() * INK.length) | 0];
    lists.forEach((l, i) => { reels[i].style.setProperty('--d', reduced ? '0s' : `${0.8 + i * 0.35}s`); reels[i].style.transform = `translateY(${-(l.length * 4 + p[i]) * H()}px)`; setTimeout(() => blip([420 + i * 120], 0.06, 'square', 0.06), 760 + i * 350); }); await wait(reduced ? 30 : 1560); lists.forEach((l, i) => rest(i, p[i]));
    cfg = tidy({ shape: lists[0][p[0]][0], place: lists[1][p[1]][0], move: lists[2][p[2]][0], n: [3, 6, 9][(Math.random() * 3) | 0], mix: Math.random() < 0.5 ? 'two' : 'one', t: 1.4, c: ink[0], d: ink[1] }); show(); $('#sl-say').textContent = lists.map((l, i) => l[p[i]][1]).join(', '); ding(); spin = false;
  };
  const up = () => { if (!g) return; const p = g.p; g = null; lever.classList.remove('grab'); lever.style.setProperty('--pull', 0); if (p > 0.08) { skip = true; setTimeout(() => (skip = false), 60); if (p > 0.45) pull(); } };
  lever.addEventListener('pointerdown', (e) => { if (e.button) return; g = { y: e.clientY, p: 0 }; lever.classList.add('grab'); lever.setPointerCapture(e.pointerId); }); lever.addEventListener('pointermove', (e) => { if (!g) return; g.p = clamp((e.clientY - g.y) / 150); lever.style.setProperty('--pull', g.p * 0.5); }); for (const n of ['pointerup', 'pointercancel']) lever.addEventListener(n, up);
  lever.addEventListener('click', async () => { if (skip) return; lever.style.setProperty('--pull', 0.5); await wait(reduced ? 0 : 240); lever.style.setProperty('--pull', 0); pull(); }); addEventListener('resize', () => { if (!spin) at.forEach((a, i) => rest(i, a)); });
}

if (isReel) import('./reel.js');
