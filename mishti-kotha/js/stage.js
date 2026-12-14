// One see-through canvas over the page. Sweets stand in slots, which are ordinary elements, so the layout decides where they go.
import * as THREE from '../vendor/three.min.js';
import { Sweet, pot as makePot } from './sweet.js';
import { DEFAULT } from './kinds.js';
import { store, reduced, clamp, blip } from './core.js';
const U = 100, lerp = (a, b, k) => a + (b - a) * k;
export const mine = () => ({ ...DEFAULT, ...store.get('teacher', {}) });

export class Stage {
  constructor() {
    const c = (this.c = document.createElement('canvas')); c.className = 'stage'; c.setAttribute('aria-hidden', 'true'); this.ok = false; this.list = []; this.pots = []; this.hooks = [];
    try { this.r = new THREE.WebGLRenderer({ canvas: c, alpha: true, antialias: true, powerPreference: 'high-performance' }); } catch { document.documentElement.classList.add('no3d'); return; }
    this.ok = true; document.body.append(c); document.documentElement.classList.add('is3d'); this.phone = matchMedia('(max-width: 859px)'); this.light();
    // a graphics card can drop the canvas: redraw everything when it comes back, show still pictures if it does not
    let gone; c.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.lost = true; gone = setTimeout(() => { document.documentElement.classList.replace('is3d', 'no3d'); c.style.visibility = 'hidden'; }, 1500); }); c.addEventListener('webglcontextrestored', () => { clearTimeout(gone); const old = this.env; this.light(); this.s.traverse((o) => { if (o.material?.envMap === old) o.material.envMap = this.env; }); for (const a of this.list) a.w.env = this.env; document.documentElement.classList.remove('no3d'); document.documentElement.classList.add('is3d'); c.style.visibility = ''; this.lost = false; this.size(); });
    this.s = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(24, 1, 1, 80); this.s.add(new THREE.HemisphereLight('#ffffff', '#ffc9a0', 1.55)); const l = new THREE.DirectionalLight('#fff2dd', 2.1); l.position.set(-4, 7, 8); this.s.add(l);
    const t = document.createElement('canvas'); t.width = t.height = 64; const x = t.getContext('2d'), g = x.createRadialGradient(32, 32, 2, 32, 32, 32); g.addColorStop(0, 'rgba(40,5,40,.42)'); g.addColorStop(0.5, 'rgba(40,5,40,.2)'); g.addColorStop(1, 'rgba(40,5,40,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); this.sh = new THREE.CanvasTexture(t);
    this.q = 1; this.slow = 0; this.size(); addEventListener('resize', () => this.size()); this.ptr = null; this.only = null;
    const seen = (e) => { this.ptr = { x: e.clientX, y: e.clientY, t: performance.now() }; for (const a of this.list) if (!a.nap) a.w.idle = 0, a.w.asleep && a.near(e.clientX, e.clientY, 1.6) && a.w.wake(); }; addEventListener('pointermove', seen, { passive: true }); addEventListener('pointerdown', seen, { passive: true }); addEventListener('touchmove', (e) => seen(e.touches[0]), { passive: true });
    this.last = performance.now(); const loop = (n) => { requestAnimationFrame(loop); const dt = Math.min(0.05, (n - this.last) / 1000); this.last = n; if (!document.hidden) this.frame(dt, n); }; requestAnimationFrame(loop);
  }
  light() { const pm = new THREE.PMREMGenerator(this.r); this.env = pm.fromScene(new THREE.RoomEnvironment(), 0.03).texture; pm.dispose(); }
  size() { if (!this.ok || this.lost) return; const w = (this.w = document.documentElement.clientWidth), h = (this.h = this.phone?.matches ? Math.max(innerHeight, this.w === this.ow ? this.h || 0 : 0) : innerHeight); this.ow = w; this.r.setPixelRatio(Math.min(devicePixelRatio, this.phone.matches ? 1.5 : 1.75) * this.q); this.r.setSize(w, h); this.cam.aspect = w / h; this.cam.position.z = h / U / 2 / Math.tan((12 * Math.PI) / 180); this.cam.near = this.cam.position.z * 0.4; this.cam.far = this.cam.position.z * 2; this.cam.updateProjectionMatrix(); this.dirty = true; }
  /** Put a sweet in a slot. */
  add(spec, slot) { const a = new Actor(this, spec, slot); this.list.push(a); return a; }
  /** A clay pot in a slot. Sweets sent to the same slot sit inside it. */
  pot(slot, o) { const p = { ...makePot(this.env, o), slot, open: o?.night ? 0 : 1, want: o?.night ? 0 : 1 }; this.s.add(p.g); this.pots.push(p); slot.pot = p; return p; }
  /** A square picture of one sweet. */
  photo(a, bg, name) { const N = 1200, out = document.createElement('canvas'); out.width = out.height = N; const x = out.getContext('2d'); x.fillStyle = bg; x.fillRect(0, 0, N, N); x.fillStyle = '#fff'; x.beginPath(); x.ellipse(600, 905, 430, 120, 0, 0, 7); x.fill(); const G = a.w.g, p = G.position.clone(), s = G.scale.x, v = this.s.children.filter((o) => o.isGroup || o.isMesh).map((o) => [o, o.visible]); v.forEach(([o]) => (o.visible = o === G)); const t = a.w.turned; a.w.turned = 0; a.w.yaw = a.w.pitch = 0; a.w.look = { x: 0, y: 0 }; for (let i = 0; i < 3; i++) a.w.step(0.001, true); G.visible = true; G.position.set(0, 0, 0); G.scale.setScalar(1); const c = new THREE.PerspectiveCamera(24, 1, 1, 60); c.position.set(0, 0.12, 9.4); this.r.setPixelRatio(1); this.r.setSize(N, N, false); this.r.render(this.s, c); x.drawImage(this.r.domElement, 0, -20, N, N); G.position.copy(p); G.scale.setScalar(s); a.w.turned = t; v.forEach(([o, q]) => (o.visible = q)); this.size(); x.fillStyle = '#4a1030'; x.textAlign = 'center'; x.font = '700 96px Atma'; x.fillText(name || '', 600, 1120); x.font = '600 34px Atma'; x.fillText('মিষ্টি কথা', 600, 66); return out; }
  place(slot) { const r = slot.getBoundingClientRect(), y = r.top + scrollY, k = slot.pot ? Math.min(r.width / 3.15, r.height / 3.35) : Math.min(r.width / 2.5, r.height / 2.3); return { x: (r.left + r.width / 2) / U, y: -(y + r.height - (slot.pot ? 2.18 : 1.12) * k) / U, s: k / U, top: r.top, bot: r.bottom, pot: slot.pot }; }
  frame(dt, n) {
    if (!this.ok || this.lost) return; const top = scrollY, h = this.h, vis = []; for (const f of this.hooks) f(dt, n);
    for (const p of this.pots) { const q = this.place(p.slot); p.seen = q.bot > -60 && q.top < h + 60 && !this.only && q.s > 0; p.g.visible = p.seen; if (!p.seen) continue; vis.push(1); p.g.position.set(q.x, q.y - 0.75 * q.s, 0); p.g.scale.setScalar(0.9 * q.s); p.open = lerp(p.open, p.want, 1 - Math.exp(-dt * 9)); p.lid.visible = p.open < 0.98; p.lid.position.set(p.open * 2.2, 0.6 + Math.sin(p.open * 3) * 1.6, -p.open * 1.4); p.lid.rotation.z = -p.open * 1.5; if (p.hat) { const a = this.list[0]; p.ly = lerp(p.ly ?? 2.6, (0.75 - (a.sk || 0)) / 0.9 + 0.86 * a.w.K.size[1], 1 - Math.exp(-dt * 8)); p.lid.visible = true; p.lid.position.set(0, p.ly + Math.sin(n / 900) * 0.02, 0); p.lid.rotation.z = -0.1; } else p.ly = null; p.wob = (p.wob || 0) * Math.exp(-dt * 3); p.g.rotation.set(0.18, 0, Math.sin(n / 45) * p.wob * 0.12); }
    for (const a of this.list) if (a.step(dt, n, top, h)) vis.push(1);
    if (!vis.length && !this.drew) return; this.drew = vis.length; this.c.style.transform = `translate3d(0,${top}px,0)`; this.cam.position.x = this.w / U / 2; this.cam.position.y = -(top + h / 2) / U; this.r.render(this.s, this.cam);
    if (vis.length && dt > 0) { this.slow = lerp(this.slow, dt > 0.026 ? 1 : 0, 0.02); if (this.slow > 0.6 && this.q > 0.55) { this.q *= 0.8; this.slow = 0; this.size(); } }
  }
}

