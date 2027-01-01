/* The inside of the cover: the shop's name, money, digits, and starting again. */
(function () {
  'use strict';
  const K = window.BOOK, { $ } = K, f = $('#shop');
  ['name', 'owner', 'cur', 'opening'].forEach((k) => { f.elements[k].value = K.shop(k); }); f.elements.bangla.checked = !!K.shop('bangla');
  f.addEventListener('submit', (e) => {
    e.preventDefault(); const n = f.elements.name, w = $('#why'); if (!n.value.trim()) { w.textContent = 'The book needs a name on its cover.'; n.classList.add('bad'); n.focus(); return; } w.textContent = ''; n.classList.remove('bad');
    K.data.shop = { name: n.value.trim(), owner: f.elements.owner.value.trim(), cur: f.elements.cur.value, opening: Math.max(0, Math.round(+f.elements.opening.value) || 0), bangla: f.elements.bangla.checked }; K.save(); K.label(); show(); K.say('The cover is changed.');
  });
  const show = () => { $('#sample').textContent = `${K.nice(K.today)}, ${K.money(125480)}`; };
  const a = $('#again'), d = $('#sure'); a.addEventListener('click', () => d.showModal()); $('#no').addEventListener('click', () => d.close());
  $('#yes').addEventListener('click', () => { K.reset(); d.close(); location.reload(); }); show();
})();
