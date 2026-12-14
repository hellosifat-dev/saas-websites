// Take a number: the form is checked here, then the machine prints a ticket. Nothing is sent.
import { $, form, esc, ding, blip, wait, reduced } from './core.js';
import { LOADERS, tag } from './loaders.js';
const serve = $('#serve'), or = $('.or'), lo = $('#long'), NO = 41 + 1 + Math.floor(Math.random() * 6); let n = 38;
const flip = (v) => { serve.classList.remove('flip'); void serve.offsetWidth; serve.classList.add('flip'); setTimeout(() => (serve.textContent = String(v).padStart(3, '0')), reduced ? 0 : 240); };
const run = async () => { serve.textContent = '038'; while (n < 41) { await wait(700); flip(++n); } }; if (!reduced) run();
lo.addEventListener('input', () => ($('#lo').textContent = `${lo.value} s`));
form($('#slip'), async (d) => {
  const s = +d.long, l = LOADERS.find((x) => x.id === (s < 3 ? 'pancake' : s < 11 ? 'kettle' : s < 31 ? 'stairs' : 'hourglass'));
  $('#printed').innerHTML = `<h3>Thank you, ${esc(d.name.trim())}. Your number is</h3><b>${String(NO).padStart(3, '0')}</b><p>${NO - 41 === 1 ? 'You are next.' : `${NO - 41 - 1} before you.`} We would answer at ${esc(d.email.trim())} within two working days, if this were a real studio.</p><p>For a wait of ${s} seconds we would start from ${l.name}.</p>${tag(l)}`;
  or.classList.add('gone'); scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }); for (let i = 0; i < 8; i++) { blip([120 + (i % 2) * 40], 0.03, 'square', 0.04); await wait(reduced ? 0 : 150); } ding(); $('#printed').focus({ preventScroll: true });
});
