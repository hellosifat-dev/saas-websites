// Shared behaviour for every Flowly page.
export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
export const reel = new URLSearchParams(location.search).has('reel');
const root = document.documentElement;
if (!reduce) root.classList.add('motion');
if (reel) root.classList.add('reel');

export const $ = (s, c = document) => c.querySelector(s);
export const $$ = (s, c = document) => [...c.querySelectorAll(s)];
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const ease = {
  out: (t) => 1 - Math.pow(1 - t, 3),
  inOut: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  quint: (t) => (t < 0.5 ? 16 * t ** 5 : 1 - Math.pow(-2 * t + 2, 5) / 2),
};
export const fmt = (n, d = 0) => n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
export const euro = (n, d = 0) => '€' + fmt(n, d);
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export const store = {
  get(k, d) { try { const v = localStorage.getItem('flowly:' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('flowly:' + k, JSON.stringify(v)); } catch { /* private mode */ } },
};

/* toasts */
let toastBox;
export function toast(msg, icon = 'i-check') {
  if (!toastBox) { toastBox = document.createElement('div'); toastBox.className = 'toasts'; toastBox.setAttribute('role', 'status'); toastBox.setAttribute('aria-live', 'polite'); document.body.append(toastBox); }
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = `<span class="ti"><svg class="ico" width="16" height="16"><use href="icons.svg#${icon}"/></svg></span><span>${esc(msg)}</span>`;
  toastBox.append(t);
  while (toastBox.children.length > 3) toastBox.firstChild.remove();
  setTimeout(() => { t.classList.add('out'); t.addEventListener('animationend', () => t.remove(), { once: true }); setTimeout(() => t.remove(), 400); }, 3600);
}

/* split a heading into masked lines of words (keeps the accessible text intact) */
export function split(el, delay = 0) {
  if (!el || el.dataset.split) return el;
  el.dataset.split = '1';
  const lines = el.innerHTML.split(/<br\s*\/?>/i);
  el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
  let w = 0;
  el.innerHTML = lines.map((l) => `<span class="ln" aria-hidden="true">${l.trim().split(/\s+/).map((word) => `<span class="wd" style="--w:${w++}">${word}</span>`).join(' ')}</span>`).join('');
  el.classList.add('split');
  el.style.setProperty('--d', delay + 'ms');
  return el;
}

/* reveal on enter */
const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  e.target.dispatchEvent(new CustomEvent('enter'));
  io.unobserve(e.target);
}), { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }) : null;
export function watch(el) {
  if (!el) return;
  if (!io || reduce) { el.classList.add('in'); el.dispatchEvent(new CustomEvent('enter')); return; }
  io.observe(el);
}
export function initReveals(scope = document) {
  $$('[data-rv]', scope).forEach((el) => {
    if (el.dataset.rvi) el.style.setProperty('--i', el.dataset.rvi);
    watch(el);
  });
  $$('[data-split]', scope).forEach((el) => { split(el, +el.dataset.split || 0); watch(el); });
  $$('[data-count]', scope).forEach((el) => { el.addEventListener('enter', () => countUp(el), { once: true }); watch(el); });
}

export function countUp(el, to = +el.dataset.count, dur = 1400) {
  const d = +(el.dataset.dec || 0);
  if (reduce) { el.textContent = fmt(to, d); return; }
  const from = +(el.dataset.from || 0);
  const t0 = performance.now();
  (function step(t) {
    const p = clamp((t - t0) / dur);
    el.textContent = fmt(lerp(from, to, ease.out(p)), d);
    if (p < 1) requestAnimationFrame(step);
  })(t0);
}

/* scroll progress driver with smoothing: cb(p) gets 0..1 */
const scrubs = [];
let scrubRaf = 0;
function measure(s) {
  const r = s.el.getBoundingClientRect();
  const vh = innerHeight;
  if (s.mode === 'pin') return clamp(-r.top / Math.max(1, r.height - vh));
  if (s.mode === 'enter') return clamp((vh - r.top) / (vh * (s.span || 0.9)));
  return clamp((vh - r.top) / (r.height + vh));
}
function tickScrubs() {
  scrubRaf = 0;
  let again = false;
  for (const s of scrubs) {
    const r = s.el.getBoundingClientRect();
    if (r.bottom < -200 || r.top > innerHeight + 200) { if (s.cur !== s.last) { s.cb(s.cur); s.last = s.cur; } continue; }
    s.target = measure(s);
    s.cur = reduce || s.instant ? s.target : lerp(s.cur, s.target, s.k);
    if (Math.abs(s.target - s.cur) < 0.0004) s.cur = s.target; else again = true;
    if (s.cur !== s.last) { s.cb(s.cur); s.last = s.cur; }
  }
  if (again) scrubRaf = requestAnimationFrame(tickScrubs);
}
export function onScrub(el, cb, opts = {}) {
  if (!el) return;
  const s = { el, cb, mode: opts.mode || 'view', span: opts.span, k: opts.k || 0.12, cur: 0, target: 0, last: -1, instant: !!opts.instant };
  s.cur = measure(s);
  scrubs.push(s);
  cb(s.cur);
  s.last = s.cur;
}
const kick = () => { if (!scrubRaf) scrubRaf = requestAnimationFrame(tickScrubs); };
addEventListener('scroll', kick, { passive: true });
addEventListener('resize', kick);

