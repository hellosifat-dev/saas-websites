// The parents' room: a small sum at the door, then progress, settings and prices.
import { $, $$, store, T, ui, setUi, soundOn, setSound, voices, speak, blip, rate } from './core.js?v=k6';
import { me, start, say } from './teacher.js?v=k6';
import { LETTERS, ANIMALS, FRUITS, COLOURS, RHYMES, NUMS, PICS, gen } from './data.js?v=k6';
import { VOICES, chosen, choose, play, keep, isKept } from './voice.js?v=k6';
import { SAY, GUEST, ta } from './lines.js?v=k6';
import { today, list, count, day, forget } from './know.js?v=k6';
import { age, ageKey, total } from './kid.js?v=k6';
const gate = $('#gate'), room = $('#room'), bnd = (v) => String(v).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]), num = (s) => +String(s).trim().replace(/[০-৯]/g, (d) => '০১২৩৪৫৬৭৮৯'.indexOf(d));
start('#s-gate');

/* ---------- the door: easy for a grown-up, not yet for a four-year-old ---------- */
const a = 6 + Math.floor(Math.random() * 4), b = 4 + Math.floor(Math.random() * 6), qEl = $('#g-q'), ans = $('#g-ans'), err = $('#g-e');
const sum = () => { qEl.textContent = ui === 'bn' ? `${bnd(a)} + ${bnd(b)} = ?` : `${a} + ${b} = ?`; }; sum(); addEventListener('ui', sum);
const open = (now) => { gate.hidden = true; room.hidden = false; try { sessionStorage.setItem('mishti-gate', '1'); } catch { /* private window */ } if (me) { me.home = $('#s-par'); me.go(me.home, 0.6); me.w.feel('happy', 'wave', 1.6); } if (!now) $('#pa-h').focus(); fill(); };
$('#g-form').addEventListener('submit', (e) => { e.preventDefault(); if (num(ans.value) === a + b) { err.textContent = ''; blip([520, 660], 0.08); open(); } else { err.textContent = T('হয়নি। আবার চেষ্টা করুন।', 'Not quite. Try again.'); ans.select(); me?.w.feel('think', 'chin', 1.4); } });
let ok = false; try { ok = sessionStorage.getItem('mishti-gate') === '1'; } catch { /* private window */ }
if (ok) queueMicrotask(() => open(true)); else setTimeout(() => ans.focus({ preventScroll: true }), 300);

/* ---------- what has been learnt ---------- */
function fill() {
  const pics = ANIMALS.length + FRUITS.length + COLOURS.length, rows = [[T('অক্ষর লেখা হয়েছে', 'Letters written'), store.get('letters', []).length, LETTERS.length], [T('সংখ্যা গোনা হয়েছে', 'Numbers counted'), store.get('numbers', []).filter((n) => n <= age().max).length, age().max], [T('ছবির নাম শোনা হয়েছে', 'Picture names heard'), store.get('heard', []).length, pics], [T('ছড়া পড়া হয়েছে', 'Rhymes read'), store.get('rhymes', []).length, RHYMES.length], [T('ফল খাওয়ানো হয়েছে', 'Fruits fed'), store.get('fed', []).length, FRUITS.length]];
  const d = (v) => (ui === 'bn' ? bnd(v) : v);
  $('#bars').innerHTML = rows.map(([l, v, m]) => `<li><span>${l}</span><b>${d(Math.min(v, m))} / ${d(m)}</b><i style="--v:${Math.min(1, v / m)}"></i></li>`).join('') + `<li class="plain"><span>${T('খেলা শেষ করেছে', 'Games finished')}</span><b>${d(store.get('games', 0))}</b></li><li class="plain"><span>${T('বয়ামে মিষ্টি', 'Sweets in the jar')}</span><b>${d(total())}</b></li>`;
  glance(); segs(); voice(); price();
}

