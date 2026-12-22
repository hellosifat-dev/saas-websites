// Home: feed it the fruit it asks for, pick a plate, write a letter, pick a friend, and the grown-ups' door.
import { $, $$, first, reduced, isReel, shuffle, pick, store, shaker, esc, blip, T, speak, canSay, warm } from './core.js?v=k4';
import { stage, spec, me, start, say, line, poke } from './teacher.js?v=k4';
import { CAST, LETTERS, FRUITS, readOut, gen } from './data.js?v=k4';
import { Trace } from './trace.js?v=k4';
import { drop, stuck, wiggle, pile, total, bnNum, ageKey } from './kid.js?v=k4';
import { give, SAY } from './lines.js?v=k4';
import { note as learn, one, day } from './know.js?v=k4';
import { shelf } from './shelf.js?v=k4';
// the request shows its fruit too, for the youngest and for devices with no Bangla voice
const hintPic = () => (ageKey() === 's' || !canSay() ? want.img : null);

/* ---------- the pot, and the opening: the lid lifts off and out it comes ---------- */
const hero = $('#s-hero'), hp = stage.ok ? stage.pot(hero) : null; start('#s-hero'); if (me) me.home = hero;
if (hp && first && !reduced) { hp.open = 0; hp.want = 0; me.sink = me.sk = 1.6; setTimeout(() => { hp.want = 1; me.sink = 0; me.w.pokeSq(-1); me.w.feel('wow', 'up', 0.7); }, 260); setTimeout(() => me.w.feel('happy', 'wave', 1.8), 1000); }

/* ---------- feeding: it names a fruit in Bangla, the child finds the picture ---------- */
const box = $('#bites'), bites = $$('.bite', box), out = $('#eaten'), known = new Map(); let want, lot = [], busy = false, heard = false, slip = false;
const mouth = () => (me && me.scr ? { x: me.scr.x, y: me.scr.y + me.scr.r * 0.1, r: me.scr.r } : (() => { const r = hero.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height * 0.35, r: r.width / 4 }; })());
const asks = (w) => give(w, known.size ? 1 : 0);
const ask = () => { const left = lot.filter((w) => !known.has(w.k)); want = one('w', left.length ? left : lot, want); slip = false; say(asks(want), null, hintPic()); };
function deal(keep) { lot = keep ? ['mango', 'banana', 'lychee', 'apple', 'guava', 'orange'].map((k) => FRUITS.find((w) => w.k === k)) : shuffle(FRUITS).slice(0, 6); bites.forEach((b, i) => { const w = (b.w = lot[i]); b.dataset.k = w.k; b.innerHTML = `<img src="${w.img}" alt="" width="640" height="640"><span lang="bn">${w.bn}</span><small>${w.en}</small>`; b.setAttribute('aria-label', `${w.bn}, ${w.en}`); b.classList.remove('gone', 'fly', 'back', 'held'); b.style.translate = b.style.scale = ''; }); }
async function eat(b) {
  if (busy) return; busy = true; const w = b.w, m = mouth(), r = b.getBoundingClientRect(), [tx, ty] = (b.style.translate || '0px 0px').split(' ').map(parseFloat); b.classList.remove('held', 'back'); b.classList.add('fly'); b.style.translate = `${(tx || 0) + m.x - (r.left + r.width / 2)}px ${(ty || 0) + m.y + m.r * 0.15 - (r.top + r.height / 2)}px`; b.style.scale = 0.3; if (me) { me.w.want = null; me.w.feel('chew', 'rest', 0.9); }
  await new Promise((go) => setTimeout(go, reduced ? 60 : 420));
  const ok = w.k === want.k;
  if (!slip) learn('w', want.k, ok); if (!ok) slip = true;
  if (ok) { known.set(w.k, w); b.classList.add('gone'); me?.w.feel('happy', 'up', 1.5); if (me && !reduced && spec.mood !== 'sleepy') me.w.spin = Math.PI * 2; blip([520, 660, 880], 0.08); const n = known.size, y = line('yes'); if (n === 3) knock(); say(n === 3 ? SAY.three : [`${y[0]} <b lang="bn">${w.bn}</b>!`, `${y[1]} <b lang="bn">${w.bn}</b>, ${esc(w.en)}.`]); out.innerHTML = `${T('খেয়েছে', 'Eaten')}: ${[...known.values()].map((k) => `<span lang="bn">${k.bn}</span>`).join(' · ')}`; store.set('fed', [...new Set([...store.get('fed', []), w.k])]); if (known.size % 3 === 0) drop('feed', hero); setTimeout(() => { if (known.size >= lot.length) { known.clear(); deal(); } busy = false; ask(); }, 2300); }
  else { me?.w.feel('spit', 'rim', 1); me?.w.pokeSq(-1); blip([220, 160], 0.12, 'square'); b.classList.remove('fly'); b.classList.add('back'); b.style.scale = ''; b.style.translate = ''; say(line('no', { w: w.bn, e: w.en }), () => say(asks(want), null, hintPic())); setTimeout(() => { b.classList.remove('back'); busy = false; }, 520); }
}
bites.forEach((b) => {
  let d = null; b.addEventListener('pointerdown', (e) => { if (busy || e.button) return; b.setPointerCapture(e.pointerId); d = { x: e.clientX, y: e.clientY, far: 0 }; b.classList.add('held'); if (!heard) { heard = true; } });
  b.addEventListener('pointermove', (e) => { if (!d) return; const x = e.clientX - d.x, y = e.clientY - d.y; d.far = Math.max(d.far, Math.hypot(x, y)); b.style.translate = `${x}px ${y}px`; const m = mouth(), n = Math.hypot(e.clientX - m.x, e.clientY - m.y) < m.r * 2.1; if (me) me.w.want = n ? { open: 1.35, smile: 0.5, brow: 0.7 } : null; });
  const up = (e) => { if (!d) return; const far = d.far, m = mouth(), n = Math.hypot(e.clientX - m.x, e.clientY - m.y) < m.r * 1.6; d = null; b.classList.remove('held'); if (me) me.w.want = null; if (e.type === 'pointercancel' || (far > 10 && !n)) { b.classList.add('back'); b.style.translate = ''; setTimeout(() => b.classList.remove('back'), 520); } else { b.did = performance.now(); eat(b); } };
  b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up);
  b.addEventListener('click', () => { if (performance.now() - (b.did || -999) > 400) eat(b); });
});
deal(true); want = lot[0]; warm(lot.flatMap((w) => [give(w)[0], give(w, 1)[0], w.bn, `এটা ${w.bn}`]));
const shake = () => { if (busy) return; if (hp) hp.wob = 1.6; me?.w.pokeSq(1.4); me?.w.feel('wow', 'ears', 1.1); blip([180, 240, 180, 260], 0.06); bites.forEach((b) => b.classList.add('gone')); setTimeout(() => { known.clear(); deal(); ask(); }, 320); }; const arm = shaker(shake); $('#shake').addEventListener('click', () => { arm(); shake(); });
poke('#hit-hero, #hit-rooms, #hit-slate, #hit-door', () => (me?.slot === hero ? say(asks(want), null, hintPic()) : say(line('poke'))));
// the first touch anywhere lets the voice speak (browsers keep quiet until then)
addEventListener('pointerdown', () => { if (!heard) { heard = true; say(asks(want), null, hintPic()); } }, { once: true });
let nag = false; stage.hooks.push(() => { if (!me || me.slot !== hero || busy) return; const b = me.w.idle > me.w.M.bore; if (b && !nag) say(line('bored')); if (!b && nag) say(asks(want), null, hintPic()); nag = b; });

