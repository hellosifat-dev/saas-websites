// Home: feed it, write for it, skip a day, pick a temper, type a password, put it to bed.
import { $, $$, first, reduced, isReel, clamp, wait, shuffle, pick, store, shaker, form, esc, blip, speak } from './core.js';
import { stage, spec, me, start, say, line, poke } from './teacher.js';
import { WORDS, DAYS, CAST, LETTERS } from './data.js';
import { Trace } from './trace.js';

/* ---------- the pot, and the opening: the lid lifts off and out it comes ---------- */
const hero = $('#s-hero'), hp = stage.ok ? stage.pot(hero) : null; start('#s-hero'); if (me) me.home = hero;
if (hp && first && !reduced) { hp.open = 0; hp.want = 0; me.sink = me.sk = 1.6; setTimeout(() => { hp.want = 1; me.sink = 0; me.w.pokeSq(-1); me.w.feel('wow', 'up', 0.7); }, 260); setTimeout(() => me.w.feel('happy', 'wave', 1.8), 1000); }

/* ---------- feeding ---------- */
const box = $('#bites'), bites = $$('.bite', box), out = $('#eaten'), known = new Map(); let want, lot = [], busy = false;
const mouth = () => (me && me.scr ? { x: me.scr.x, y: me.scr.y + me.scr.r * 0.1, r: me.scr.r } : (() => { const r = hero.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height * 0.35, r: r.width / 4 }; })());
const ask = () => { want = pick(lot.filter((w) => !known.has(w.bn)).length ? lot.filter((w) => !known.has(w.bn)) : lot); say(`${pick(['I am hungry. Give me', 'Now I want', 'Feed me', 'Next,'])} <b>${esc(want.en)}</b>.`); };
function deal(keep) { const food = WORDS.filter((w) => w.box === 'food'); lot = keep ? ['জল', 'মাছ', 'ভাত', 'চা', 'আম', 'ডিম'].map((b) => food.find((w) => w.bn === b)) : shuffle(food).slice(0, 6); bites.forEach((b, i) => { b.w = lot[i]; b.innerHTML = `<span lang="bn">${lot[i].bn}</span><small>${lot[i].say}</small>`; b.classList.remove('gone', 'fly', 'back', 'held'); b.style.translate = ''; }); }
async function eat(b) {
  if (busy) return; busy = true; const w = b.w, m = mouth(), r = b.getBoundingClientRect(), [tx, ty] = (b.style.translate || '0px 0px').split(' ').map(parseFloat); b.classList.remove('held', 'back'); b.classList.add('fly'); b.style.translate = `${tx + m.x - (r.left + r.width / 2)}px ${(ty || 0) + m.y + m.r * 0.15 - (r.top + r.height / 2)}px`; b.style.scale = 0.3; if (me) { me.w.want = null; me.w.feel('hungry', null, 0.5); } await wait(reduced ? 0 : 300); b.classList.add('gone'); if (me) { me.w.pokeSq(0.9); me.w.feel('chew', 'tummy', 0.5); } await wait(reduced ? 0 : 480);
  const ok = w.bn === want.bn; if (ok) { known.set(w.bn, w); me?.w.feel('happy', 'up', 1.5); if (me && !reduced && spec.mood !== 'sleepy') me.w.spin = Math.PI * 2; blip([520, 660, 880], 0.08); speak(w.bn); const n = known.size; say(n === 3 ? 'Three words, and you have not even signed up.' : `${line('yes')} <b lang="bn">${w.bn}</b>`); out.innerHTML = `You know ${[...known.values()].map((k) => `<span lang="bn">${k.bn}</span>`).join(', ')}`; b.style.scale = ''; setTimeout(() => { const left = WORDS.filter((x) => x.box === 'food' && !lot.includes(x)); if (left.length) { const nw = pick(left); lot[lot.indexOf(w)] = nw; b.w = nw; b.innerHTML = `<span lang="bn">${nw.bn}</span><small>${nw.say}</small>`; } b.style.translate = ''; b.classList.remove('fly', 'gone'); ask(); busy = false; }, 1900); }
  else { me?.w.feel('spit', 'rim', 1); me?.w.pokeSq(-1); blip([220, 160], 0.12, 'square'); b.classList.remove('gone', 'fly'); b.classList.add('back'); b.style.scale = ''; b.style.translate = ''; say(line('no', { w: esc(w.en) }), () => say(`I said <b>${esc(want.en)}</b>.`)); setTimeout(() => { b.classList.remove('back'); busy = false; }, 520); }
}
bites.forEach((b) => {
  let d = null; b.addEventListener('pointerdown', (e) => { if (busy || e.button) return; b.setPointerCapture(e.pointerId); d = { x: e.clientX, y: e.clientY, sy: scrollY, far: 0 }; b.classList.add('held'); });
  b.addEventListener('pointermove', (e) => { if (!d) return; const x = e.clientX - d.x, y = e.clientY - d.y; d.far = Math.max(d.far, Math.hypot(x, y)); b.style.translate = `${x}px ${y}px`; const m = mouth(), n = Math.hypot(e.clientX - m.x, e.clientY - m.y) < m.r * 2.1; if (me) me.w.want = n ? { open: 1.35, smile: 0.5, brow: 0.7 } : null; });
  const up = (e) => { if (!d) return; const far = d.far, m = mouth(), n = Math.hypot(e.clientX - m.x, e.clientY - m.y) < m.r * 1.5; d = null; b.classList.remove('held'); if (me) me.w.want = null; if (e.type === 'pointercancel' || (far > 10 && !n)) { b.classList.add('back'); b.style.translate = ''; setTimeout(() => b.classList.remove('back'), 520); } else { b.did = performance.now(); eat(b); } }; b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up);
  b.addEventListener('click', () => { if (performance.now() - (b.did || -999) > 400) eat(b); });
});
deal(true); want = lot[1];
const shake = () => { if (busy) return; if (hp) hp.wob = 1.6; me?.w.pokeSq(1.4); me?.w.feel('wow', 'ears', 1.1); blip([180, 240, 180, 260], 0.06); bites.forEach((b) => b.classList.add('gone')); setTimeout(() => { deal(); ask(); }, 320); }; const arm = shaker(shake); $('#shake').addEventListener('click', () => { arm(); shake(); });
if ($('#shake') && matchMedia('(pointer: coarse)').matches) $('#shake').textContent = 'Shake me for new words';
poke('#hit-hero, #hit-slate, #hit-join');
let nag = false; stage.hooks.push(() => { if (!me || me.slot !== hero || busy) return; const b = me.w.idle > me.w.M.bore; if (b && !nag) say(line('bored')); if (!b && nag) say(`Where were we? <b>${esc(want.en)}</b>.`); nag = b; });