/* ---------- today at a glance, and one thing to do together away from the screen ---------- */
const nameOf = (id) => { const [t, k] = id.split(':'); return t === 'n' ? NUMS[k - 1] && { bn: NUMS[k - 1].d, w: NUMS[k - 1] } : t === 'l' ? { bn: k } : t === 'c' ? { bn: COLOURS.find((c) => c.k === k)?.bn, dot: COLOURS.find((c) => c.k === k)?.c } : PICS[k] && { bn: PICS[k].bn, img: PICS[k].img }; };
const chips = (ids) => `<ul class="chips">${ids.map(nameOf).filter((x) => x?.bn).slice(0, 12).map((x) => `<li lang="bn">${x.img ? `<img src="${x.img}" alt="" width="640" height="640">` : x.dot ? `<i style="--c:${x.dot}"></i>` : ''}${x.bn}</li>`).join('')}</ul>`;
function together(id) {
  const [t, k] = (id || '').split(':'), b = (s) => `<b lang="bn">${s}</b>`;
  if (t === 'w') { const w = PICS[k]; return FRUITS.includes(w) ? [`বাজারে বা রান্নাঘরে ${b(w.bn)} দেখলে জিজ্ঞেস করুন: “এটা কী?”`, `When you see ${b(w.bn)} (${w.en}) in the kitchen or at the shop, ask: ${b('এটা কী?')} (what is this?)`] : [`${b(gen(w.bn))} মতো করে হাঁটুন আর ডাকুন। সে কী, ওকে বলতে দিন।`, `Walk and sound like a ${w.en}, and let your child say what you are: ${b(w.bn)}.`]; }
  if (t === 'c') { const c = COLOURS.find((x) => x.k === k); return [`ঘরে ${b(c.bn)} রঙের তিনটা জিনিস একসাথে খুঁজুন।`, `Find three things at home that are ${b(c.bn)} (${c.en}).`]; }
  if (t === 'l') return [`${b(k)} দিয়ে শুরু হয়, এমন তিনটা জিনিসের নাম একসাথে ভাবুন।`, `Think of three things together that start with ${b(k)}.`];
  if (t === 'n') return [`একসাথে গুনে গুনে টেবিলে ${b(ta(+k))} চামচ রাখুন।`, `Count ${b(NUMS[k - 1].bn)} (${k}) spoons onto the table together.`];
  return ['ঘুমানোর আগে একসাথে “আয় আয় চাঁদ মামা” বলুন।', 'Say <b lang="bn">আয় আয় চাঁদ মামা</b> together before bed.'];
}
function glance() {
  const t = today(), d = (v) => (ui === 'bn' ? bnd(v) : v), old = list(1).filter(([, , g]) => g[3]).map(([a, k]) => a + ':' + k), shaky = t.shaky.length ? t.shaky : old, good = t.got.filter((x) => !t.shaky.includes(x)), g = { i: 0, done: null, at: 0, ...store.get('guest', {}) }, been = g.done === day(), next = PICS[GUEST[(g.i + (g.done != null ? 1 : 0)) % GUEST.length]], known = ['w', 'c', 'l', 'n'].reduce((s, k) => s + count(k, 3), 0);
  $('#nw').innerHTML = `<div><h3>${t.n ? T('আজ যা পেরেছে', 'Got right today') : T('আজ এখনো খেলা হয়নি', 'Not played yet today')}</h3>${good.length ? chips(good) : `<p>${t.n ? T('আজ এখনো নতুন কিছু পাকা হয়নি। কাল আবার হবে।', 'Nothing has settled yet today. Tomorrow is another go.') : T('শুরু করার সহজ জায়গা “আজকের অতিথি”: ছয় মিনিটের একটা গল্প।', 'Today’s guest is the easy place to start: a story of about six minutes.')}</p>`}${known ? `<p class="small">${T(`সব মিলে ${bnd(known)}টা জিনিস ভালো করে জানে।`, `${known} things are well known by now.`)}</p>` : ''}</div>
    <div><h3>${T('আরেকবার দেখা দরকার', 'Worth another look')}</h3>${shaky.length ? chips(shaky) + `<p class="small">${T('খেলাগুলো এগুলো নিজে থেকেই আবার সামনে আনবে।', 'The games bring these back by themselves.')}</p>` : `<p>${T('এখন কিছু আটকে নেই।', 'Nothing is stuck right now.')}</p>`}</div>
    <div class="tog"><h3>${T('একসাথে একটা কাজ', 'One thing to do together')}</h3><p>${T(...together(shaky[0] || good[0]))}</p></div>
    <p class="nw-g"><span>${been ? T(`আজকের অতিথি এসেছিল। এরপর আসবে ${next.bn}।`, `Today’s guest has been. Next comes the ${next.en}.`) : T(`আজকের অতিথি ${next.bn}। এখনো দরজায়।`, `Today’s guest is the ${next.en}, still at the door.`)}</span>${been ? `<button type="button" class="btn line" id="nw-next">${T('আজই ডাকুন', 'Invite them today')}</button>` : `<a class="btn line" href="today.html">${T('গল্পটা খুলুন', 'Open the story')}</a>`}</p>`;
  $('#nw-next')?.addEventListener('click', () => { store.set('guest', { ...g, i: g.i + 1, done: null, at: 0 }); glance(); });
}
let sure = false; $('#wipe-all').addEventListener('click', (e) => { if (!sure) { sure = true; e.target.textContent = T('আবার চাপলে সব মুছে যাবে', 'Press again to clear everything'); return; } for (const k of ['letters', 'numbers', 'heard', 'rhymes', 'fed', 'games', 'lesson', 'jar', 'know', 'today', 'guest', 'shop', 'taught']) localStorage.removeItem('mishti-' + k); forget(); sure = false; e.target.textContent = T('মুছে ফেলা হয়েছে', 'Cleared'); fill(); });

