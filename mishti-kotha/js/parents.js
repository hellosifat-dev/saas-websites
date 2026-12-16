// The parents' room: a small sum at the door, then progress, settings and prices.
import { $, $$, store, T, ui, setUi, soundOn, setSound, voices, speak, blip, rate } from './core.js?v=k3';
import { me, start, say } from './teacher.js?v=k3';
import { LETTERS, ANIMALS, FRUITS, COLOURS, RHYMES } from './data.js?v=k3';
import { ageKey, total } from './kid.js?v=k3';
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
  const pics = ANIMALS.length + FRUITS.length + COLOURS.length, rows = [[T('অক্ষর লেখা হয়েছে', 'Letters written'), store.get('letters', []).length, LETTERS.length], [T('সংখ্যা গোনা হয়েছে', 'Numbers counted'), store.get('numbers', []).length, 10], [T('ছবির নাম শোনা হয়েছে', 'Picture names heard'), store.get('heard', []).length, pics], [T('ছড়া পড়া হয়েছে', 'Rhymes read'), store.get('rhymes', []).length, RHYMES.length], [T('ফল খাওয়ানো হয়েছে', 'Fruits fed'), store.get('fed', []).length, FRUITS.length]];
  const d = (v) => (ui === 'bn' ? bnd(v) : v);
  $('#bars').innerHTML = rows.map(([l, v, m]) => `<li><span>${l}</span><b>${d(Math.min(v, m))} / ${d(m)}</b><i style="--v:${Math.min(1, v / m)}"></i></li>`).join('') + `<li class="plain"><span>${T('খেলা শেষ করেছে', 'Games finished')}</span><b>${d(store.get('games', 0))}</b></li><li class="plain"><span>${T('বয়ামে মিষ্টি', 'Sweets in the jar')}</span><b>${d(total())}</b></li>`;
  segs(); voice(); price();
}
let sure = false; $('#wipe-all').addEventListener('click', (e) => { if (!sure) { sure = true; e.target.textContent = T('আবার চাপলে সব মুছে যাবে', 'Press again to clear everything'); return; } for (const k of ['letters', 'numbers', 'heard', 'rhymes', 'fed', 'games', 'lesson', 'jar']) localStorage.removeItem('mishti-' + k); sure = false; e.target.textContent = T('মুছে ফেলা হয়েছে', 'Cleared'); fill(); });

/* ---------- settings ---------- */
const seg = (id, v) => $$(`#${id} button`).forEach((x) => x.setAttribute('aria-pressed', x.dataset.v === String(v)));
function segs() { seg('s-brk', String(store.get('break', 0))); seg('s-age', ageKey()); ageNote(); seg('s-ui', ui); seg('s-snd', soundOn() ? 1 : 0); const r = $('#s-rate'); r.value = rate(); $('#rate-o').textContent = `${Math.round(rate() * 100)}%`; }
$$('#s-ui button').forEach((x) => x.addEventListener('click', () => { setUi(x.dataset.v); fill(); }));
$$('#s-snd button').forEach((x) => x.addEventListener('click', () => { setSound(x.dataset.v === '1'); segs(); }));
$('#s-rate').addEventListener('input', (e) => { store.set('rate', +e.target.value); $('#rate-o').textContent = `${Math.round(+e.target.value * 100)}%`; });
$('#s-rate').addEventListener('change', () => speak('আম, কলা, কাঁঠাল।'));
function voice() { const v = voices(); $('#vo').textContent = v.bn || T('এই ডিভাইসে বাংলা কণ্ঠ পাওয়া যায়নি।', 'No Bangla voice on this device.'); $('#try').hidden = !v.bn; $('#vo-help').textContent = v.bn ? '' : T('Android-এ: সেটিংস › ভাষা › টেক্সট-টু-স্পিচ › Google › বাংলা ডাউনলোড করুন। Windows-এ: সেটিংস › সময় ও ভাষা › স্পিচ › বাংলা যোগ করুন। কণ্ঠ না থাকলেও সব খেলা চলে, শুধু শোনা যাবে না।', 'On Android: Settings › Languages › Text-to-speech › Google › download Bangla. On Windows: Settings › Time & language › Speech › add Bangla. Every game still works without it, only silently.'); }
addEventListener('voices', () => !room.hidden && voice());
$('#try').addEventListener('click', () => { speak('আমি গোল্লা। চলো বাংলায় খেলি!'); say(['আমি গোল্লা। চলো বাংলায় খেলি!', 'I am Golla. <b lang="bn">চলো বাংলায় খেলি!</b>']); });

/* ---------- prices ---------- */
let cur = ui === 'bn' ? 'bdt' : 'gbp';
function price() { seg('s-cur', cur); $$('.amt').forEach((p) => { const tk = +p.dataset.tk, gb = +p.dataset.gb; p.innerHTML = !tk ? `<b>${T('বিনামূল্যে', 'Free')}</b> <small>${T('সবসময়', 'for good')}</small>` : cur === 'bdt' ? `<b>৳${ui === 'bn' ? bnd(tk) : tk}</b> <small>${T('প্রতি মাসে', 'a month')}</small>` : `<b>£${ui === 'bn' ? bnd(gb) : gb}</b> <small>${T('প্রতি মাসে', 'a month')}</small>`; }); }
$$('#s-cur button').forEach((x) => x.addEventListener('click', () => { cur = x.dataset.v; price(); }));
$$('#packs .btn').forEach((x) => x.addEventListener('click', () => { $('#pick-note').textContent = x.dataset.k === 'handi' ? T('এটা এখন চালু আছে।', 'This is the one you have now.') : T('ধন্যবাদ! মিষ্টি কথা একটা কাল্পনিক অ্যাপ, তাই কোনো টাকা নেওয়া হবে না।', 'Thank you! Mishti Kotha is an invented app, so nothing is charged.'); blip([520, 660, 880], 0.08); }));
addEventListener('ui', () => { if (!room.hidden) fill(); });

/* ---------- the child's age changes how hard the games are ---------- */
const NOTE = { s: ['দুটো করে উত্তর, এক থেকে পাঁচ পর্যন্ত গোনা, লেখায় অনেক ছাড়, কোনো নম্বর নেই। অনুরোধের সাথে ছবিও দেখায়।', 'Two answers to choose from, counting to five, very forgiving tracing, no scores. Requests also show a picture.'], m: ['তিনটে করে উত্তর, দশ পর্যন্ত গোনা, সাধারণ লেখা।', 'Three answers to choose from, counting to ten, normal tracing.'], l: ['চারটে করে উত্তর, দশ পর্যন্ত গোনা, লেখা মিলতে হবে ভালো করে।', 'Four answers to choose from, counting to ten, tracing has to be neat.'] };
function ageNote() { const n = $('#age-note'); if (n) n.textContent = T(...NOTE[ageKey()]); }
$$('#s-brk button').forEach((x) => x.addEventListener('click', () => { store.set('break', +x.dataset.v); sessionStorage.setItem('mishti-play', '0'); segs(); blip([520, 700], 0.07); }));
$$('#s-age button').forEach((x) => x.addEventListener('click', () => { store.set('age', x.dataset.v); document.documentElement.dataset.age = x.dataset.v; segs(); blip([520, 700], 0.07); }));
