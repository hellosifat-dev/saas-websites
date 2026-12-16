// Every letter has a mould. Hear it, see its word, write it, and the mould fills.
import { $, $$, store, speak, blip, reduced, T } from './core.js?v=k3';
import { me, start, poke, say } from './teacher.js?v=k3';
import { LETTERS, readOut, PICS } from './data.js?v=k3';
import { Trace } from './trace.js?v=k3';
import { drop, stuck, wiggle, age } from './kid.js?v=k3';
start('#s-let');
const full = new Set(store.get('letters', []).filter((c) => LETTERS.some((l) => l.ch === c))), all = $$('.moulds .mould'), ex = $('#ex'); let cur;
const tell = (t) => ($('#sl-say').textContent = Array.isArray(t) ? T(...t) : t);
const count = () => { $('#cnt').textContent = full.size; all.forEach((m) => m.classList.toggle('full', full.has(m.dataset.v))); };
const hear = () => { const p = speak(readOut(cur)); me?.w.talk(1.6); return p; };
const tr = new Trace($('#slate'), {
  pen: (e, on) => { if (me) { me.eye = on ? new DOMPoint(e.clientX, e.clientY) : null; me.w.idle = 0; } },
  say: (t, k) => { tell(t); me?.w.feel(k === 'no' ? 'sad' : k === 'think' ? 'think' : 'calm', k === 'think' ? 'chin' : 'rest', 1.8); },
  done: (c) => { const fresh = !full.has(c); full.add(c); store.set('letters', [...full]); count(); const m = all.find((x) => x.dataset.v === c); m.classList.remove('press'); void m.offsetWidth; m.classList.add('press'); if (fresh) drop('letter', m); tell(['ছাঁচ ভরে গেছে! পরেরটা বেছে নাও।', 'The mould is full! Pick the next one.']); me?.w.feel('happy', 'up', 1.8); if (me && !reduced) me.w.spin = Math.PI * 2; blip([520, 660, 780, 1040], 0.08); speak(`বাহ্! ${cur.ch}। ${cur.ex}।`); },
});
function card() { ex.innerHTML = `${cur.pic ? `<img src="${cur.pic}" alt="" width="640" height="640">` : `<i class="nopic" lang="bn" aria-hidden="true">${cur.ex}</i>`}<p><b lang="bn">${cur.ch}</b><span lang="bn">${cur.ex}</span><small><span class="en-t">${cur.say}, </span>${cur.en}</small></p><button type="button" class="hear" id="hear" aria-label="${T('আবার শোনো', 'Hear it again')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>`; $('#hear').addEventListener('click', hear); }
function open(c, move, quiet) { cur = LETTERS.find((l) => l.ch === c); all.forEach((m) => m.setAttribute('aria-pressed', m.dataset.v === c)); tr.set(c); tell(['দাগের ওপর দিয়ে লেখো। যেকোনো জায়গা থেকে শুরু করো।', 'Follow the dots. Start anywhere.']); card(); me?.w.pokeSq(0.6); if (!quiet) hear(); if (move && innerWidth < 860) $('.bench').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }); }
all.forEach((m) => m.addEventListener('click', () => open(m.dataset.v, true)));
$('#wipe').addEventListener('click', () => { tr.wipe(); tell(['পরিষ্কার। আবার শুরু করো।', 'Clean. Start again.']); });
poke('#hit-let', () => { hear(); say([`${cur.ch}-তে ${cur.ex}!`, `<b lang="bn">${cur.ch}</b>, as in <b lang="bn">${cur.ex}</b>.`]); });
addEventListener('ui', () => card());
count(); open((LETTERS.find((l) => !full.has(l.ch)) || LETTERS[0]).ch, false, true);

/* ---------- which letter does it start with? A picture, and two to four letters to choose from ---------- */
const fl = $('#first');
if (fl) {
  const has = (c) => LETTERS.some((l) => l.ch === c), ODD = ['ং', 'ঃ', 'ঁ', 'ৎ', 'ঙ', 'ঞ', 'ড়', 'ঢ়', 'য়'];
  const POOL = Object.values(PICS).filter((p) => has(p.bn[0])), OTHER = LETTERS.map((l) => l.ch).filter((c) => !ODD.includes(c));
  const opts = $('#fl-opts'), img = $('img', $('#fl-pic')), cap = $('#fl-w'), line = (t) => ($('#fl-say').innerHTML = T(...t)); let w, right = 0, busy = false, last, seen = false;
  const mix = (a) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);
  const ask = () => { line([`এটা <b lang="bn">${w.bn}</b>। কোন অক্ষর দিয়ে শুরু?`, `This is <b lang="bn">${w.bn}</b> (${w.en}). Which letter does it start with?`]); speak(`${w.bn}। ${w.bn} কোন অক্ষর দিয়ে শুরু?`); };
  const round = (quiet) => {
    busy = false; do { w = POOL[Math.floor(Math.random() * POOL.length)]; } while (POOL.length > 1 && w === last); last = w; const c = w.bn[0];
    const pick = mix([c, ...mix(OTHER.filter((x) => x !== c)).slice(0, age().choices - 1)]);
    img.src = w.img; cap.textContent = ''; cap.classList.remove('on'); opts.style.setProperty('--n', pick.length);
    opts.innerHTML = pick.map((x) => `<button type="button" class="mould full fl-o" data-v="${x}" aria-label="${x}"><span lang="bn">${x}</span></button>`).join('');
    $$('.fl-o', opts).forEach((b) => b.addEventListener('click', () => answer(b))); if (quiet) line([`এটা <b lang="bn">${w.bn}</b>। কোন অক্ষর দিয়ে শুরু?`, `This is <b lang="bn">${w.bn}</b> (${w.en}). Which letter does it start with?`]); else ask();
  };
  const answer = async (b) => {
    if (busy) return; const c = w.bn[0];
    if (b.dataset.v === c) { busy = true; right++; b.classList.add('yes'); cap.textContent = w.bn; cap.classList.add('on'); blip([520, 660, 880], 0.08); me?.w.feel('happy', 'up', 1.2); if (right % 5 === 0) drop('first', b); line([`হ্যাঁ! <b lang="bn">${c}</b>-তে <b lang="bn">${w.bn}</b>!`, `Yes! <b lang="bn">${w.bn}</b> starts with <b lang="bn">${c}</b>.`]); await speak(`হ্যাঁ! ${c}-তে ${w.bn}!`); setTimeout(() => round(), 1500); }
    else { b.classList.add('no'); b.disabled = true; blip([220, 160], 0.12, 'square'); line([`এটা <b lang="bn">${b.dataset.v}</b>। আবার দেখো।`, `That is <b lang="bn">${b.dataset.v}</b>. Look again.`]); speak(`এটা ${b.dataset.v}।`); }
  };
  new IntersectionObserver(([e]) => { const was = seen; seen = e.isIntersecting; if (seen && !was && !busy) ask(); }, { threshold: 0.5 }).observe(fl);
  addEventListener('ui', () => w && line([`এটা <b lang="bn">${w.bn}</b>। কোন অক্ষর দিয়ে শুরু?`, `This is <b lang="bn">${w.bn}</b> (${w.en}). Which letter does it start with?`]));
  stuck({ again: () => seen && !busy && ask(), hint: () => seen && !busy && wiggle($(`.fl-o[data-v="${w.bn[0]}"]`, opts)) }).start();
  round(true);
}
