// Every letter has a mould. Hear it, see its word, write it, and the mould fills.
import { $, $$, store, speak, blip, reduced, T } from './core.js?v=k2';
import { me, start, poke, say } from './teacher.js?v=k2';
import { LETTERS, readOut } from './data.js?v=k2';
import { Trace } from './trace.js?v=k2';
import { drop } from './kid.js?v=k2';
start('#s-let');
const full = new Set(store.get('letters', []).filter((c) => LETTERS.some((l) => l.ch === c))), all = $$('.mould'), ex = $('#ex'); let cur;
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
