// The play room: six small games about the world, and the door to the feeding game. Each one is four to six rounds and then it ends by itself.
import { $, $$, reduced, blip, store, shuffle, T, wait, speak, warm, esc } from './core.js?v=k6';
import { me, start, say, line, poke, spec } from './teacher.js?v=k6';
import { PICS, NUMS } from './data.js?v=k6';
import { drop, stuck, wiggle, rain, ageKey, hint } from './kid.js?v=k6';
import { SAY, CALLS, calls, SWEETS, wantSweet, wantSweets, price, MIXES, mixed, makeIt, isThis, BIG, bigger } from './lines.js?v=k6';
import { note as learn, one } from './know.js?v=k6';
start('#s-games');
const hub = $('#hub'), play = $('#play'), q = $('#q'), dots = $('#dots'), title = $('#p-h'), digits = (v) => String(v).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]), bn = (s) => `<b lang="bn">${s}</b>`;
const img = (w) => `<img src="${w.img}" alt="" width="640" height="640">`, sw = (s, cls = '') => `<img class="${cls}" src="${s.img}" alt="" width="160" height="160">`, pick = (a) => a[Math.floor(Math.random() * a.length)], by = (o) => o[ageKey()];
let game = null, n = 0, all = 0, turn = 0, now = null, slip = false, met = new Map(), last;
/** Golla is pleased or puzzled; the words come from the round. */
const glad = (big) => { me?.w.feel('happy', 'up', 1.5); if (big && me && !reduced && spec.mood !== 'sleepy') me.w.spin = Math.PI * 2; blip([520, 660, 880], 0.08); };
const oops = () => { slip = true; me?.w.feel('think', 'chin', 1.3); me?.w.pokeSq(-0.6); blip([240, 190], 0.1, 'sine'); };
const button = (cls, html, label, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.innerHTML = html; b.setAttribute('aria-label', label); b.addEventListener('click', () => fn(b)); return b; };
const name = (w) => `${w.bn}${w.en ? `, ${w.en}` : ''}`;
const bar = () => { dots.innerHTML = Array.from({ length: all }, (_, i) => `<img src="${SWEETS[i % SWEETS.length].img}" alt="" width="160" height="160"${i < n ? ' class="got"' : ''}>`).join(''); dots.setAttribute('aria-label', T(`${digits(all)}টার মধ্যে ${digits(n)}টা হয়েছে`, `${n} of ${all} done`)); };
const head = (ask, extra = '') => `<h2 tabindex="-1">${T(...ask)}</h2>${extra}`;
const hear = () => button('hear-q', `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>${T('আবার শোনো', 'Hear it again')}`, T('আবার শোনো', 'Hear it again'), () => again());
const again = () => now && say(now.ask, null, now.pic);
/** A step is done: praise, then the next one, or the end. */
async function step(praise, ms = 1500) { const me0 = turn; n++; bar(); glad(true); const said = say(praise); await Promise.all([said, wait(ms)]); await wait(450); if (me0 !== turn) return; if (n >= all) end(); else round(); }
function round() { slip = false; now = GAMES[game].round(); const h = $('h2', q); if (n && h) h.focus({ preventScroll: true }); q.append(hear()); if (!reduced) q.animate([{ transform: 'translateX(50px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 360, easing: 'cubic-bezier(.2,.9,.3,1.1)' }); again(); }
/** Pictures to choose from: the shape most rounds have. */
function choose(opts, right, html, onYes, noLine) {
  const g = document.createElement('div'); g.className = 'opt3'; g.setAttribute('role', 'group'); g.setAttribute('aria-label', T('উত্তর', 'Answers')); g.style.setProperty('--n', opts.length);
  for (const w of opts) { const b = button('op3', html(w), name(w), () => { if (w === right) { $$('button', g).forEach((x) => (x.disabled = true)); b.classList.add('yes'); onYes(b); } else { b.classList.add('no'); b.disabled = true; oops(); say(noLine ? noLine(w) : line('no', { w: w.bn, e: w.en }), again); } }); if (w === right) b.dataset.ok = '1'; g.append(b); }
  q.append(g); return () => $('[data-ok]:not(:disabled)', g);
}
const some = (list, w, k) => shuffle([w, ...shuffle(list.filter((x) => x !== w)).slice(0, k - 1)]);

const GAMES = {
  /* who says miaow? */
  dake: { all: { s: 4, m: 5, l: 6 }, round() {
    const list = Object.keys(CALLS).map((k) => PICS[k]), w = one('w', list, last); last = w; const ask = calls(w); q.innerHTML = head(ask);
    const h = choose(some(list, w, by({ s: 2, m: 3, l: 4 })), w, img, () => { learn('w', w.k, !slip); met.set(w.k, w); step(w.line); }); return { ask, hint: h };
  } },

  /* find the two that belong together: open cards for the youngest, face down for the others, a picture and its name for the oldest */
  jora: { all: { s: 3, m: 4, l: 6 }, round() {
    const a = ageKey(), k = GAMES.jora.all[a], ws = shuffle(Object.values(PICS)).slice(0, k), ask = a === 'l' ? SAY.pairword : SAY.pair; q.innerHTML = head(ask, '<div class="cards" role="group"></div>'); const g = $('.cards', q); g.dataset.n = k * 2; if (a === 's') g.classList.add('open');
    let first = null, lock = false; const deck = shuffle(ws.flatMap((w) => [{ w, face: img(w) }, { w, face: a === 'l' ? `<span class="wd" lang="bn">${w.bn}</span>` : img(w) }]));
    const cards = deck.map((c, i) => { const b = button('card2', `<i class="bk"></i><i class="fc">${c.face}</i>`, a === 's' ? name(c.w) : T(`${digits(i + 1)} নম্বর তাস`, `Card ${i + 1}`), () => flip(b)); b.c = c; g.append(b); return b; });
    const shut = (b) => { b.classList.remove('up'); if (a !== 's') b.setAttribute('aria-label', T(`${digits(cards.indexOf(b) + 1)} নম্বর তাস`, `Card ${cards.indexOf(b) + 1}`)); };
    function flip(b) {
      if (lock || b === first || b.done) return; b.classList.add('up'); b.setAttribute('aria-label', name(b.c.w)); blip([460], 0.05); if (!first) { first = b; speak(b.c.w.bn); return; }
      const f = first; first = null; if (f.c.w === b.c.w) { f.done = b.done = true; f.disabled = b.disabled = true; f.classList.add('yes'); b.classList.add('yes'); met.set(b.c.w.k, b.c.w); if (a === 'l') learn('w', b.c.w.k, true); const id = turn; n++; bar(); const y = line('yes'), said = say([`${y[0]} ${bn(b.c.w.bn)}!`, `${y[1]} ${bn(b.c.w.bn)}, ${b.c.w.en}.`]); glad(n === all); if (n >= all) Promise.all([said, wait(1700)]).then(() => id === turn && end()); }
      else { lock = true; speak(b.c.w.bn); me?.w.feel('think', 'chin', 1); setTimeout(() => { shut(f); shut(b); lock = false; }, reduced ? 1500 : 1150); }
    }
    return { ask, hint: () => { const c = first || cards.find((x) => !x.done); return first ? cards.find((x) => x !== first && x.c.w === first.c.w) : c; } };
  } },

  /* what comes next in the row of sweets */
  epor: { all: { s: 4, m: 5, l: 6 }, round() {
    const a = shuffle(SWEETS), P = pick(by({ s: ['0101', '0101'], m: ['01010', '00100', '01101'], l: ['001001', '012012', '01120', '01020'] })), next = { '0101': 0, '01010': 1, '00100': 1, '01101': 1, '001001': 0, '012012': 0, '01120': 1, '01020': 1 }[P], w = a[next]; const ask = SAY.next;
    q.innerHTML = head(ask, `<div class="row-s">${[...P].map((i) => `<i>${sw(a[+i])}</i>`).join('')}<i class="gap">?</i></div>`); const kinds = [...new Set([...P].map((i) => a[+i]))], k = by({ s: 2, m: 3, l: 4 });
    const h = choose(shuffle([...kinds, ...a.filter((x) => !kinds.includes(x))].slice(0, Math.max(k, kinds.length))), w, (x) => sw(x, 'sweet'), () => { const g = $('.gap', q); g.innerHTML = sw(w); g.className = 'in'; met.set(w.k, w); step(isThis(w)); }); return { ask, hint: h };
  } },

  /* pour two syrups together and see what they make */
  rong: { all: { s: 3, m: 4, l: 5 }, round() {
    const a = ageKey(), m = pick(MIXES.filter((x) => x !== last && (a === 'l' || !x.pale))); last = m; const ask = makeIt(m), base = [...new Map(MIXES.flatMap((x) => [x.a, x.b]).map((c) => [c.k, c])).values()];
    q.innerHTML = head(ask, `<div class="mix"><div class="want" aria-hidden="true"><i style="--c:${m.c}"></i></div><div class="bowl" role="img" aria-label="${T('রঙের বাটি', 'The mixing bowl')}"><i class="syrup"></i></div></div><div class="pots" role="group" aria-label="${T('সিরা', 'Syrups')}"></div>`);
    const syr = $('.syrup', q), pots = $('.pots', q); let inB = [], lock = false;
    const show = (c, l) => { syr.style.setProperty('--c', c || 'transparent'); syr.style.setProperty('--l', l); };
    const pour = (c, b) => { if (lock || inB.includes(c)) return; inB.push(c); b?.classList.add('used'); blip([300, 380, 460], 0.06, 'sine'); if (inB.length === 1) { show(c.c, 0.42); speak(c.bn); return; }
      lock = true; const r = MIXES.find((x) => inB.includes(x.a) && inB.includes(x.b)); syr.style.setProperty('--c2', c.c); syr.classList.add('swirl'); syr.style.setProperty('--l', 0.8);
      setTimeout(() => { syr.classList.remove('swirl'); show(r.c, 0.8); if (r === m) { if (!r.pale) learn('c', r.k, !slip); met.set(r.k, { ...r, col: r.c }); step(mixed(r), 1900); } else { const id = turn; oops(); met.set(r.k, { ...r, col: r.c }); Promise.all([say(mixed(r)), wait(2000)]).then(() => wait(400)).then(() => { if (id !== turn || !pots.isConnected) return; empty(); again(); }); /* not in say()'s own callback: another line would cancel it and leave the bowl full */ } }, reduced ? 200 : 1000); };
    const empty = () => { inB = []; lock = false; show(null, 0); $$('.used', pots).forEach((x) => x.classList.remove('used')); if (a === 's') pour(m.a); };
    const list = a === 's' ? shuffle([m.b, pick(base.filter((c) => c !== m.a && c !== m.b))]) : base; list.forEach((c) => { const b = button('pot-c', `<i style="--c:${c.c}"></i><span lang="bn">${c.bn}</span>`, name(c), () => pour(c, b)); b.c = c; pots.append(b); }); show(null, 0); if (a === 's') setTimeout(() => pots.isConnected && pour(m.a), 500);
    return { ask, pic: { c: m.c }, hint: () => $$('.pot-c:not(.used)', pots).find((b) => b.c === m.a || b.c === m.b) };
  } },

  /* the sweet shop: which sweet, how many sweets, and paying in taka */
  dokan: { all: { s: 4, m: 5, l: 5 }, round() {
    const a = ageKey(), s = pick(SWEETS.filter((x) => x !== last)); last = s; const buyer = pick(Object.values(PICS).slice(0, 12)), face = `<div class="buyer"><img src="${buyer.img}" alt="${esc(T(buyer.bn, buyer.en))}" width="640" height="640"></div>`;
    if (a === 's') { const ask = wantSweet(s); q.innerHTML = head(ask, face); const h = choose(some(SWEETS, s, 2), s, (x) => sw(x, 'sweet'), () => { met.set(s.k, s); step(isThis(s)); }); return { ask, pic: s.img, hint: h }; }
    const box = document.createElement('div'); box.className = a === 'm' ? 'tray-b' : 'tray-b coins'; box.setAttribute('role', 'group'); const from = document.createElement('div'); from.className = 'from'; const give = button('btn', T('এই নাও!', 'Here you are!'), T('এই নাও!', 'Here you are!'), () => check()); let lock = false, ask, need, sum, h;
    const add = (html, v, label) => { if (box.children.length >= 10 || lock) return; const b = button('it', html, T(`${label[0]}, ফিরিয়ে নাও`, `${label[1]}, take it back`), () => { if (!lock) { b.remove(); blip([300], 0.05); } }); b.v = v; box.append(b); blip([420 + box.children.length * 30], 0.05); };
    if (a === 'm') { need = 2 + Math.floor(Math.random() * 4); ask = wantSweets(need, s); q.innerHTML = head(ask, face); some(SWEETS, s, 3).forEach((x) => { const b = button('pile', sw(x), name(x), () => { if (x !== s) { oops(); b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope'); say(line('no', { w: x.bn, e: x.en }), again); return; } add(sw(x), 1, [x.bn, x.en]); }); if (x === s) h = b; from.append(b); }); }
    else { need = pick([3, 4, 6, 7, 8, 9, 11, 12, 13, 15, 16, 18]); ask = price(need); q.innerHTML = head(ask, `<div class="tag">${sw(s)}<b lang="bn">${digits(need)} টাকা</b></div>`); [1, 2, 5, 10].forEach((v) => { const b = button(`coin c${v}`, `<b lang="bn">${digits(v)}</b><small lang="bn">টাকা</small>`, T(`${digits(v)} টাকা`, `${v} taka`), () => add(`<i class="coin c${v}"><b lang="bn">${digits(v)}</b></i>`, v, [`${digits(v)} টাকা`, `${v} taka`])); from.append(b); }); }
    q.append(from, box, give); box.setAttribute('aria-label', a === 'm' ? T('বাক্স', 'The box') : T('টাকার থালা', 'The money dish'));
    function check() { sum = [...box.children].reduce((t, b) => t + b.v, 0); if (lock || !sum) { if (!lock) again(); return; } if (sum === need) { lock = true; give.disabled = true; box.classList.add('yes'); if (NUMS[need - 1]) learn('n', need, !slip); met.set(s.k, s); step(SAY.exact); } else { oops(); box.classList.remove('nope'); void box.offsetWidth; box.classList.add('nope'); say(sum < need ? SAY.fewer : SAY.many, () => say(SAY.recount, null)); } }
    return { ask, hint: () => ([...box.children].reduce((t, b) => t + b.v, 0) === need ? give : h || from.children[need >= 10 ? 3 : need >= 5 ? 2 : 0]) };
  } },

  /* from the smallest to the biggest: the photos are all one size, so it takes knowing them */
  boro: { all: { s: 4, m: 4, l: 5 }, round() {
    const a = ageKey(), row = pick(BIG).map((k) => PICS[k]), k = by({ s: 2, m: 3, l: 4 }), set = shuffle(row).slice(0, k).sort((x, y) => row.indexOf(x) - row.indexOf(y));
    if (a === 's') { const w = set[1], ask = bigger(); q.innerHTML = head(ask); const h = choose(shuffle(set), w, img, () => { set.forEach((x) => met.set(x.k, x)); step([`${bn(w.bn)} বড়।`, `The ${bn(w.bn)} (${w.en}) is bigger.`]); }, (x) => [`${bn(x.bn)} ছোট।`, `The ${bn(x.bn)} (${x.en}) is smaller.`]); return { ask, hint: h }; }
    const ask = SAY.order; q.innerHTML = head(ask, `<ol class="steps" style="--n:${k}">${set.map((_, i) => `<li style="--i:${i}"></li>`).join('')}</ol><div class="opt3" role="group" style="--n:${k}"></div>`); const g = $('.opt3', q), li = $$('.steps li', q); let at = 0;
    shuffle(set).forEach((w) => { const b = button('op3', img(w), name(w), () => { if (w === set[at]) { li[at].innerHTML = `${img(w)}<span lang="bn">${w.bn}</span>`; li[at].classList.add('in'); b.disabled = true; b.classList.add('gone'); at++; met.set(w.k, w); if (at === k) { li.forEach((x) => x.classList.add('yes')); step(SAY.exact, 1700); } else { blip([420 + at * 90], 0.07); speak(w.bn); } } else { oops(); b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope'); say(SAY.smaller); } }); b.w = w; g.append(b); });
    return { ask, hint: () => $$('.op3:not(:disabled)', g).find((b) => b.w === set[at]) };
  } },
};

/** The end: what was met today, one sweet for the jar, and nothing that starts by itself. */
function end() {
  const id = turn; now = null; help.stop(); store.set('games', store.get('games', 0) + 1); const got = [...met.values()].slice(-6);
  q.innerHTML = `<div class="res"><h2 tabindex="-1">${T('খেলা শেষ! দারুণ!', 'All done! Well played!')}</h2>${got.length ? `<p>${T('আজ যাদের চিনলে। টোকা দিয়ে নাম শোনো।', 'What you met. Tap one to hear its name.')}</p><div class="met"></div>` : ''}<div class="do"><button type="button" class="btn" id="again">${T('আবার খেলি', 'Play again')}</button><a class="btn line" href="#">${T('অন্য খেলা', 'Another game')}</a></div></div>`;
  const g = $('.met', q); got.forEach((w) => g.append(button('mt', `${w.col ? `<i style="--c:${w.col}"></i>` : `<img src="${w.img}" alt="" width="160" height="160">`}<span lang="bn">${w.bn}</span>`, name(w), (b) => { speak(w.bn); if (!reduced) b.animate([{ transform: 'none' }, { transform: 'translateY(-9px)' }, { transform: 'none' }], 320); })));
  $('#again').addEventListener('click', () => open(game)); $('h2', q).focus({ preventScroll: true }); rain(18); setTimeout(() => id === turn && drop('game', $('.res', q)), 500); me?.w.feel('happy', 'wave', 2.4); say(SAY.gameover);
}

/* ---------- the room and the table ---------- */
const help = stuck({ again: () => now && again(), hint: () => now && wiggle(now.hint?.()) });
const seat = (el) => { if (!me) return; me.home = el; me.eye = null; me.slot = el; me.snap?.(); };
function open(k) { turn++; game = k; n = 0; last = null; met = new Map(); all = by(GAMES[k].all); hub.hidden = true; play.hidden = false; document.body.classList.add('playing'); play.dataset.g = k; const t = $(`#hub [data-g="${k}"] h3`); title.innerHTML = t.innerHTML; bar(); scrollTo(0, 0); seat($('#s-play')); me?.w.feel('happy', 'wave', 1.4); help.start(); round(); $('h2', q).focus({ preventScroll: true }); }
function home(back) { turn++; now = null; help.stop(); const was = game; game = null; play.hidden = true; hub.hidden = false; document.body.classList.remove('playing'); q.innerHTML = ''; seat($('#s-games')); if (back && was) { const a = $(`#hub [data-g="${was}"]`); a?.focus({ preventScroll: true }); a?.scrollIntoView({ block: 'center' }); say(SAY.which); } }
const route = (e) => { const k = location.hash.slice(1); if (GAMES[k]) open(k); else home(!!e); };
addEventListener('hashchange', route); route();
$$('#hub [data-say]').forEach((a) => { const hi = () => { if (a.said && performance.now() - a.said < 2500) return; a.said = performance.now(); speak(a.dataset.say); }; a.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && hi()); a.addEventListener('focus', () => a.matches(':focus-visible') && hi()); });
poke('#hit-games, #hit-play', () => (now ? again() : say(line('poke')))); let first = true; addEventListener('pointerdown', () => { if (first) { first = false; if (now) again(); } }, { once: true });
addEventListener('ui', () => { if (game && now) open(game); else if (game) end(); bar(); });
warm([SAY.which[0], ...$$('#hub [data-say]').map((a) => a.dataset.say)]); void hint;