/* ---------- settings ---------- */
const rateSays = (v) => ($('#rate-o').textContent = `${ui === 'bn' ? bnd(Math.round(v * 100)) : Math.round(v * 100)}%`);
const seg = (id, v) => $$(`#${id} button`).forEach((x) => x.setAttribute('aria-pressed', x.dataset.v === String(v)));
function segs() { seg('s-brk', String(store.get('break', 0))); seg('s-age', ageKey()); ageNote(); seg('s-ui', ui); seg('s-snd', soundOn() ? 1 : 0); const r = $('#s-rate'); r.value = rate(); rateSays(rate()); }
$$('#s-ui button').forEach((x) => x.addEventListener('click', () => { setUi(x.dataset.v); fill(); }));
$$('#s-snd button').forEach((x) => x.addEventListener('click', () => { setSound(x.dataset.v === '1'); segs(); }));
$('#s-rate').addEventListener('input', (e) => { store.set('rate', +e.target.value); rateSays(+e.target.value); });
$('#s-rate').addEventListener('change', () => speak('আম, কলা, কাঁঠাল।'));
/* ---------- the recorded voices: listen to each, pick one, keep it for playing without internet ---------- */
const vs = $('#voices'); let job = '';
function pickVoice() {
  const on = chosen(); vs.hidden = false; $('#vo-row').hidden = true; $('#vo-help').textContent = '';
  vs.innerHTML = `<p class="lb">${T('গোল্লার কণ্ঠ', 'Golla’s voice')}</p>` + VOICES.map((v) => `<div class="v-one${v === on ? ' on' : ''}"><button type="button" role="radio" aria-checked="${v === on}" class="v-pick" data-id="${v.id}"><b>${T(v.bn, v.en)}</b><small>${T(...v.about)}</small></button><button type="button" class="v-hear" data-id="${v.id}" aria-label="${T(`${v.bn}: শুনুন`, `Hear ${v.en}`)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></button></div>`).join('') + `<button type="button" class="btn line" id="v-keep"${isKept(on) || job ? ' disabled' : ''}>${job || (isKept(on) ? T('ইন্টারনেট ছাড়াও এই কণ্ঠ চলবে', 'This voice works without internet') : T(`ইন্টারনেট ছাড়া শোনার জন্য রেখে দিন (${bnd(on.mb)} MB)`, `Keep it for playing offline (${on.mb} MB)`))}</button>`;
  $$('.v-pick', vs).forEach((x) => x.addEventListener('click', () => { choose(x.dataset.id); pickVoice(); $(`.v-pick[data-id="${x.dataset.id}"]`, vs).focus(); say(SAY.sample); }));
  $$('.v-hear', vs).forEach((x) => x.addEventListener('click', () => play(SAY.sample[0], rate() / 0.85, VOICES.find((v) => v.id === x.dataset.id))));
  $('#v-keep').addEventListener('click', async () => { const b = $('#v-keep'); b.disabled = true; const ok = await keep(on, (n, m) => { job = T(`${bnd(Math.round((n / m) * 100))}% রাখা হয়েছে`, `${Math.round((n / m) * 100)}% kept`); const x = $('#v-keep'); if (x) x.textContent = job; }); job = ''; pickVoice(); if (!ok) $('#v-keep').textContent = T('পুরোটা হয়নি। আবার চাপুন।', 'Not all of it arrived. Press again.'); });
  $('#whose').innerHTML = T(...on.credit);
}
function voice() { if (VOICES.length) return pickVoice(); const v = voices(); $('#vo').textContent = v.bn || T('এই ডিভাইসে বাংলা কণ্ঠ পাওয়া যায়নি।', 'No Bangla voice on this device.'); $('#try').hidden = !v.bn; $('#vo-help').textContent = v.bn ? '' : T('Android-এ: সেটিংস › ভাষা › টেক্সট-টু-স্পিচ › Google › বাংলা ডাউনলোড করুন। Windows-এ: সেটিংস › সময় ও ভাষা › স্পিচ › বাংলা যোগ করুন। কণ্ঠ না থাকলেও সব খেলা চলে, শুধু শোনা যাবে না।', 'On Android: Settings › Languages › Text-to-speech › Google › download Bangla. On Windows: Settings › Time & language › Speech › add Bangla. Every game still works without it, only silently.'); }
addEventListener('voices', () => !room.hidden && voice());
$('#try').addEventListener('click', () => { say(SAY.sample); });

