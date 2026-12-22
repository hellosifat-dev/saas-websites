// The feeding game. Ten little rounds of five kinds. A wrong answer is never the end: try again until it is right.
import { $, $$, reduced, blip, store, shuffle, T, wait } from './core.js?v=k5';
import { me, start, say, line, poke, spec } from './teacher.js?v=k5';
import { PICS, ANIMALS, FRUITS, COLOURS, NUMS, LETTERS } from './data.js?v=k5';
import { drop, stuck, wiggle, rain, age, hint } from './kid.js?v=k5';
import { give, where, forLetter, SAY } from './lines.js?v=k5';
import { note as learn, one } from './know.js?v=k5';
start('#s-lesson');
const q = $('#q'), jar = $('#l-bar'), bn = (s) => `<b lang="bn">${s}</b>`, few = (a, w, k = age().choices) => shuffle([w, ...shuffle(a.filter((x) => x !== w)).slice(0, k - 1)]);
const withPic = LETTERS.filter((l) => l.pic && !l.pic.includes('golla') && l.ch !== 'ঙ');
const ORDER = ['feed', 'find', 'count', 'letter', 'colour', 'feed', 'find', 'count', 'letter', 'find'];
let n = 0, clean = 0, slip = false, now, last;
const digits = (v) => String(v).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);
const bar = () => { jar.style.setProperty('--v', n / ORDER.length); jar.setAttribute('aria-valuenow', n); $('span', jar).textContent = `${digits(n)} / ১০`; };
const pic = (w) => `<img src="${w.img}" alt="" width="640" height="640">`;
const KINDS = {
  feed() { const w = one('w', FRUITS, last); return { of: ['w', w], ask: give(w), opts: few(FRUITS, w).map((x) => ({ ok: x === w, html: pic(x), w: x })), yes: w, pic: hint(w) }; },
  find() { const w = one('w', ANIMALS, last); return { of: ['w', w], ask: where(w), opts: few(ANIMALS, w).map((x) => ({ ok: x === w, html: pic(x), w: x })), yes: w, pic: hint(w) }; },
  count() { const top = age().max, w = one('n', NUMS.slice(1, top === 5 ? 4 : top === 10 ? 7 : 12), last, (x) => x.n), k = w.n; return { of: ['n', { k }], ask: SAY.howmany, show: `<div class="balls">${'<img src="img/ball.webp" alt="" width="200" height="200">'.repeat(k)}</div>`, opts: few(NUMS.slice(Math.max(0, k - 4), k + 3), w).map((x) => ({ ok: x === w, html: `<b class="dg" lang="bn">${x.d}</b><small lang="bn">${x.bn}</small>`, w: x })), yes: w }; },
  letter() { const l = one('l', withPic, last, (x) => x.ch); return { of: ['l', { k: l.ch }], ask: [`${bn(l.ch)}-তে কী?`, `What starts with ${bn(l.ch)}?`], show: `<b class="big" lang="bn">${l.ch}</b>`, opts: few(withPic, l).map((x) => ({ ok: x === l, html: `<img src="${x.pic}" alt="" width="640" height="640">`, w: { bn: x.ex, en: x.en } })), yes: { bn: forLetter(l.ch, l.ex), en: l.en }, hear: l.ch }; },
  colour() { const w = one('c', COLOURS, last); return { of: ['c', w], ask: where(w), opts: few(COLOURS, w).map((x) => ({ ok: x === w, html: `<i class="drop" style="--c:${x.c}"></i>`, w: x })), yes: w, pic: hint(w) }; },
};
function next() {
  slip = false; if (n >= ORDER.length) return end(); now = KINDS[ORDER[n]](); last = now.of[1];
  q.innerHTML = `<h2>${T(...now.ask)}</h2>${now.show || ''}<div class="opt3" role="group" aria-label="${T('উত্তর', 'Answers')}"></div><button type="button" class="hear-q" id="hear-q">${T('আবার শোনো', 'Hear it again')}</button>`;
  const g = $('.opt3', q); g.style.setProperty('--n', now.opts.length); for (const o of now.opts) { const b = document.createElement('button'); b.type = 'button'; b.className = 'op3'; b.dataset.ok = o.ok ? '1' : ''; b.innerHTML = o.html; b.setAttribute('aria-label', `${o.w.bn}${o.w.en ? ', ' + o.w.en : ''}`); b.addEventListener('click', () => answer(b, o)); g.append(b); }
  $('#hear-q').addEventListener('click', () => say(now.ask, null, now.pic)); say(now.ask, null, now.pic);
  if (n) { const h = $('h2', q); h.tabIndex = -1; h.style.outline = 'none'; h.focus({ preventScroll: true }); }
  if (!reduced) q.animate([{ transform: 'translateX(60px) rotate(2deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.2,.9,.3,1.2)' });
}
function answer(b, o) {
  if (!slip) learn(now.of[0], now.of[1].k, !!o.ok);
  if (o.ok) { if (!slip) clean++; n++; bar(); $$('button', q).forEach((x) => (x.disabled = true)); b.classList.add('yes'); me?.w.feel('happy', 'up', 1.5); if (me && !reduced && spec.mood !== 'sleepy') me.w.spin = Math.PI * 2; blip([520, 660, 880], 0.08); const y = line('yes'); const said = say([`${y[0]} ${bn(now.yes.bn)}!`, `${y[1]} ${bn(now.yes.bn)}${now.yes.en ? `, ${now.yes.en}` : ''}.`]); Promise.all([said, wait(1700)]).then(() => setTimeout(next, 450)); }
  else { slip = true; b.classList.add('no'); b.disabled = true; me?.w.feel('spit', 'rest', 1.1); me?.w.pokeSq(-0.9); blip([220, 160], 0.12, 'square'); say(line('no', { w: o.w.bn, e: o.w.en }), () => say(now.ask, null, now.pic)); }
}
function end() {
  const past = store.get('games', 0) + 1; store.set('games', past); rain(); setTimeout(() => drop('game', $('.res', q)), 600); store.set('lesson', { clean, at: Date.now() });
  q.innerHTML = `<div class="res"><h2>${T(clean > 8 ? 'হাঁড়ি একদম খালি!' : clean > 5 ? 'পেট ভরে গেছে!' : 'শেষ পর্যন্ত খেললে!', clean > 8 ? 'The pot is empty!' : clean > 5 ? 'A full tummy!' : 'You played to the end!')}</h2><p>${T(`প্রথমবারেই ঠিক: ${digits(clean)}টা, দশটার মধ্যে।`, `Right first time: ${clean} out of 10.`)}</p><div class="do"><button type="button" class="btn" id="again">${T('আবার খেলি', 'Play again')}</button><a class="btn line" href="index.html">${T('বাড়ি যাই', 'Go home')}</a></div></div>`;
  $('#again').addEventListener('click', () => { n = 0; clean = 0; bar(); next(); }); me?.w.feel('happy', 'wave', 2.4); say(clean > 5 ? SAY.well : SAY.over);
}
poke('#hit-lesson', () => say(now?.ask || line('poke')));
let first = true; addEventListener('pointerdown', () => { if (first && now) { first = false; say(now.ask, null, now.pic); } }, { once: true });
bar(); setTimeout(() => me?.w.feel('happy', 'wave', 1.6), 300); next();

/* ---------- stuck: ask again, then show which one ---------- */
stuck({ again: () => now && n < ORDER.length && say(now.ask, null, now.pic), hint: () => n < ORDER.length && wiggle($('.op3[data-ok="1"]:not(:disabled)', q)) }).start();