class Actor {
  constructor(st, spec, slot) { this.st = st; this.w = new Sweet(spec, st.env); this.w.quiet = false; st.s.add(this.w.g); this.slot = slot; this.p = { x: 0, y: 0, s: 1 }; this.j = null; this.set = false; const m = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 0.5), new THREE.MeshBasicMaterial({ map: st.sh, transparent: true, depthWrite: false })); m.renderOrder = -1; this.blob = m; st.s.add(m); if (reduced) this.w.calm = true; }
  near(x, y, k = 1) { const s = this.scr; return s && Math.hypot(x - s.x, y - s.y) < s.r * k; }
  /** Jump to another slot. */
  go(slot, high = 1) { if (slot === this.slot && !this.j) return; const from = this.slot; this.slot = slot; if (!this.set || reduced) { this.snap(); return; } this.j = { t: 0, from: { ...this.p }, high, pot: from.pot }; this.w.pokeSq(0.9); this.w.feel('wow', 'up', 0.9); blip([300, 420, 620], 0.05); }
  snap() { this.j = null; const q = this.st.place(this.slot); Object.assign(this.p, q); this.w.seated = !!q.pot; this.set = true; }
  hold(slot) { this.held = slot; }
  step(dt, n, top, h) {
    const st = this.st, w = this.w, q = st.place(this.slot), p = this.p; if (q.s <= 0) { w.g.visible = this.blob.visible = false; return false; } if (!this.set) this.snap(); w.air = 0;
    if (this.j) { const j = this.j, far = Math.abs(j.from.y - q.y) * U; j.len ??= clamp(0.5 + far / 2600, 0.55, 0.85); j.t = Math.min(1, j.t + dt / j.len); if (!j.cut && far > h * 1.1) { j.cut = 1; j.from.y = q.y + Math.sign(j.from.y - q.y) * (h / U) * 0.95; } const k = j.t, e = k * k * (3 - 2 * k), arc = Math.sin(Math.PI * k) * (0.8 + 0.9 * q.s) * j.high; p.x = lerp(j.from.x, q.x, e); p.y = lerp(j.from.y, q.y, e) + arc; p.s = lerp(j.from.s, q.s, e); w.air = Math.sin(Math.PI * k); w.seated = k > 0.86 && !!q.pot; w.roll = Math.sin(Math.PI * 2 * k) * -0.22 * Math.sign(q.x - j.from.x || 1); if (k >= 1) { this.j = null; w.roll = 0; w.pokeSq(1.5); if (q.pot) q.pot.wob = 1; w.feel('happy', q.pot ? 'rim' : 'rest', 0.8); blip([240, 180], 0.06); this.landed?.(); } }
    else if (this.drag) { p.x = lerp(p.x, this.drag.x / U, 1 - Math.exp(-dt * 18)); p.y = lerp(p.y, -(this.drag.y + top) / U, 1 - Math.exp(-dt * 18)); p.s = q.s; w.air = 1; w.seated = false; } else { p.x = q.x; p.y = q.y; p.s = q.s; w.seated = !!q.pot; }
    this.sk = lerp(this.sk || 0, q.pot && !this.j ? this.sink || 0 : 0, 1 - Math.exp(-dt * 9)); const sx = p.x * U, sy = -p.y * U - top, R = p.s * U * 1.15, see = sy > -R * 2.2 && sy < h + R * 2.6 && (!st.only || st.only === this) && !this.gone; this.scr = { x: sx, y: sy, r: R }; w.g.visible = see; this.blob.visible = see && !w.seated && !this.nob; if (!see) return false;
    let t = st.ptr; if (this.eye) { const r = this.eye.getBoundingClientRect ? this.eye.getBoundingClientRect() : null; t = r ? { x: r.left + r.width * (this.eyeX ?? 0.5), y: r.top + r.height / 2 } : this.eye; } const L = w.look; if (t && (this.eye || performance.now() - t.t < 6000)) { const d = Math.max(170, R * 1.7); L.x = clamp((t.x - sx) / d, -1.25, 1.25); L.y = clamp(-(t.y - sy) / d, -1, 1); } else if (!this.eye) { L.x *= 0.97; L.y *= 0.97; }
    if (reduced) { w.idle = Math.min(w.idle, 1); w.spin = 0; } w.step(dt, reduced); w.g.position.set(p.x, p.y - this.sk * p.s, 0); w.g.scale.setScalar(p.s); const gy = q.pot ? p.y : this.j ? lerp(this.j.from.y, q.y, this.j.t) : q.y, up = clamp((p.y - gy) / (p.s * 2)); this.blob.position.set(p.x, gy - (w.K.size[1] + 0.13) * p.s, -0.4 * p.s); this.blob.scale.setScalar(p.s * (1 - up * 0.5)); this.blob.material.opacity = 1 - up * 0.8; return true;
  }
  /** Make a slot something you can poke. */
  touch(el, fn) { el.addEventListener('click', () => { this.w.poke(); blip([500, 640, 560], 0.06); fn?.(); }); }
}
