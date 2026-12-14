// It did it. It will not say so.
import { $ } from './core.js';
import { me, start, say } from './teacher.js';
start('#s-lost'); const A = ['What page?', 'I have been here all morning.', 'It was like this when I came.', 'It was a very small page.', 'Mm. It needed syrup.', 'Fine. I ate it. It was delicious.']; let n = 0; const box = $('#lost');
for (let i = 0; i < 16; i++) { const c = document.createElement('i'); c.className = 'crumb'; c.style.cssText = `left:${26 + ((i * 37) % 50)}%;bottom:${(innerWidth < 860 ? 176 : 108) + ((i * 53) % 26)}px;rotate:${i * 40}deg;scale:${0.6 + (i % 4) * 0.25}`; c.setAttribute('aria-hidden', 'true'); box.append(c); }
const ask = () => { n = Math.min(A.length - 1, n + 1); say(A[n]); const end = n === A.length - 1; $('#ask').textContent = end ? 'It confessed' : 'Ask again'; $('#ask').disabled = end; $('#lo-line').textContent = end ? 'Case closed. The other pages are still whole.' : 'There are crumbs. Nobody is saying anything.'; if (!me) return; me.eye = null; me.w.feel(end ? 'happy' : n % 2 ? 'think' : 'wow', end ? 'tummy' : n % 2 ? 'chin' : 'ears', 2); };
$('#ask').addEventListener('click', ask); $('#hit-lost').addEventListener('click', ask); if (me) { me.w.feel('chew', 'rest', 1.6); me.eye = new DOMPoint(0, innerHeight * 0.3); setTimeout(() => (me.eye = null), 2600); }
