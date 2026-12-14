// Five boxes of words. The lid shuts, the box is filled again, the lid opens.
import { $, $$, reduced, speak, blip, esc, wait, pick } from './core.js';
import { me, start, say, poke } from './teacher.js';
import { WORDS, BOXES } from './data.js';
start('#s-words'); poke('#hit-words');
const li = $$('#grid li'), pk = $('#packet'), tabs = $$('#tabs button'), find = $('#find'), hide = $('#hide'); let box = 'food';
const fill = () => { const s = find.value.trim().toLowerCase(); let c = 0; li.forEach((l, i) => { const w = WORDS[i], on = s ? [w.en, w.say, w.bn].some((t) => t.toLowerCase().includes(s)) : w.box === box; l.hidden = !on; c += on; }); $('#none').hidden = !!c; pk.style.setProperty('--b', BOXES.find((b) => b[0] === box)[2]); };
tabs.forEach((t) => t.addEventListener('click', async () => { tabs.forEach((x) => x.setAttribute('aria-pressed', x === t)); box = t.dataset.v; find.value = ''; if (reduced) return fill(); pk.style.setProperty('--b', BOXES.find((b) => b[0] === box)[2]); pk.classList.remove('shut'); void pk.offsetWidth; pk.classList.add('shut'); blip([240, 180], 0.06); me?.w.feel('wow', 'ears', 0.8); await wait(120); fill(); }));
find.addEventListener('input', fill); if (me) { find.addEventListener('focus', () => (me.eye = find)); find.addEventListener('blur', () => (me.eye = null)); }
hide.addEventListener('click', () => { const h = pk.classList.toggle('hush'); $$('.sw.seen').forEach((s) => s.classList.remove('seen')); hide.setAttribute('aria-pressed', h); hide.textContent = h ? 'Show the English' : 'Hide the English'; say(h ? 'Say it out loud, then tap to check.' : 'That was too easy anyway.'); });
$$('.sw').forEach((b, i) => b.addEventListener('click', () => { const w = WORDS[i]; $$('.sw.on').forEach((s) => s.classList.remove('on')); b.classList.add('on', 'seen'); if (!reduced) b.animate([{ transform: 'none' }, { transform: 'translateY(-16px) rotate(-5deg)' }, { transform: 'none' }], { duration: 380, easing: 'ease-out' }); say(`<b lang="bn">${w.bn}</b> ${w.say}. ${esc(pick([`It means ${w.en}.`, `${w.en[0].toUpperCase() + w.en.slice(1)}. Say it with me.`]))}`); me?.w.feel('happy', 'rest', 1.2); speak(w.bn); }));
fill();
