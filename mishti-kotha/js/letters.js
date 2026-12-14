// Every letter has a mould. Write it and the mould fills.
import { $, $$, store, speak, blip, reduced } from './core.js';
import { me, start, poke } from './teacher.js';
import { LETTERS } from './data.js';
import { Trace } from './trace.js';
start('#s-let'); poke('#hit-let', () => {});
const full = new Set(store.get('letters', []).filter((c) => LETTERS.some((l) => l.ch === c))), all = $$('.mould'), tell = (t) => ($('#sl-say').textContent = t), ex = $('#ex'); let cur;
const count = () => { $('#cnt').textContent = full.size; all.forEach((m) => { const f = full.has(m.dataset.v); m.classList.toggle('full', f); if (f && !/pressed/.test(m.getAttribute('aria-label'))) m.setAttribute('aria-label', m.getAttribute('aria-label') + ', pressed'); }); };
const tr = new Trace($('#slate'), { pen: (e, on) => { if (me) { me.eye = on ? new DOMPoint(e.clientX, e.clientY) : null; me.w.idle = 0; } }, say: (t, k) => { tell(t); me?.w.feel(k === 'no' ? 'sad' : k === 'think' ? 'think' : 'calm', k === 'think' ? 'chin' : 'rest', 1.8); }, done: (c) => { full.add(c); store.set('letters', [...full]); count(); const m = all.find((x) => x.dataset.v === c); m.classList.remove('press'); void m.offsetWidth; m.classList.add('press'); tell('Pressed. Pick the next mould.'); me?.w.feel('happy', 'up', 1.8); if (me && !reduced) me.w.spin = Math.PI * 2; blip([520, 660, 780, 1040], 0.08); speak(cur.ex); } });
function open(c, move) { cur = LETTERS.find((l) => l.ch === c); all.forEach((m) => m.setAttribute('aria-pressed', m.dataset.v === c)); tr.set(c); tell('Start anywhere. Lift the pen when you are done.'); ex.innerHTML = `<span lang="bn">${cur.ch}</span> ${cur.snd}<br>as in <span lang="bn">${cur.ex}</span> ${cur.say}, ${cur.en}`; me?.w.pokeSq(0.6); if (move && innerWidth < 860) $('.bench').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }); }
all.forEach((m) => m.addEventListener('click', () => open(m.dataset.v, true))); $('#wipe').addEventListener('click', () => { tr.wipe(); tell('Clean. Start anywhere.'); }); count(); open((LETTERS.find((l) => !full.has(l.ch)) || LETTERS[0]).ch);
