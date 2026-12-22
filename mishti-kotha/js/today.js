// Today's guest: one small story a day. A knock at the door, eight things to do together, a goodbye, and then it is over.
// It never starts the next one by itself, nothing is lost by missing a day, and a guest waits until there is time.
import { $, $$, store, speak, blip, reduced, T, wait, shuffle, warm } from './core.js?v=k6';
import { me, start, say, poke, line, spec } from './teacher.js?v=k6';
import { PICS, ANIMALS, FRUITS, COLOURS, NUMS, LETTERS, RHYMES } from './data.js?v=k6';
import { GUESTS, GUEST, SAY, came, starts, forLetter, seek, give, ta } from './lines.js?v=k6';
import { note as learn, one, day } from './know.js?v=k6';
import { ageKey, age, stuck, wiggle, drop, rain } from './kid.js?v=k6';
import { Trace } from './trace.js?v=k6';
import { shondesh, keepIt, DOUGH, TOP } from './shelf.js?v=k6';
start('#s-today');
const q = $('#q'), tray = $('#t-tray'), seat = $('#seat'), door = $('#guest-door'), Q = (s) => $(s, q), K = ageKey(), STEPS = 8;
const b = (s) => `<b lang="bn">${s}</b>`, join = (...l) => [l.map((x) => x[0]).join(' '), l.map((x) => x[1]).join(' ')];

/* ---------- which guest, and how far the story had got ---------- */
const S = { i: 0, done: null, at: 0, ...store.get('guest', {}) }; if (S.done != null && S.done < day()) { S.i++; S.done = null; S.at = 0; }
const w = PICS[GUEST[S.i % GUEST.length]], L = LETTERS.find((l) => l.ch === w.bn[0]), keep = () => store.set('guest', S); keep();
const got = { letter: null, n: null, colour: null, made: null };

/* ---------- small helpers ---------- */
let now = null, live = 0;
const room = $('.t-room'); /** The question is already written large beside Golla, so the bubble only shows when it has something else to say. */
const pose = (t, pic) => { room.classList.toggle('same', !pic); return say(t, null, pic); };
const tell = async (t, pic) => { room.classList.remove('same'); const ok = await say(t, null, pic); if (!ok) await wait(Math.min(2600, 900 + T(...t).replace(/<[^>]+>/g, '').length * 38)); };
const joy = (big) => { me?.w.feel('happy', 'up', big ? 1.8 : 1.3); if (big && me && !reduced && spec.mood !== 'sleepy') me.w.spin = Math.PI * 2; blip([520, 660, 880], 0.08); };
const oops = () => { me?.w.feel('think', 'chin', 1.2); blip([260, 200], 0.1); };
const bar = () => { tray.setAttribute('aria-valuenow', S.at); $$('i', tray).forEach((x, i) => x.classList.toggle('on', i < S.at)); };
/** Put a scene on the table. */
function put(html, cls = '') { q.className = 't-q ' + cls.split(' ').filter(Boolean).map((c) => 'k-' + c).join(' '); q.innerHTML = html; if (!reduced) q.animate([{ transform: 'translateY(26px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.2,.9,.3,1.1)' }); scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }); }
const title = (t) => `<h2 class="t-h">${T(...t)}</h2>`;
/** Ask with a few answers; resolves when the right one is tapped. The first try is what gets remembered. */
function choose(ask, opts, { html = '', cls = '', wrong, onFirst, pic } = {}) {
  put(`${title(ask)}${html}<div class="opt3" role="group" aria-label="${T('উত্তর', 'Answers')}" style="--n:${opts.length}"></div>`, cls); let clean = true;
  return new Promise((done) => {
    const g = Q('.opt3'); now = { ask, pic, right: null }; live++;
    for (const o of opts) { const x = document.createElement('button'); x.type = 'button'; x.className = 'op3 ' + (o.cls || ''); x.innerHTML = o.html; x.setAttribute('aria-label', o.label); if (o.ok) now.right = x; g.append(x);
      x.addEventListener('click', async () => { if (!now || x.disabled) return; if (clean) onFirst?.(!!o.ok); if (o.ok) { now = null; $$('button', g).forEach((y) => (y.disabled = true)); x.classList.add('yes'); joy(); done(x); } else { clean = false; x.classList.add('no'); x.disabled = true; oops(); const mine = now; await tell(wrong?.(o) || SAY.look); if (now === mine && now) pose(ask, pic); } }); }
    pose(ask, pic);
  });
}
const pics = (right, all, no = []) => shuffle([right, ...shuffle(all.filter((x) => x !== right && !no.includes(x.k))).slice(0, age().choices - 1)]).map((x) => ({ ok: x === right, html: `<img src="${x.img}" alt="" width="640" height="640">`, label: `${x.bn}, ${x.en}`, x }));
const isA = (o) => [`এটা ${b(o.x.bn)}।`, `That is ${b(o.x.bn)}.`];
/** A button that ends a scene, and a quiet one to move on without doing it. */
const act = (t, id = 'go') => `<button type="button" class="btn" id="${id}">${T(...t)}</button>`, pass = `<button type="button" class="t-pass" id="pass">${T('পরেরটা', 'Next')}</button>`;
const press = (id) => new Promise((r) => Q('#' + id).addEventListener('click', () => r(id), { once: true }));