/* ---------- the slate ---------- */
const note = $('#sl-say'), tell = (t) => (note.textContent = t), L = (c) => LETTERS.find((l) => l.ch === c); const tr = new Trace($('#slate'), { pen: (e, on) => { if (me && me.slot === sl) me.eye = on ? new DOMPoint(e.clientX, e.clientY) : null; if (me) me.w.idle = 0; }, say: (t, k) => { tell(t); me?.w.feel(k === 'no' ? 'sad' : k === 'think' ? 'think' : 'calm', k === 'think' ? 'chin' : 'rest', 1.8); }, done: (c) => { const l = L(c); tell(`${c}, ${l.snd}. As in ${l.ex}, ${l.say}: ${l.en}.`); me?.w.feel('happy', 'up', 1.8); if (me && !reduced) me.w.spin = Math.PI * 2; blip([520, 660, 780, 1040], 0.08); speak(l.ex); const p = new Set(store.get('letters', [])); p.add(c); store.set('letters', [...p]); } });
const sl = $('#s-slate'); tr.set('ক'); const keys = $$('#keys button'); keys.forEach((k) => k.addEventListener('click', () => { keys.forEach((j) => j.setAttribute('aria-pressed', j === k)); tr.set(k.dataset.v); tell(`${k.dataset.v}, ${L(k.dataset.v).snd}. Follow the dots.`); })); $('#wipe').addEventListener('click', () => { tr.wipe(); tell('Clean. Start anywhere.'); });