/* ---------- prices ---------- */
let cur = ui === 'bn' ? 'bdt' : 'gbp';
function price() { seg('s-cur', cur); $$('.amt').forEach((p) => { const tk = +p.dataset.tk, gb = +p.dataset.gb; p.innerHTML = !tk ? `<b>${T('বিনামূল্যে', 'Free')}</b> <small>${T('সবসময়', 'for good')}</small>` : cur === 'bdt' ? `<b>৳${ui === 'bn' ? bnd(tk) : tk}</b> <small>${T('প্রতি মাসে', 'a month')}</small>` : `<b>£${ui === 'bn' ? bnd(gb) : gb}</b> <small>${T('প্রতি মাসে', 'a month')}</small>`; }); }
$$('#s-cur button').forEach((x) => x.addEventListener('click', () => { cur = x.dataset.v; price(); }));
$$('#packs .btn').forEach((x) => x.addEventListener('click', () => { $('#pick-note').textContent = x.dataset.k === 'handi' ? T('এটা এখন চালু আছে।', 'This is the one you have now.') : T('ধন্যবাদ! মিষ্টি কথা একটা কাল্পনিক অ্যাপ, তাই কোনো টাকা নেওয়া হবে না।', 'Thank you! Mishti Kotha is an invented app, so nothing is charged.'); blip([520, 660, 880], 0.08); }));
addEventListener('ui', () => { if (!room.hidden) fill(); });

/* ---------- the child's age changes how hard the games are ---------- */
const NOTE = { s: ['দুইটা করে উত্তর, এক থেকে পাঁচ পর্যন্ত গোনা, লেখায় অনেক ছাড়, কোনো নম্বর নেই। অনুরোধের সাথে ছবিও দেখায়।', 'Two answers to choose from, counting to five, very forgiving tracing, no scores. Requests also show a picture.'], m: ['তিনটা করে উত্তর, দশ পর্যন্ত গোনা, সাধারণ লেখা।', 'Three answers to choose from, counting to ten, normal tracing.'], l: ['চারটা করে উত্তর, বিশ পর্যন্ত গোনা, ছোট যোগ, পরিষ্কার করে লেখা।', 'Four answers to choose from, counting to twenty, small sums, neat tracing.'] };
function ageNote() { const n = $('#age-note'); if (n) n.textContent = T(...NOTE[ageKey()]); }
$$('#s-brk button').forEach((x) => x.addEventListener('click', () => { store.set('break', +x.dataset.v); sessionStorage.setItem('mishti-play', '0'); segs(); blip([520, 700], 0.07); }));
$$('#s-age button').forEach((x) => x.addEventListener('click', () => { store.set('age', x.dataset.v); document.documentElement.dataset.age = x.dataset.v; fill(); blip([520, 700], 0.07); }));