/* ---------- the plates: each says its name when a finger comes near ---------- */
$$('.plate').forEach((p) => { const hi = () => { if (p.said && performance.now() - p.said < 2500) return; p.said = performance.now(); speak(p.dataset.say); me?.w.feel('wow', 'up', 0.8); }; p.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && hi()); p.addEventListener('focus', hi); });

/* ---------- the slate ---------- */
const note = $('#sl-say'), tell = (t) => (note.textContent = Array.isArray(t) ? T(...t) : t), L = (c) => LETTERS.find((l) => l.ch === c), sl = $('#s-slate');
const tr = new Trace($('#slate'), { pen: (e, on) => { if (me && me.slot === sl) me.eye = on ? new DOMPoint(e.clientX, e.clientY) : null; if (me) me.w.idle = 0; }, say: (t, k) => { tell(t); me?.w.feel(k === 'no' ? 'sad' : k === 'think' ? 'think' : 'calm', k === 'think' ? 'chin' : 'rest', 1.8); }, done: (c) => { tell(SAY.wrote); me?.w.feel('happy', 'up', 1.8); if (me && !reduced) me.w.spin = Math.PI * 2; blip([520, 660, 780, 1040], 0.08); speak(readOut(L(c))); const s = new Set(store.get('letters', [])); s.add(c); store.set('letters', [...s]); learn('l', c, true); } });
tr.set('অ'); const keys = $$('#keys button'); keys.forEach((k) => k.addEventListener('click', () => { keys.forEach((j) => j.setAttribute('aria-pressed', j === k)); tr.set(k.dataset.v); const l = L(k.dataset.v); tell([`${l.ch}-তে ${l.ex}। দাগের ওপর দিয়ে লেখো।`, `${l.ch}, as in ${l.ex} (${l.en}). Follow the dots.`]); speak(readOut(l)); })); $('#wipe').addEventListener('click', () => { tr.wipe(); tell(['পরিষ্কার। আবার শুরু করো।', 'Clean. Start again.']); });

