// Sand. A grid of grains that fall, slide and pile up. One grid cell is one pixel of a small canvas, stretched by CSS.
export const RGB = (h) => { const n = parseInt(h.slice(1), 16); return (255 << 24) | ((n & 255) << 16) | (n & 0xff00) | (n >> 16); };
const D = [[0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1], [1, 0], [1, 1]]; // turning clockwise from straight down
const WALL = 255, HELD = 128; // a held grain hangs in the air until somebody touches it
export class Sand {
  /** canvas, size of a grain in CSS pixels, colours of the grains */
  constructor(canvas, { grain = 5, colors = ['#ffffff'], open = false, wall = null } = {}) { this.c = canvas; this.x = canvas.getContext('2d'); this.grain = grain; this.pal = new Uint32Array(256); colors.forEach((c, i) => (this.pal[i + 1] = RGB(c))); this.nc = colors.length; this.wc = wall ? RGB(wall) : 0; this.fly = null; this.open = open; this.dir = 0; this.n = 0; this.still = 0; this.seed = 1; this.size(); }
  rnd() { this.seed = (this.seed * 16807) % 2147483647; return this.seed / 2147483647; }
  size() { const w = this.c.clientWidth, h = this.c.clientHeight; if (!w || !h) return false; const W = Math.ceil(w / this.grain), H = Math.ceil(h / this.grain); if (W === this.W && H === this.H) return false; const old = this.g, ow = this.W, oh = this.H; this.W = W; this.H = H; this.c.width = W; this.c.height = H; this.g = new Uint8Array(W * H); this.img = new ImageData(W, H); this.px = new Uint32Array(this.img.data.buffer); this.n = 0; if (old) for (let y = 1; y <= Math.min(H, oh); y++) for (let x = 0; x < Math.min(W, ow); x++) { const v = old[(oh - y) * ow + x]; if (v && v !== WALL) { this.g[(H - y) * W + x] = v; this.n++; } } this.still = 0; this.dirty = true; return true; }
  /** Solid shapes: paint them on a small canvas once, then they are walls. */
  walls(paint) { const { W, H, g } = this, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d', { willReadFrequently: true }); x.scale(1 / this.grain, 1 / this.grain); x.fillStyle = '#000'; paint(x); const d = x.getImageData(0, 0, W, H).data; for (let i = 0; i < g.length; i++) { const on = d[i * 4 + 3] > 120; if (on) { if (g[i] && g[i] !== WALL) this.n--; g[i] = WALL; } else if (g[i] === WALL) g[i] = 0; } this.still = 0; this.dirty = true; }
  /** The cells that a picture covers: used for numbers made of sand. */
  cells(paint) { const { W, H } = this, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d', { willReadFrequently: true }); x.scale(1 / this.grain, 1 / this.grain); x.fillStyle = '#000'; paint(x); const d = x.getImageData(0, 0, W, H).data, out = []; for (let i = 0; i < W * H; i++) if (d[i * 4 + 3] > 120) out.push(i); return out; }
  /** Every loose grain flies to a place in the picture and hangs there. Missing grains come up from the floor. */
  gather(to, time = 1.1) { const { W, H, g } = this, from = []; for (let i = 0; i < g.length; i++) if (g[i] && g[i] !== WALL) from.push(i); for (let i = from.length - 1; i > 0; i--) { const j = (this.rnd() * (i + 1)) | 0; [from[i], from[j]] = [from[j], from[i]]; } const n = to.length, f = { n, t: 0, time, a: new Int32Array(n), b: new Int32Array(n), v: new Uint8Array(n), d: new Float32Array(n) }; for (let k = 0; k < n; k++) { const i = from[k]; f.b[k] = to[k]; if (i === undefined) { f.a[k] = (H - 1) * W + ((this.rnd() * W) | 0); f.v[k] = 1 + ((this.rnd() * this.nc) | 0); this.n++; } else { f.a[k] = i; f.v[k] = g[i] & 127; g[i] = 0; } f.d[k] = this.rnd() * 0.45 + (1 - ((to[k] / W) | 0) / H) * 0.15; } this.fly = f; this.still = 0; this.dirty = true; return new Promise((r) => (f.done = r)); }
  /** Let go of held grains, all of them or those within r pixels of a point. Returns how many. */
  release(px, py, r = Infinity) { const { W, g, grain } = this; let n = 0; const cx = px / grain, cy = py / grain, R = (r / grain) ** 2; for (let i = 0; i < g.length; i++) { const v = g[i]; if (v < HELD || v === WALL) continue; if (r !== Infinity && ((i % W) - cx) ** 2 + (((i / W) | 0) - cy) ** 2 > R) continue; g[i] = v & 127; n++; } if (n) { this.still = 0; this.dirty = true; } return n; }
  held() { let n = 0; for (const v of this.g) if (v >= HELD && v !== WALL) n++; return n; }
  put(x, y, v) { const i = (y | 0) * this.W + (x | 0); if (x < 0 || y < 0 || x >= this.W || y >= this.H || this.g[i]) return false; this.g[i] = v || 1 + ((this.rnd() * this.nc) | 0); this.n++; this.still = 0; return true; }
  /** Pour some grains around a point given in CSS pixels. */
  pour(px, py, count = 6, spread = 3) { const x = px / this.grain, y = py / this.grain; for (let i = 0; i < count; i++) this.put(x + (this.rnd() - 0.5) * 2 * spread, y + (this.rnd() - 0.5) * 2 * spread); }
  /** A hand moving through the sand pushes grains out of the way. */
  push(px, py, dx, dy, r = 34) { const { W, H, g, grain } = this, cx = (px / grain) | 0, cy = (py / grain) | 0, R = Math.ceil(r / grain), l = Math.hypot(dx, dy) || 1, ux = Math.sign(Math.round(dx / l)), uy = Math.sign(Math.round(dy / l)); for (let y = Math.max(1, cy - R); y <= Math.min(H - 2, cy + R); y++) for (let x = Math.max(1, cx - R); x <= Math.min(W - 2, cx + R); x++) { const i = y * W + x, v = g[i]; if (!v || v === WALL || (x - cx) ** 2 + (y - cy) ** 2 > R * R) continue; for (let k = R; k > 0; k--) { const X = x + ux * k + ((this.rnd() * 3) | 0) - 1, Y = y + uy * k - ((this.rnd() * 3) | 0); if (X > 0 && Y > 0 && X < W && Y < H && !g[Y * W + X]) { g[Y * W + X] = v & 127; g[i] = 0; break; } } } this.still = 0; }
  /** One step for every grain. dir is 0 to 7: down, then clockwise. */
  step() {
    if (this.still > 3) return 0; const { W, H, g } = this, d = this.dir, a = D[d], b = D[(d + 7) % 8], c = D[(d + 1) % 8]; let moved = 0, flip = (this.tick = (this.tick || 0) + 1) & 1; const y0 = a[1] >= 0 ? H - 1 : 0, yd = a[1] >= 0 ? -1 : 1, hx = a[0] || (flip ? 1 : -1);
    for (let j = 0, y = y0; j < H; j++, y += yd) for (let k = 0, x = hx > 0 ? W - 1 : 0; k < W; k++, x -= hx) {
      const i = y * W + x, v = g[i]; if (!v || v >= HELD) continue; let X = x + a[0], Y = y + a[1]; if (X < 0 || X >= W || Y < 0 || Y >= H) { if (this.open && d === 0) { g[i] = 0; this.n--; moved++; } continue; } let t = Y * W + X; if (!g[t]) { g[t] = v; g[i] = 0; moved++; continue; }
      const r = this.rnd(); if (r < 0.12) continue; const p = r < 0.56 ? b : c, q = p === b ? c : b; X = x + p[0]; Y = y + p[1]; if (X >= 0 && X < W && Y >= 0 && Y < H && !g[(t = Y * W + X)]) { g[t] = v; g[i] = 0; moved++; continue; } X = x + q[0]; Y = y + q[1]; if (X >= 0 && X < W && Y >= 0 && Y < H && !g[(t = Y * W + X)]) { g[t] = v; g[i] = 0; moved++; }
    }
    this.still = moved ? 0 : this.still + 1; if (moved) this.dirty = true; return moved;
  }
  turn(dir) { if (dir === this.dir) return; this.dir = dir; this.still = 0; }
  draw(dt = 0.016) {
    if (!this.dirty && !this.fly) return; this.dirty = false; const { px, g, pal, W, fly: f } = this; for (let i = 0; i < g.length; i++) px[i] = g[i] === WALL ? this.wc : pal[g[i] & 127];
    if (f) { f.t += dt / f.time; let left = 0; for (let k = 0; k < f.n; k++) { if (f.b[k] < 0) continue; let u = (f.t - f.d[k]) / 0.4; if (u >= 1) { g[f.b[k]] = f.v[k] | HELD; px[f.b[k]] = pal[f.v[k]]; f.b[k] = -1; continue; } left++; if (u < 0) u = 0; u = u * u * (3 - 2 * u); const a = f.a[k], b = f.b[k], x = Math.round((a % W) + ((b % W) - (a % W)) * u), y = Math.round(((a / W) | 0) + (((b / W) | 0) - ((a / W) | 0)) * u - Math.sin(u * Math.PI) * (6 + (k % 9))); if (x >= 0 && x < W && y >= 0 && y < this.H) px[y * W + x] = pal[f.v[k]]; } if (!left) { this.fly = null; this.still = 0; f.done?.(); } }
    this.x.putImageData(this.img, 0, 0);
  }
  clear() { for (let i = 0; i < this.g.length; i++) if (this.g[i] !== WALL) this.g[i] = 0; this.n = 0; this.still = 0; this.dirty = true; }
}
/** Run something every frame, but only while its element is on the screen. */
export function onscreen(el, fn) { let see = false, raf = 0, last = 0; const go = (n) => { raf = 0; if (!see || document.hidden) return; const dt = Math.min(0.05, (n - last) / 1000 || 0.016); last = n; fn(dt, n); raf = requestAnimationFrame(go); }, kick = () => { if (see && !raf && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(go); } }; new IntersectionObserver((e) => { see = e.at(-1).isIntersecting; kick(); }, { rootMargin: '60px' }).observe(el); document.addEventListener('visibilitychange', kick); }
/** Which way is down, from how the phone is held. */
export const dirOf = (x, y) => { const a = Math.atan2(-x, y); return ((Math.round(a / (Math.PI / 4)) % 8) + 8) % 8; };
