// It did it. It will not say so.
import { $, T } from './core.js?v=k4';
import { me, start, say } from './teacher.js?v=k4';
import { SAY } from './lines.js?v=k4';
start('#s-lost'); const A = SAY.lost; let n = 0; const box = $('#lost');
for (let i = 0; i < 16; i++) { const c = document.createElement('i'); c.className = 'crumb'; c.style.cssText = `left:${26 + ((i * 37) % 50)}%;bottom:${(innerWidth < 860 ? 176 : 108) + ((i * 53) % 26)}px;rotate:${i * 40}deg;scale:${0.6 + (i % 4) * 0.2}`; box.append(c); }
const ask = () => { n = Math.min(A.length - 1, n + 1); say(A[n]); const end = n === A.length - 1; $('#ask').textContent = end ? T('স্বীকার করেছে!', 'It confessed!') : T('আবার জিজ্ঞেস করো', 'Ask again'); $('#ask').disabled = end; $('#lo-line').textContent = end ? T('মামলা শেষ। বাকি পাতাগুলো ঠিক আছে।', 'Case closed. The other pages are fine.') : T('গুঁড়ো পড়ে আছে। কেউ কিছু বলছে না।', 'There are crumbs. Nobody is saying anything.'); me?.w.feel(end ? 'happy' : 'think', end ? 'up' : 'chin', 1.6); };
$('#ask').addEventListener('click', ask); $('#hit-lost').addEventListener('click', ask); if (me) { me.w.feel('chew', 'rest', 1.6); me.eye = new DOMPoint(0, innerHeight * 0.3); setTimeout(() => (me.eye = null), 2600); }