/* header: solid after scrolling, hides on the way down, menu */
function initHeader() {
  const head = $('.site-head');
  if (!head) return;
  const alwaysSolid = document.body.dataset.head === 'solid';
  const bar = $('.scroll-bar', head);
  let lastY = scrollY;
  const onScroll = () => {
    const y = scrollY;
    head.classList.toggle('solid', alwaysSolid || y > 40);
    const goingDown = y > lastY + 4, goingUp = y < lastY - 4;
    if (!root.classList.contains('menu-open') && !root.classList.contains('reel')) {
      if (goingDown && y > 520) head.classList.add('away');
      else if (goingUp || y < 520) head.classList.remove('away');
    }
    if (bar) bar.style.setProperty('--sp', clamp(y / Math.max(1, document.documentElement.scrollHeight - innerHeight)).toFixed(4));
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  head.addEventListener('focusin', () => head.classList.remove('away'));

  const burger = $('.burger', head);
  const menu = $('#mmenu');
  if (!burger || !menu) return;
  $$('a', menu).forEach((a, i) => a.style.setProperty('--i', i));
  const set = (open) => {
    root.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.toggleAttribute('inert', !open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) setTimeout(() => $('a', menu)?.focus({ preventScroll: true }), 200);
  };
  menu.setAttribute('inert', '');
  burger.addEventListener('click', () => set(!root.classList.contains('menu-open')));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => set(false)));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && root.classList.contains('menu-open')) { set(false); burger.focus(); } });
  matchMedia('(min-width:1101px)').addEventListener('change', (e) => { if (e.matches) set(false); });
}

/* buttons that lean towards the cursor, cards that light up under it */
function initTactile() {
  if (reduce || !fine) return;
  $$('.magnetic').forEach((b) => {
    b.addEventListener('pointermove', (e) => {
      const r = b.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) / r.width, y = (e.clientY - r.top - r.height / 2) / r.height;
      b.style.transform = `translate(${x * 10}px, ${y * 8}px)`;
    });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });
  document.addEventListener('pointermove', (e) => {
    const c = e.target.closest && e.target.closest('.lit');
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', e.clientX - r.left + 'px');
    c.style.setProperty('--my', e.clientY - r.top + 'px');
  }, { passive: true });
  $$('[data-tilt]').forEach((c) => {
    c.addEventListener('pointermove', (e) => {
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      c.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-4px)`;
    });
    c.addEventListener('pointerleave', () => { c.style.transform = ''; });
  });
}

/* form helper: validate fields with data-rule, show inline errors, never send */
function checkField(inp) {
  const field = inp.closest('.field');
  const v = (inp.value || '').trim();
  const rules = inp.dataset.rule.split(' ');
  let msg = '';
  if (rules.includes('req') && !v) msg = inp.dataset.msgReq || 'This field is needed.';
  else if (rules.includes('email') && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) msg = 'Enter an email like name@company.com.';
  else if (rules.includes('min') && v.length < (+inp.dataset.min || 0)) msg = `Add a little more detail (at least ${inp.dataset.min} characters).`;
  if (field) {
    field.classList.toggle('bad', !!msg);
    const err = $('.err', field);
    if (err) err.lastChild.textContent = msg;
    inp.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }
  return msg;
}
export function validate(form) {
  let first = null;
  $$('[data-rule]', form).forEach((inp) => { if (checkField(inp) && !first) first = inp; });
  if (first) first.focus();
  return !first;
}
/* once a field has shown an error, re-check it as the person types (never on blur, so nothing jumps under the pointer) */
export function liveValidate(form) {
  $$('[data-rule]', form).forEach((inp) => inp.addEventListener('input', () => {
    const f = inp.closest('.field');
    if (f && f.classList.contains('bad')) checkField(inp);
  }));
}

function initNewsletter() {
  $$('form[data-form="newsletter"]').forEach((f) => {
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validate(f)) return;
      f.classList.add('done');
      $('.ok', f).textContent = 'Subscribed. The next release note lands in your inbox.';
      f.reset();
      toast('Subscribed to release notes');
    });
  });
}

/* placeholders for buttons that open the product (demo only) */
function initDemoLinks() {
  $$('[data-demo]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); toast(b.dataset.demo); }));
}

initHeader();
initTactile();
initNewsletter();
initDemoLinks();
addEventListener('DOMContentLoaded', () => {});
export function ready() { initReveals(); }
addEventListener('beforeprint', () => $$('[data-rv]').forEach((el) => el.classList.add('in')));
