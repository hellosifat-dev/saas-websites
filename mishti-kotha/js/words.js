// Pictures: tap one to hear its name, then play find-it.
import { $, $$, reduced, speak, blip, shuffle, pick, store, T } from './core.js?v=k5';
import { me, start, say, poke, line } from './teacher.js?v=k5';
import { ANIMALS, FRUITS, COLOURS, PICS } from './data.js?v=k5';
import { drop, stuck, wiggle, age, hint, bnNum } from './kid.js?v=k5';
import { where, SAY } from './lines.js?v=k5';
import { note as learn, one } from './know.js?v=k5';
start('#s-words');
const SET = { animal: ANIMALS, fruit: FRUITS, colour: COLOURS }, li = $$('#cards li'), tabs = $$('#tabs button'), game = $('#game'), find = $('#find'), cards = $('#cards'); let box = 'animal', want = null, right = 0, busy = false, slip = false;
const heard = new Set(store.get('heard', []));
const item = (k) => SET[box].find((w) => w.k === k);
const tell = (w) => { const p = PICS[w.k]; return p ? [`${w.bn}। ${p.line[0]}`, `<b lang="bn">${w.bn}</b>. ${p.line[1]}`] : [`${w.bn}।`, `<b lang="bn">${w.bn}</b>, ${w.en}.`]; };
function showBox() { li.forEach((l) => (l.hidden = l.dataset.box !== box)); if (!find.hidden) round(); }
tabs.forEach((t) => t.addEventListener('click', () => { tabs.forEach((x) => x.setAttribute('aria-pressed', x === t)); box = t.dataset.v; showBox(); if (find.hidden) say([`${t.querySelector('[lang]').textContent}। ${SAY.tap[0]}`, `${t.querySelector('small').textContent}. Tap a picture.`]); }));
$$('.card', cards).forEach((b) => b.addEventListener('click', () => { const w = item(b.dataset.k); $$('.card.on').forEach((s) => s.classList.remove('on')); b.classList.add('on', 'seen'); if (!reduced) b.animate([{ transform: 'none' }, { transform: 'translateY(-12px) rotate(-2deg)' }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.3,1.6,.5,1)' }); say(tell(w)); me?.w.feel('wow', 'up', 0.9); heard.add(w.k); store.set('heard', [...heard]); }));

/* find-it: the teacher names one, the child taps it among four */
const choices = $('#choices'), score = $('#score');
function round() {
  busy = false; const all = SET[box], w = one(box === 'colour' ? 'c' : 'w', all, want), four = shuffle([w, ...shuffle(all.filter((x) => x !== w)).slice(0, age().choices - 1)]); want = w; slip = false;
  choices.innerHTML = four.map((x) => `<button type="button" class="card${x.c ? ' col' : ''}" data-k="${x.k}"${x.c ? ` style="--c:${x.c}"` : ''} aria-label="${T('ছবি', 'Picture')}">${x.c ? `<i class="drop">${x.pic ? `<img src="img/pic/${x.pic}.webp" alt="" width="640" height="640">` : ''}</i>` : `<img src="${x.img}" alt="" width="640" height="640">`}</button>`).join('');
  $$('.card', choices).forEach((b) => b.addEventListener('click', () => answer(b))); choices.style.setProperty('--n', four.length); score.hidden = !age().score;
  score.textContent = T(`ঠিক হয়েছে: ${bnNum(right)}টা`, `Right so far: ${right}`); pic = hint(w.c ? w : PICS[w.k] || w); ask();
}
let pic = null; const ask = () => say(where(want), null, pic);
async function answer(b) {
  if (busy) return; const x = item(b.dataset.k); if (!slip) learn(want.c ? 'c' : 'w', want.k, x === want); slip = true;
  if (x === want) { busy = true; right++; b.classList.add('yes'); if (right % 5 === 0) drop('find', b); blip([520, 660, 880], 0.08); me?.w.feel('happy', 'up', 1.5); if (me && !reduced && right % 3 === 0) me.w.spin = Math.PI * 2; const y = line('yes'); await say([`${y[0]} ${x.bn}!`, `${y[1]} <b lang="bn">${x.bn}</b>, ${x.en}.`]); setTimeout(round, 900); }
  else { b.classList.add('no'); b.disabled = true; blip([220, 160], 0.12, 'square'); me?.w.feel('spit', 'rest', 1); say(line('no', { w: x.bn, e: x.en }), () => ask()); }
}
game.addEventListener('click', () => { const on = find.hidden; find.hidden = !on; cards.hidden = on; game.setAttribute('aria-pressed', on); game.innerHTML = on ? T('শুধু দেখব', 'Just look') : T('খুঁজে দাও', 'Find it'); if (on) { right = 0; round(); } else say(SAY.back); });
$('#hear').addEventListener('click', ask);
poke('#hit-words', () => (find.hidden ? say(line('poke')) : ask()));
addEventListener('ui', () => { game.innerHTML = find.hidden ? T('খুঁজে দাও', 'Find it') : T('শুধু দেখব', 'Just look'); });

/* ---------- stuck in find-it: ask again, then show which one ---------- */
stuck({ again: () => !find.hidden && !busy && ask(), hint: () => !find.hidden && !busy && wiggle($$('.card', choices).find((b) => b.dataset.k === want?.k)) }).start();