/* ---------- seven cups ---------- */
const days = $('#din'), row = $('#cups'), cups = $$('.cup'), slots = $$('.c-slot'), dl = $('#d-line'); let day = 0;
const dk = () => { const r = days.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - innerHeight)); };
const turn = () => { if (reduced) return; const k = dk() * 6, cw = cups[0].offsetWidth; row.style.transform = `translateX(${-k * cw}px)`; const n = Math.round(k); if (n !== day) { day = n; dl.textContent = DAYS[n][3]; cups.forEach((c, i) => c.classList.toggle('now', i === n)); } };
cups.forEach((c, i) => $('button', c).addEventListener('click', () => { if (reduced) { day = i; dl.textContent = DAYS[i][3]; return; } const r = days.getBoundingClientRect(); scrollTo({ top: r.top + scrollY + ((r.height - innerHeight) * i) / 6, behavior: 'smooth' }); speak(DAYS[i][0]); }));
const perch = () => slots[day === 4 ? (me?.slot === slots[5] ? 5 : 3) : day]; // it never stands on the spilt cup
if (row) { let dx = null; const pin = $('.d-pin'); pin.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse') dx = { x: e.clientX, y: scrollY }; }); addEventListener('pointermove', (e) => { if (dx && Math.abs(e.clientX - dx.x) > 6) { const r = days.getBoundingClientRect(); scrollTo({ top: dx.y - ((e.clientX - dx.x) / cups[0].offsetWidth) * ((r.height - innerHeight) / 6), behavior: 'instant' }); } }); addEventListener('pointerup', () => (dx = null)); }

/* ---------- the shop window ---------- */
const cast = $('#cast'), glass = $('.glass'); let four = null, chosen = 0; const show = (i, quiet) => { chosen = i; const c = CAST[i]; $$('li', cast).forEach((l, j) => { l.classList.toggle('on', j === i); $('button', l).setAttribute('aria-pressed', j === i); }); $('#c-name').textContent = c.name; $('#c-line').textContent = c.line; $('#c-take').textContent = `Study with ${c.name}`; if (quiet) return; glass.classList.remove('tap'); void glass.offsetWidth; glass.classList.add('tap'); blip([700, 900], 0.04); four?.[i].w.poke(); if (four) four[i].w.idle = 0; }; show(0, true);
if (stage.ok) { const idle = window.requestIdleCallback || ((f) => setTimeout(f, 60)), made = [], one = () => { const i = made.length; made.push(stage.add(CAST[i], $(`.slot[data-cast="${i}"]`))); stage.warm(made[i].w.g, made[i].w.pic?.done).then(() => (made.length < CAST.length ? setTimeout(() => idle(one, { timeout: 500 }), 90) : (four = made))); }; setTimeout(() => idle(one, { timeout: 1500 }), 1300); }
$$('.hit', cast).forEach((b) => b.addEventListener('click', () => show(+b.dataset.cast)));
$('#c-take').addEventListener('click', () => { const { kind, eyes, hat, mood, name } = CAST[chosen], s = { kind, eyes, hat, mood, name }; store.set('teacher', s); Object.assign(spec, s); me?.w.wear(s); four?.[chosen].w.feel('happy', 'up', 1.6); $('#c-take').textContent = `${name} is your teacher now`; blip([520, 660, 880], 0.08); });

/* ---------- the form it must not look at ---------- */
const jf = $('#f-join'), jp = $('#j-pass'), js = $('#j-show'), joinS = $('#s-join');
const eyes = () => { if (!me) return; const a = document.activeElement, on = jf.contains(a) && a.matches('input'); me.w.cover = a === jp || a === js ? (jp.type === 'text' ? 'peek' : spec.mood === 'cheeky' && jp.value.length > 4 && jp.value.length % 5 === 0 ? 'peek' : 1) : null; me.eye = on && a !== jp ? a : null; me.eyeX = on ? clamp(0.05 + a.value.length * 0.03, 0, 0.9) : 0.5; if (on) me.w.idle = 0; };
for (const n of ['focusin', 'focusout', 'input']) jf.addEventListener(n, () => setTimeout(eyes)); js.addEventListener('click', () => { const s = jp.type === 'password'; jp.type = s ? 'text' : 'password'; js.textContent = s ? 'Hide' : 'Show'; js.setAttribute('aria-pressed', s); eyes(); }); jf.addEventListener('bad', () => me?.w.feel('think', 'chin', 1.4));
form(jf, (v) => { jp.value = ''; if (me) { me.w.cover = null; me.eye = null; me.w.feel('happy', 'up', 1.6); } jf.hidden = true; $('#j-who').textContent = v.name.trim(); const d = $('#j-done'); d.hidden = false; d.focus({ preventScroll: true }); blip([520, 660, 780, 1040], 0.09); setTimeout(() => $('#f-pot').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' }), 1500); });

/* ---------- where it stands ---------- */
const spots = [[$('#haari'), () => hero], [$('#likho'), () => sl], [days, perch], [$('#mejaj'), () => joinS], [$('#join'), () => joinS]];
const here = () => { const c = innerHeight * 0.55; for (const [s, f] of spots) { const r = s.getBoundingClientRect(); if (r.bottom > c) return f(); } return joinS; };
if (me) { me.next = here; stage.hooks.push(() => { turn(); if (me.before || me.bed) return; const s = here(); if (s !== me.slot) { me.eye = null; me.go(s, slots.includes(s) ? 0.5 : 0.8); } }); } else addEventListener('scroll', turn, { passive: true });

/* ---------- an unattended tour ---------- */
if (isReel) import('./reel.js').then((m) => m.tour({ eat, bites, get want() { return want; }, show, tr, jf, jp }));