/* ---------- the door ---------- */
const art = $('#g-art'); $('#g-img').src = w.img; const swing = (to) => { art.dataset.open = to; };
async function knock() {
  $('#t-start-box').hidden = true; blip([150, 110], 0.09, 'sine'); swing('ajar'); me?.w.feel('wow', 'ears', 1.2); const [bn, en, no] = GUESTS[w.k], r = [bn, en]; await wait(500); await tell(r);
  await choose(join(r, SAY.who), pics(w, ANIMALS, no), { wrong: isA, onFirst: (ok) => learn('w', w.k, ok), cls: 'at-door' });
}
async function welcome(again) { swing('wide'); if (!again) joy(true); await tell(join(came(w), SAY.inside)); seat.innerHTML = `<img src="${w.img}" alt="" width="640" height="640"><b lang="bn">${w.bn}</b>`; seat.hidden = false; document.body.classList.add('is-in'); if (!reduced) seat.animate([{ transform: 'translateX(90px) scale(.6)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 520, easing: 'cubic-bezier(.2,1.2,.3,1)' }); await wait(500); }

/* ---------- the scenes ---------- */
const PARTS = (s) => (globalThis.Intl?.Segmenter ? [...new Intl.Segmenter('bn', { granularity: 'grapheme' }).segment(s)].map((x) => x.segment) : [...s]);
const SCENES = [
  /* 1. Golla has written the name with the wrong letter, and the child puts it right */
  async function name() {
    const others = LETTERS.filter((l) => l.ch !== L.ch && !'ঙঞণৎংঃঁড়ঢ়য়ঋঌঐঔঊঈ'.includes(l.ch)), bad = one('l', others, null, (x) => x.ch), wrong = bad.ch + w.bn.slice(1);
    const card = `<div class="t-card" lang="bn" id="card"><span>${wrong}</span></div>`; put(`${title(SAY.name)}${card}`, 'has-card'); me?.w.feel('happy', 'chin', 1.6); await tell(SAY.name);
    const opts = shuffle([L, ...[bad, ...shuffle(others.filter((x) => x !== bad))].slice(0, age().choices - 1)]).map((l) => ({ ok: l === L, html: `<span lang="bn">${l.ch}</span>`, cls: 'mould full', label: l.nm, l }));
    await choose(starts(w), opts, { html: card, cls: 'has-card', wrong: (o) => [`এটা ${b(o.l.nm)}।`, `That is ${b(o.l.nm)}.`], onFirst: (ok) => learn('l', L.ch, ok) });
    const c = Q('#card'); c.classList.add('fix'); await wait(reduced ? 0 : 320); c.innerHTML = `<span>${w.bn}</span>`; const past = store.get('taught', []); got.letter = L;
    await tell(join(SAY.oh, [`${b(forLetter(L.ch, w.bn))}!`, `${b(forLetter(L.ch, w.bn))}!`])); await tell(past.includes(L.ch) ? SAY.recall : SAY.taught); store.set('taught', [...new Set([...past, L.ch])]);
  },
  /* 2. small ones feed the guest, the middle ones write the letter, the oldest build the name */
  async function make() {
    if (K === 's') { const f = one('w', FRUITS); await tell(SAY.hungry); await choose(give(f), pics(f, FRUITS), { wrong: isA, pic: f.img, onFirst: (ok) => learn('w', f.k, ok) }); await tell([`${line('yes')[0]} ${b(f.bn)}!`, `${b(f.bn)}, ${f.en}.`]); return; }
    if (K === 'm') {
      put(`${title(SAY.write)}<div class="board t-board"><canvas id="t-slate" width="700" height="700" role="img" aria-label="${T('লেখার স্লেট', 'Slate for writing')}"></canvas><p class="sl-say" id="t-say" aria-live="polite"></p><button type="button" class="wipe" id="t-wipe">${T('মোছো', 'Wipe')}</button></div>${pass}`, 'write'); const note = Q('#t-say');
      const ok = await new Promise((r) => { const tr = new Trace(Q('#t-slate'), { pen: (e, on) => { if (me) { me.eye = on ? new DOMPoint(e.clientX, e.clientY) : null; me.w.idle = 0; } }, say: (t) => (note.textContent = T(...t)), done: () => r(true) }); tr.set(L.ch); Q('#t-wipe').addEventListener('click', () => { tr.wipe(); note.textContent = ''; }); Q('#pass').addEventListener('click', () => r(false)); tell(join(SAY.write, [`${b(L.nm)}।`, `${b(L.nm)}.`])); });
      if (me) me.eye = null; if (ok) { const s = new Set(store.get('letters', [])); s.add(L.ch); store.set('letters', [...s]); learn('l', L.ch, true); joy(true); await wait(500); await tell(SAY.wrote); } return;
    }
    const want = PARTS(w.bn), extra = shuffle([...new Set(ANIMALS.filter((x) => x !== w).flatMap((x) => PARTS(x.bn)))].filter((p) => !want.includes(p))).slice(0, 2);
    put(`${title(SAY.build)}<ol class="t-slots">${want.map(() => '<li></li>').join('')}</ol><div class="t-tiles">${shuffle([...want, ...extra]).map((p) => `<button type="button" class="mould full" data-p="${p}"><span lang="bn">${p}</span></button>`).join('')}</div>`, 'build'); say(join(SAY.build, [`${b(w.bn)}।`, `${b(w.bn)}, ${w.en}.`])); let at = 0, clean = true; const slots = $$('.t-slots li', q), hint = () => (now.right = $$('.t-tiles button:not(:disabled)', q).find((x) => x.dataset.p === want[at])); now = { ask: join(SAY.build, [`${b(w.bn)}।`, `${b(w.bn)}, ${w.en}.`]), right: null }; hint();
    await new Promise((r) => $$('.t-tiles button', q).forEach((x) => x.addEventListener('click', () => { if (!now) return; if (x.dataset.p !== want[at]) { clean = false; x.classList.remove('nope'); void x.offsetWidth; x.classList.add('nope'); return oops(); } x.disabled = true; slots[at].innerHTML = `<span lang="bn">${want[at]}</span>`; slots[at].classList.add('in'); blip([420 + at * 90], 0.08); if (++at === want.length) { now = null; r(); } else hint(); })));
    learn('w', w.k, clean); joy(true); Q('.t-slots').classList.add('all'); await tell([`${line('yes')[0]} ${b(w.bn)}!`, `${b(w.bn)}, ${w.en}!`]);
  },
  /* 3. give exactly this many, and say when it is enough */
  async function plate() {
    const [lo, hi] = { s: [1, 4], m: [3, 8], l: [7, 14] }[K], n = one('n', NUMS.slice(lo - 1, hi), null, (x) => x.n).n, ask = [`${b(ta(n))} মিষ্টি দাও তো!`, `Give me ${b(NUMS[n - 1].bn)} (${n}) sweets!`]; let have = 0, clean = true;
    put(`${title(ask)}<div class="t-count"><b class="t-dig" lang="bn">${NUMS[n - 1].d}</b><div class="tray-s t-plate" id="pl"></div></div><div class="t-give"><button type="button" class="t-bowl" id="bowl" aria-label="${T('একটা মিষ্টি দাও', 'Give one sweet')}"><img src="img/ball.webp" alt="" width="200" height="200"><img src="img/ball.webp" alt="" width="200" height="200"><img src="img/ball.webp" alt="" width="200" height="200"></button>${act(['হয়েছে!', 'That’s it!'], 'enough')}</div>`, 'plate');
    const pl = Q('#pl'), go = Q('#enough'), add = () => { if (have >= 20 || !now) return; have++; const x = document.createElement('button'); x.type = 'button'; x.className = 'ball'; x.setAttribute('aria-label', T('এটা তুলে নাও', 'Take this one back')); x.innerHTML = '<img src="img/ball.webp" alt="" width="200" height="200">'; x.addEventListener('click', () => { if (!now) return; x.remove(); have--; blip([300], 0.06); go.disabled = !have; }); pl.append(x); go.disabled = false; if (!reduced) x.animate([{ transform: 'translateY(70px) scale(.5)' }, { transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.3,1.5,.5,1)' }); blip([380 + have * 30], 0.06); me?.w.pokeSq(0.3); };
    go.disabled = true; now = { ask, right: Q('#bowl') }; Q('#bowl').addEventListener('click', add); pose(ask);
    await new Promise((done) => go.addEventListener('click', async () => {
      if (!now) return; const mine = now; now = null; const all = $$('.ball', pl); say(SAY.check); await wait(1100); for (const [i, x] of all.entries()) { x.classList.add('cnt'); blip([420 + i * 24], 0.06); if (!(await speak(NUMS[i].bn))) await wait(420); }
      if (have === n) { learn('n', n, clean); got.n = NUMS[n - 1]; joy(true); await tell([`${b(ta(n))}! ${SAY.exact[0]}`, `${b(NUMS[n - 1].bn)}! ${SAY.exact[1]}`]); return done(); }
      clean = false; oops(); await tell(have < n ? SAY.fewer : SAY.many); all.forEach((x) => x.classList.remove('cnt')); now = mine; now.right = have < n ? Q('#bowl') : $('.ball', pl); pose(ask);
    }));
  },
  /* 4. Golla may have got it wrong; a missing number; or a small sum */
  async function slip() {
    if (K === 's') { for (let r = 0; r < 2; r++) { const x = one('w', [...ANIMALS, ...FRUITS], w), lie = r === 0 || Math.random() < 0.5, y = lie ? shuffle((ANIMALS.includes(x) ? ANIMALS : FRUITS).filter((k) => k !== x))[0] : x, ask = [`এটা ${b(y.bn)}। ${SAY.right[0]}`, `This is ${b(y.bn)} (${y.en}). ${SAY.right[1]}`];
      await choose(ask, [{ ok: !lie, html: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M10 26l10 10 19-23"/></svg>', cls: 'tick', label: T('ঠিক', 'Right') }, { ok: lie, html: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M13 13l22 22M35 13L13 35"/></svg>', cls: 'cross', label: T('ভুল', 'Wrong') }], { html: `<img class="t-show" src="${x.img}" alt="" width="640" height="640">`, cls: 'slip', onFirst: (ok) => learn('w', x.k, ok) }); await tell(lie ? join(SAY.silly, [`এটা ${b(x.bn)}।`, `This is ${b(x.bn)}, ${x.en}.`]) : SAY.correct); } return; }
    if (K === 'm') { const x = one('n', NUMS.slice(1, 9), null, (k) => k.n), n = x.n, from = Math.max(1, Math.min(n - 2, 6)), row = NUMS.slice(from - 1, from + 4), opts = shuffle([x, ...shuffle(NUMS.slice(0, 10).filter((k) => !row.includes(k))).slice(0, age().choices - 1)]);
      await choose(SAY.missing, opts.map((k) => ({ ok: k === x, html: `<b class="dg" lang="bn">${k.d}</b>`, label: `${k.bn}, ${k.en}`, x: k })), { html: `<ol class="t-line">${row.map((k) => `<li lang="bn"${k === x ? ' class="gap" id="gap"' : ''}>${k === x ? '?' : k.d}</li>`).join('')}</ol>`, cls: 'line', wrong: isA, onFirst: (ok) => learn('n', n, ok) }); const g = Q('#gap'); g.textContent = x.d; g.className = 'back'; for (const k of row) if (!(await speak(k.bn))) await wait(260); return; }
    const x = one('n', NUMS.slice(5, 18), null, (k) => k.n), p = 2 + Math.floor(Math.random() * (x.n - 3)), z = x.n - p, ball = '<img src="img/ball.webp" alt="" width="200" height="200">', near = shuffle([x.n - 2, x.n - 1, x.n + 1, x.n + 2].filter((k) => k > 0 && k <= 20)).slice(0, age().choices - 1).map((k) => NUMS[k - 1]);
    await choose(SAY.sum, shuffle([x, ...near]).map((k) => ({ ok: k === x, html: `<b class="dg" lang="bn">${k.d}</b>`, label: `${k.bn}, ${k.en}`, x: k })), { html: `<div class="t-sum"><div class="tray-s">${ball.repeat(p)}</div><b>+</b><div class="tray-s">${ball.repeat(z)}</div></div>`, cls: 'sum', wrong: () => SAY.recount, onFirst: (ok) => learn('n', x.n, ok) }); await tell([`${b(ta(x.n))}! ${SAY.exact[0]}`, `${b(x.bn)}! ${NUMS[p - 1].d} + ${NUMS[z - 1].d} = ${x.d}`]);
  },
  /* 5. two lines of a rhyme with a drum, and then the child says them */
  async function drum() {
    const r = RHYMES[S.i % RHYMES.length], l = r.lines.slice(0, 2);
    put(`${title(SAY.drum)}<ul class="t-verse">${l.map((x) => `<li><span lang="bn">${x[0]}</span></li>`).join('')}</ul><button type="button" class="t-drum" id="dhol" aria-label="${T('ঢোল', 'Drum')}"><i class="hd a"></i><i class="bd"></i><i class="hd z"></i></button><div class="do">${act(['বলেছি!', 'I said it!'])}<button type="button" class="btn line" id="more">${T('আবার শুনি', 'Hear it again')}</button></div>`, 'drum');
    const d = Q('#dhol'); let hits = 0; d.addEventListener('pointerdown', (e) => { const left = e.offsetX < d.clientWidth / 2; blip(left ? [120, 80] : [230, 170], 0.09, 'sine'); d.classList.remove('hit-a', 'hit-z'); void d.offsetWidth; d.classList.add(left ? 'hit-a' : 'hit-z'); me?.w.pokeSq(0.8); if (++hits % 6 === 0) me?.w.feel('happy', 'up', 0.8); }); d.addEventListener('keydown', (e) => (e.key === 'Enter' || e.key === ' ') && blip([120, 80], 0.09, 'sine'));
    const li = $$('.t-verse li', q), my = ++live, go = Q('#go'); go.hidden = true; const read = async () => { for (const [i, x] of l.entries()) { if (my !== live) return; li.forEach((y, j) => y.classList.toggle('now', j === i)); if (!(await speak(x[0]))) await wait(2100); } li.forEach((y) => y.classList.remove('now')); };
    await tell(SAY.drum); await read(); if (my !== live) return; go.hidden = false; say(SAY.turnyou); me?.w.feel('wow', 'ears', 2); Q('#more').addEventListener('click', read); await press('go'); live++; joy(true); await tell(line('yes'));
  },
  /* 6. up and away from the screen */
  async function find() {
    const c = one('c', COLOURS.filter((x) => x.k !== 'purple')), ask = seek(c); put(`${title(ask)}<div class="t-paint" style="--c:${c.c}"><i class="drop"></i></div><p class="t-note">${T('তাড়া নেই। খুঁজে পেলে এখানে ফিরে এসো।', 'No hurry. Come back here when you have found it.')}</p><div class="do">${act(['পেয়েছি!', 'I found it!'])}</div>${pass}`, 'find-it');
    now = { ask, pic: { c: c.c }, right: null, slow: true }; tell(join(SAY.up, ask), { c: c.c }); const how = await Promise.race([press('go'), press('pass')]); now = null; if (how === 'go') { got.colour = c; learn('c', c.k, true); joy(true); await tell(join(SAY.found, SAY.show)); await wait(1200); }
  },
  /* 7. something to keep: a shondesh with the guest's letter */
  async function mould() {
    const o = { g: w.k, l: L.ch, c: 0, s: S.i % 4, t: null, d: day() };
    put(`${title(SAY.press)}<div class="t-dough" role="group" aria-label="${T('ছানার রং', 'Dough')}">${DOUGH.map((c, i) => `<button type="button" style="--c:${c}" data-i="${i}" aria-label="${T('ছানা', 'Dough')} ${i + 1}"></button>`).join('')}</div>`, 'press'); pose(SAY.press); now = { ask: SAY.press, right: Q('.t-dough button') };
    o.c = await new Promise((r) => $$('.t-dough button', q).forEach((x) => x.addEventListener('click', () => r(+x.dataset.i)))); blip([420, 520], 0.07);
    put(`${title(SAY.push)}<button type="button" class="t-mould" id="mould" style="--c:${DOUGH[o.c]}" aria-label="${T('ছাঁচ', 'The mould')}"><i class="ball2"></i><i class="wd"><b lang="bn">${L.ch}</b></i></button>`, 'press'); pose(SAY.push); now = { ask: SAY.push, right: Q('#mould') }; const m = Q('#mould'); await press('mould'); now = null; m.classList.add('down'); blip([170, 90], 0.12, 'sine'); me?.w.pokeSq(1.2); await wait(reduced ? 100 : 700);
    const bowls = TOP.map((t, i) => `<button type="button" class="t-tp ${t}" data-i="${i}" aria-label="${[T('পেস্তা', 'Pistachio'), T('গোলাপ', 'Rose'), T('জাফরান', 'Saffron')][i]}"><i></i><span>${[T('পেস্তা', 'Pistachio'), T('গোলাপ', 'Rose'), T('জাফরান', 'Saffron')][i]}</span></button>`).join('');
    put(`<div class="t-made" id="made">${shondesh(o)}</div><div class="t-tops">${bowls}</div>`, 'press'); joy(); say(SAY.smart); now = { ask: SAY.smart, right: Q('.t-tp') }; o.t = await new Promise((r) => $$('.t-tp', q).forEach((x) => x.addEventListener('click', () => r(+x.dataset.i)))); now = null; Q('#made').innerHTML = shondesh(o); $$('.t-tp', q).forEach((x) => (x.disabled = true)); blip([700, 880, 1040], 0.06);
    if (S.kept !== S.i) { keepIt(o); S.kept = S.i; keep(); } got.made = o; await wait(500); await tell(SAY.shelf);
  },
  /* 8. goodbye. This is the end of the day's story */
  async function bye() {
    seat.hidden = true; document.body.classList.remove('is-in'); swing('wide'); put('', 'at-door'); me?.w.feel('happy', 'wave', 2.4); await tell(SAY.bye); swing('shut'); blip([150, 110], 0.09, 'sine'); await wait(600);
  },
];

/* ---------- the end: what came of it, and nothing that pulls the child back in ---------- */
function end(again) {
  now = null; live++; S.done ??= day(); S.at = STEPS; keep(); bar(); swing('shut'); seat.hidden = true; document.body.classList.remove('is-in');
  const o = got.made || store.get('shop', []).findLast?.((x) => x.g === w.k), know = [got.letter && `<li><b lang="bn">${got.letter.ch}</b><span>${T('অক্ষর', 'letter')}</span></li>`, got.n && `<li><b lang="bn">${got.n.d}</b><span>${T('সংখ্যা', 'number')}</span></li>`, got.colour && `<li><i style="--c:${got.colour.c}"></i><span lang="bn">${got.colour.bn}</span></li>`].filter(Boolean).join('');
  put(`<h2 class="t-h" tabindex="-1">${T('আজ এটুকুই!', 'That is all for today!')}</h2>${o ? `<div class="t-made">${shondesh(o)}</div>` : ''}<p class="t-note">${T(`<b>${w.bn}</b> আজ তোমার অতিথি ছিল। তোমার সন্দেশ দোকানের তাকে আছে।`, `The ${w.en} was your guest today. Your shondesh is on the shelf in your shop.`)}</p>${know ? `<ul class="t-know">${know}</ul>` : ''}<div class="do"><a class="btn" href="index.html#dokan">${T('আমার দোকান দেখি', 'See my shop')}</a><button type="button" class="btn line" id="redo">${T(`${w.bn}কে আবার ডাকি`, `Call the ${w.en} back`)}</button></div>`, 'the-end');
  Q('#redo').addEventListener('click', () => { S.at = 0; Object.assign(got, { letter: null, n: null, colour: null, made: null }); bar(); run(true); });
  if (!again) { rain(20); setTimeout(() => drop('game', Q('.t-made') || q), 700); store.set('games', store.get('games', 0) + 1); } me?.w.feel(again ? 'happy' : 'yawn', again ? 'wave' : 'yawn', 2.4); if (!again) tell(SAY.enough); Q('.t-h').focus({ preventScroll: true });
}

/* ---------- running it ---------- */
async function run(redo) {
  const from = redo ? 0 : S.at; if (!from) await knock(); else { $('#t-start-box').hidden = true; blip([150, 110], 0.09, 'sine'); } await welcome(!!from);
  for (let i = from; i < STEPS; i++) { S.at = i; if (S.done == null) keep(); bar(); await SCENES[i](); now = null; await wait(260); }
  end(redo && S.done != null && S.done !== day());
}
bar(); $('#t-start').addEventListener('click', () => run()); door.addEventListener('click', () => { if (!$('#t-start-box').hidden) run(); });
if (S.done != null) { $('#t-start-box').hidden = true; end(true); } else setTimeout(() => { me?.w.feel('wow', 'ears', 1.6); if (S.at === 0) say(SAY.knock); }, 500);
poke('#hit-today', () => (now ? pose(now.ask, now.pic) : say(line('poke')))); $('#t-again').addEventListener('click', () => now && pose(now.ask, now.pic));
stuck({ again: () => now && !now.slow && pose(now.ask, now.pic), hint: () => now && wiggle(now.right), ms: 9000 }).start();
warm([...GUESTS[w.k].slice(0, 1), SAY.who[0], came(w)[0], SAY.inside[0], SAY.name[0], starts(w)[0]]);
