// The rhyme book: one rhyme at a time, read aloud line by line while the line lights up.
import { $, $$, speak, hush, store, wait, reduced, warm } from './core.js?v=k5';
import { me, start, say, poke } from './teacher.js?v=k5';
import { drop } from './kid.js?v=k5';
import { RHYMES } from './data.js?v=k5';
import { SAY } from './lines.js?v=k5';
start('#s-rhy');
const list = $$('#list button'), verse = $('#verse'), read = $('#read'), slow = $('#slow'), pic = $('#rpic'); let cur = RHYMES[0], run = 0;
const done = new Set(store.get('rhymes', []));
function show(r) {
  cur = r; run++; hush(); list.forEach((b) => b.setAttribute('aria-pressed', b.dataset.k === r.k)); $('#rt').textContent = r.bn; $('#rb').innerHTML = `<span class="bn-t" lang="bn">${r.by[0]}</span><span class="en-t" lang="en">${r.by[1]}</span>`;
  verse.innerHTML = r.lines.map(([b, e]) => `<li><span lang="bn">${b}</span><small class="en-t" lang="en">${e}</small></li>`).join('');
  pic.className = 'pic' + (r.sky ? ' sky' : r.river ? ' river' : ''); pic.innerHTML = r.pic ? `<img src="img/pic/${r.pic}.webp" alt="" width="640" height="640">` : r.sky ? '<i class="moon"></i><i class="st"></i>' : '<i class="w1"></i><i class="w2"></i><i class="w3"></i>';
  warm(r.lines.map((l) => l[0]));
  if (!reduced) $('#book .page').animate([{ transform: 'rotateY(-12deg)', opacity: 0.4 }, { transform: 'none', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.2,.8,.3,1)' });
}
async function go(k) {
  const mine = ++run, lis = $$('li', verse); hush(); me?.w.feel('happy', 'rest', 1); read.disabled = slow.disabled = false;
  for (let i = 0; i < lis.length; i++) { if (mine !== run) return; lis.forEach((l, j) => { l.classList.toggle('now', j === i); l.classList.toggle('was', j < i); }); me?.w.talk(2.2); if (i % 2) me?.w.pokeSq(0.3); const heard = await speak(cur.lines[i][0], 'bn', { slow: k }); if (!heard) await wait(2400 / k); else await wait(260); }
  if (mine !== run) return; lis.forEach((l) => { l.classList.remove('now'); l.classList.add('was'); }); done.add(cur.k); store.set('rhymes', [...done]); drop('rhyme', $('.book .page')); me?.w.feel('happy', 'up', 1.6); say(SAY.again);
}
list.forEach((b) => b.addEventListener('click', () => { show(RHYMES.find((r) => r.k === b.dataset.k)); say([`${cur.bn}।`, `<b lang="bn">${cur.bn}</b>, ${cur.en}.`]); }));
read.addEventListener('click', () => go(1)); slow.addEventListener('click', () => go(0.7));
verse.addEventListener('click', (e) => { const l = e.target.closest('li'); if (!l) return; run++; const i = $$('li', verse).indexOf(l); $$('li', verse).forEach((x, j) => x.classList.toggle('now', j === i)); speak(cur.lines[i][0]); me?.w.talk(2); });
poke('#hit-rhy', () => go(1));
addEventListener('ui', () => say([`${cur.bn}।`, `<b lang="bn">${cur.bn}</b>, ${cur.en}.`]));
show(cur);
