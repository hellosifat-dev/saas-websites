// One to ten: put sweets in the pot one by one and the teacher counts them out loud.
import { $, $$, store, speak, blip, reduced, T, wait } from './core.js?v=k2';
import { stage, me, start, say, poke } from './teacher.js?v=k2';
import { NUMS } from './data.js?v=k2';
import { drop as toJar, stuck, wiggle, age } from './kid.js?v=k2';
const MAX = age().max;
const potEl = $('#pot'), pot = stage.ok ? stage.pot(potEl) : null; start('#s-num');
const tray = $('#tray'), pick = $$('#pick button'); let n = 3, got = 0, busy = false;
const done = new Set(store.get('numbers', []));
const ask = () => say([`${NUMS[n - 1].bn}টা মিষ্টি দাও তো!`, `Give me <b lang="bn">${NUMS[n - 1].bn}</b> sweets!`]);
function card() { const x = NUMS[n - 1]; $('#dig').textContent = x.d; $('#nw').textContent = x.bn; $('#ne').textContent = `${x.say}, ${x.en}`; $('#got').innerHTML = T(`হাঁড়িতে আছে <b>${got ? NUMS[got - 1].d : '০'}</b>টা`, `In the pot: <b>${got}</b>`); }
function fill() { tray.innerHTML = ''; for (let i = 0; i < 10; i++) { const b = document.createElement('button'); b.type = 'button'; b.className = 'ball'; b.setAttribute('aria-label', T('একটা মিষ্টি', 'A sweet')); b.innerHTML = '<img src="img/ball.webp" alt="" width="200" height="200">'; b.addEventListener('click', () => drop(b)); tray.append(b); } }
function set(k, quiet) { n = k; got = 0; busy = false; pick.forEach((b) => b.setAttribute('aria-pressed', +b.dataset.n === n)); fill(); card(); if (!quiet) { speak(NUMS[n - 1].bn); setTimeout(ask, 900); } }
async function drop(b) {
  if (busy || b.classList.contains('in')) return; const r = b.getBoundingClientRect(), p = potEl.getBoundingClientRect(), dx = p.left + p.width / 2 - (r.left + r.width / 2), dy = p.top + p.height * 0.28 - (r.top + r.height / 2);
  b.classList.add('in'); b.disabled = true; got++; const now = got;
  if (!reduced) await b.animate([{ transform: 'none' }, { transform: `translate(${dx * 0.55}px, ${dy - 90}px) scale(.9)`, offset: 0.55 }, { transform: `translate(${dx}px, ${dy}px) scale(.55)`, opacity: 1, offset: 0.85 }, { transform: `translate(${dx}px, ${dy + 30}px) scale(.4)`, opacity: 0 }], { duration: 620, easing: 'cubic-bezier(.3,.1,.4,1)', fill: 'forwards' }).finished;
  else b.style.opacity = 0;
  if (pot) pot.wob = 0.7; blip([380 + now * 40], 0.07); card(); me?.w.pokeSq(0.4);
  if (now < n) { speak(NUMS[now - 1].bn); me?.w.feel('wow', 'up', 0.5); return; }
  if (now === n) { busy = true; await speak(NUMS[now - 1].bn); const fresh = !done.has(n); done.add(n); store.set('numbers', [...done]); toJar('number', potEl); void fresh; me?.w.feel('happy', 'up', 1.8); if (me && !reduced) me.w.spin = Math.PI * 2; blip([520, 660, 880, 1040], 0.08); await say([`${NUMS[n - 1].bn}টা! একদম ঠিক!`, `<b lang="bn">${NUMS[n - 1].bn}</b>! Exactly right!`]); await wait(1400); set(n >= MAX ? 1 : n + 1); }
}
pick.forEach((b) => b.addEventListener('click', () => set(+b.dataset.n)));
$('#again').addEventListener('click', () => set(n));
poke('#hit-num', ask);
addEventListener('pointerdown', () => ask(), { once: true });
addEventListener('ui', card);
set(3, true);

/* ---------- little ones count to five; help when stuck ---------- */
pick.forEach((b) => { if (+b.dataset.n > MAX) b.hidden = true; });
stuck({ again: () => !busy && ask(), hint: () => !busy && wiggle($('#tray .ball:not(.in)')) }).start();