/* ---------- the shop window ---------- */
const cast = $('#cast'), glass = $('.glass'); let four = null, chosen = 0;
const show = (i, quiet) => { chosen = i; const c = CAST[i]; $$('li', cast).forEach((l, j) => { l.classList.toggle('on', j === i); $('button', l).setAttribute('aria-pressed', j === i); }); $('#c-name').innerHTML = `<span lang="bn">${c.bn}</span> <small>${c.name}</small>`; $('#c-line').textContent = T(...c.line); $('#c-take').textContent = T(`${gen(c.bn)} সাথে খেলব`, `Play with ${c.name}`); if (quiet) return; four?.[i].w.feel('happy', 'up', 1.4); four?.[i].w.pokeSq(1); speak(c.bn); if (!reduced) glass.animate([{ transform: 'none' }, { transform: 'translateX(-3px)' }, { transform: 'translateX(2px)' }, { transform: 'none' }], 260); };
if (stage.ok) { const idle = window.requestIdleCallback || ((f) => setTimeout(f, 60)), made = [], one = () => { const i = made.length; made.push(stage.add(CAST[i], $(`.slot[data-cast="${i}"]`))); stage.warm(made[i].w.g, made[i].w.pic?.done).then(() => (made.length < CAST.length ? setTimeout(() => idle(one, { timeout: 500 }), 90) : (four = made))); }; setTimeout(() => idle(one, { timeout: 1500 }), 1800); }
$$('.hit', cast).forEach((b) => b.addEventListener('click', () => show(+b.dataset.cast)));
$('#c-take').addEventListener('click', () => { const { kind, eyes, hat, mood, name } = CAST[chosen], s = { kind, eyes, hat, mood, name }; store.set('teacher', s); Object.assign(spec, s); me?.w.wear(s); four?.[chosen].w.feel('happy', 'up', 1.6); $('#c-take').textContent = T(`এখন থেকে ${CAST[chosen].bn} তোমার শিক্ষক`, `${name} is your teacher now`); blip([520, 660, 880], 0.08); say(line('hi')); });
addEventListener('ui', () => show(chosen, true));

/* ---------- where it stands ---------- */
const rooms = $('#s-rooms'), door = $('#s-door');
const spots = [[$('#haari'), () => hero], [$('#ghor'), () => rooms], [$('#likho'), () => sl], [$('#mejaj'), () => door], [$('#door'), () => door]];
const here = () => { const c = innerHeight * 0.55; for (const [s, f] of spots) { const r = s.getBoundingClientRect(); if (r.bottom > c) return f(); } return door; };
if (me) { me.next = here; stage.hooks.push(() => { if (me.before || me.bed) return; const s = here(); if (s !== me.slot) { me.eye = null; me.go(s, 0.8); if (s === door) me.w.feel('think', 'chin', 1.6); } }); }

/* ---------- an unattended tour ---------- */
if (isReel) import('./reel.js?v=k4').then((m) => m.tour({ eat, bites, get want() { return want; }, show, tr }));

/* ---------- stuck in the hero: ask again, then show which fruit ---------- */
const inHero = () => me?.slot === hero && !busy && document.visibilityState === 'visible' && hero.getBoundingClientRect().bottom > 0;
stuck({ again: () => inHero() && say(asks(want), null, hintPic()), hint: () => inHero() && wiggle(bites.find((b) => b.w?.k === want.k && !b.classList.contains('gone'))) }).start();

/* ---------- the sweet jar ---------- */
const fillJar = () => { pile($('#heap'), $('#by-list')); const n = $('#by-n'); if (n) n.textContent = bnNum(total()); };
/* ---------- today's guest, and the shelf of what was made for the guests ---------- */
const guest = $('#to-guest'), came = () => store.get('guest', {}).done === day(); if (came()) { guest.href = '#dokan'; guest.innerHTML = T('আমার দোকান', 'My shop'); }
function knock() { if (came()) return; setTimeout(() => { if (me?.slot !== hero) return; blip([150, 110], 0.09, 'sine'); guest.classList.add('knock'); me?.w.feel('wow', 'ears', 1.2); say(SAY.knock); }, 5200); }
shelf($('#shelf'), (w, b) => { speak(w.bn); if (!reduced) b.animate([{ transform: 'none' }, { transform: 'translateY(-10px) rotate(-5deg)' }, { transform: 'none' }], { duration: 380, easing: 'ease-out' }); });
if (location.hash === '#dokan') setTimeout(() => $('#dokan').scrollIntoView({ block: 'center' }), 60);
fillJar(); addEventListener('jar', fillJar); addEventListener('ui', fillJar);
