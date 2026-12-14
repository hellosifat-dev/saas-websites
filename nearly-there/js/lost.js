// A page that never loads. The number is sand: push it.
import { $, SAND, text, fontReady, reduced } from './core.js';
import { Sand, onscreen } from './sand.js';
const c = $('#sand'), phone = innerWidth < 900, s = new Sand(c, { grain: phone ? 4 : 5, colors: SAND }); let lx, ly, idle = 0, busy = true, full = 1, rz;
const build = async (t) => { busy = true; await fontReady; const w = c.clientWidth, h = c.clientHeight, b = $('.lo-t'), top = b.offsetTop + b.offsetHeight + 24, cells = s.cells(text(['404'], w * 0.05, top, w * 0.9, h - top - 70)); full = cells.length; await s.gather(cells, t); busy = false; }; build(reduced ? 0.02 : 0.95);
onscreen(c, (dt) => { s.step(); s.step(); s.draw(dt); idle += dt; if (!busy && idle > 2.4 && s.held() < full) { idle = 0; build(1); } });
const move = (e) => { const r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; if (lx !== undefined && !s.fly && Math.hypot(x - lx, y - ly) > 1) { s.push(x, y, x - lx, y - ly, 34); idle = 0; } lx = x; ly = y; }; c.addEventListener('pointermove', move); c.addEventListener('pointerdown', (e) => { move(e); s.release(lx, ly, 40); idle = 0; }); c.addEventListener('pointerleave', () => (lx = undefined));
addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { const w = s.W; s.size(); if (w !== s.W) { s.fly = null; s.clear(); build(0.4); } }, 250); });
