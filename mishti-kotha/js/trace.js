// A slate you write on with syrup. It compares what you drew with the letter and shows the part you forgot.
import { blip, reduced } from './core.js?v=k2';
import { age } from './kid.js?v=k2';
const FONT = '"Mina"', M = 110;
export class Trace {
  constructor(c, { pen, done, say }) {
    this.c = c; this.x = c.getContext('2d'); this.done = done; this.say = say; this.s = []; this.k = document.createElement('canvas'); this.k.width = this.k.height = M; this.kx = this.k.getContext('2d', { willReadFrequently: true });
    const at = (e) => { const r = c.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * this.w, ((e.clientY - r.top) / r.height) * this.h]; };
    c.addEventListener('pointerdown', (e) => { if (this.ok) return; c.setPointerCapture(e.pointerId); this.on = true; this.miss = null; const p = at(e); this.s.push([p, [p[0] + 0.1, p[1]]]); this.draw(); pen?.(e, true); blip([300], 0.05); });
    c.addEventListener('pointermove', (e) => { if (!this.on) return; const p = at(e), l = this.s.at(-1), q = l.at(-1); if (Math.hypot(p[0] - q[0], p[1] - q[1]) > 2.5) { l.push(p); this.draw(); } pen?.(e, true); });
    const up = (e) => { if (!this.on) return; this.on = false; pen?.(e, false); this.judge(); }; c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up); addEventListener('resize', () => this.size()); this.size();
  }
  size() { const ow = this.w, d = Math.min(devicePixelRatio, 2); if (!this.c.clientWidth) return; this.w = this.c.clientWidth; this.h = this.c.clientHeight; this.c.width = this.w * d; this.c.height = this.h * d; this.x.setTransform(d, 0, 0, d, 0, 0); if (ow && ow !== this.w) this.s = []; this.fit(); this.draw(); }
  fit() { if (!this.ch) return; const x = this.x, f = this.h * 0.74; x.font = `400 ${f}px ${FONT}`; const m = x.measureText(this.ch), w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight, h = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent, k = Math.min((this.w * 0.7) / w, (this.h * 0.64) / h); this.f = f * k; this.lx = this.w / 2 - ((m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2) * k; this.ly = this.h * 0.45 + ((m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2) * k; this.b = this.f * 0.088; }
  async set(ch) { this.ch = ch; this.s = []; this.ok = false; this.miss = null; try { await document.fonts.load(`400 80px ${FONT}`, ch); } catch { /* falls back */ } if (this.ch !== ch) return; this.fit(); this.draw(); }
  wipe() { this.s = []; this.ok = false; this.miss = null; this.draw(); }
  path(x) { for (const l of this.s) { x.beginPath(); x.moveTo(...l[0]); for (let i = 1; i < l.length - 1; i++) x.quadraticCurveTo(l[i][0], l[i][1], (l[i][0] + l[i + 1][0]) / 2, (l[i][1] + l[i + 1][1]) / 2); x.lineTo(...l.at(-1)); x.stroke(); } }
  draw(glow = 0) {
    const { x, w, h, b } = this; if (!w) return; x.clearRect(0, 0, w, h); if (!this.ch) return; x.lineCap = x.lineJoin = 'round'; x.font = `400 ${this.f}px ${FONT}`; x.fillStyle = 'rgba(255,255,255,.13)'; x.fillText(this.ch, this.lx, this.ly); x.setLineDash([2, 9]); x.strokeStyle = 'rgba(255,255,255,.7)'; x.lineWidth = 2.4; x.strokeText(this.ch, this.lx, this.ly); x.setLineDash([]);
    if (this.miss) { x.fillStyle = '#ff6fa8'; for (const [i, j] of this.miss) { x.beginPath(); x.arc((i + 0.5) * (w / M), (j + 0.5) * (h / M), (w / M) * 0.62, 0, 7); x.fill(); } }
    const B = b * 1.5 * (1 + glow * 0.12); const lay = (col, k, dx, dy) => { x.save(); x.translate(B * dx, B * dy); x.strokeStyle = col; x.lineWidth = B * k; this.path(x); x.restore(); }, hot = glow ? 34 * glow : 0; // a thick bead of syrup: dark where it meets the slate, clear in the middle, lit from inside at the lower edge
    lay('rgba(0,0,0,.32)', 1.12, 0.09, 0.17); lay('rgba(0,0,0,.3)', 1.03, 0.04, 0.08); for (let i = 0; i < 18; i++) { const t = i / 17; lay('hsl(' + (17 + 24 * Math.pow(t, 0.7) + hot * 0.2) + ' 98% ' + (21 + 35 * Math.pow(t, 0.75) + hot * 0.4) + '%)', 1 - 0.8 * t, 0.07 * t * t, 0.11 * t * t); } lay('rgba(255,236,190,.3)', 0.2, -0.17, -0.2); lay('rgba(255,252,240,.92)', 0.075, -0.19, -0.23);
  }
  mask(fn) { const x = this.kx; x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, M, M); x.setTransform(M / this.w, 0, 0, M / this.h, 0, 0); x.lineCap = x.lineJoin = 'round'; x.fillStyle = x.strokeStyle = '#000'; fn(x); const d = x.getImageData(0, 0, M, M).data, o = new Uint8Array(M * M); for (let i = 0; i < o.length; i++) o[i] = d[i * 4 + 3] > 110 ? 1 : 0; return o; }
  judge() {
    const font = `400 ${this.f}px ${FONT}`, glyph = (x) => { x.font = font; x.fillText(this.ch, this.lx, this.ly); }, G = this.mask(glyph), F = this.mask((x) => { glyph(x); x.lineWidth = this.b * 1.5; x.strokeText(this.ch, this.lx, this.ly); }), D = this.mask((x) => { x.lineWidth = this.b * 2.3; this.path(x); }), T = this.mask((x) => { x.lineWidth = this.b * 0.7; this.path(x); });
    let g = 0, hit = 0, t = 0, out = 0; const miss = []; for (let i = 0; i < G.length; i++) { if (G[i]) { g++; if (D[i]) hit++; else miss.push([i % M, Math.floor(i / M)]); } if (T[i]) { t++; if (!F[i]) out++; } } const got = hit / g, stray = out / Math.max(1, t); this.last = { got, stray };
    const A = age(); if (stray > A.stray && got > 0.3) { this.say?.(['দাগের বাইরে চলে গেছে। মুছে আবার লেখো।', 'That wandered off. Wipe it and try again.'], 'no'); blip([260, 200], 0.1); return; } if (got > A.pass) { this.ok = true; this.miss = null; this.shine(); this.done?.(this.ch); return; } this.miss = got > 0.5 ? miss : null; this.draw(); this.say?.(got > 0.5 ? ['প্রায় হয়েছে! গোলাপি জায়গাটা বাকি।', 'Nearly. The pink part is missing.'] : ['ভালো শুরু। লিখতে থাকো।', 'Good start. Keep going.'], got > 0.5 ? 'think' : 'go');
  }
  shine() { if (reduced) { this.draw(0.6); return; } const t0 = performance.now(), ch = this.ch, go = (n) => { const k = (n - t0) / 900; if (this.ch !== ch || !this.ok) return; this.draw(Math.max(0.001, Math.sin(Math.min(1, k) * Math.PI))); if (k < 1) requestAnimationFrame(go); }; requestAnimationFrame(go); }
}
