// Every sentence that is said out loud and is built from a word, a number or a letter, in one place.
// all() lists the whole lot, so that a recording can be made of each and none is missed.
import { ANIMALS, FRUITS, COLOURS, NUMS, LETTERS, PICS, RHYMES, CAST, LINES, withWord, INSIDE } from './data.js?v=k6';
import { sentences } from './voice.js?v=k6';
const b = (s) => `<b lang="bn">${s}</b>`;

export const give = (w, i = 0) => [`${i ? 'এবার' : 'আমাকে'} ${b(w.bn)} দাও!`, `${i ? 'Now I want' : 'Give me'} ${b(w.bn)}!`];
export const where = (w) => (w.c ? [`${b(w.bn)} রং কোনটা?`, `Which one is ${b(w.bn)}?`] : [`${b(w.bn)} কোথায়?`, `Where is the ${b(w.bn)}?`]);
export const starts = (w) => [`${b(w.bn)} কোন অক্ষর দিয়ে শুরু?`, `Which letter does ${b(w.bn)} (${w.en}) start with?`];
export const forLetter = (c, w) => `${c}-তে ${w}`;
export const ta = (n) => (n === 2 ? 'দুইটা' : `${NUMS[n - 1].bn}টা`);
export const giveN = (n) => [`${ta(n)} মিষ্টি দাও তো!`, `Give me ${b(NUMS[n - 1].bn)} (${n}) sweets!`];

// Today's guest: [what it says at the door, English, which others would also fit and so are never offered beside it]
export const GUESTS = {
  cat: ['আমি ডাকি মিয়াও মিয়াও!', 'I say miaow miaow!'], duck: ['আমি ডাকি প্যাঁক প্যাঁক!', 'I say quack quack!'], tiger: ['আমি বলি হালুম!', 'I say halum!'], cow: ['আমি ডাকি হাম্বা!', 'I say moo!'],
  frog: ['আমি ডাকি ঘ্যাঙর ঘ্যাঙ!', 'I say croak croak!'], elephant: ['আমার আছে লম্বা শুঁড়!', 'I have a long trunk!'], hen: ['আমি ডাকি কক কক!', 'I say cluck cluck!'], butterfly: ['আমি ফুলে ফুলে উড়ি!', 'I fly from flower to flower!', ['parrot']],
  goat: ['আমি ডাকি ভ্যা ভ্যা!', 'I say baa!'], parrot: ['আমি সবুজ পাখি!', 'I am a green bird!'], dog: ['আমি ডাকি ঘেউ ঘেউ!', 'I say woof woof!'], fish: ['আমি পানিতে সাঁতার কাটি!', 'I swim in the water!', ['duck', 'frog']],
};
export const GUEST = Object.keys(GUESTS);
export const came = (w) => [`${b(w.bn)} এসেছে!`, `It is the ${w.en}! ${b(w.bn)}!`];
export const seek = (c) => [`ঘরে ${b(c.bn)} রঙের কিছু খুঁজে বের করো।`, `Find something ${b(c.bn)} (${c.en}) in the room.`];

// What stays the same every time. [Bangla, English]
// ---------- the play room ----------
/** Animals whose call everyone agrees on. */
export const CALLS = { cat: 'মিয়াও মিয়াও', dog: 'ঘেউ ঘেউ', cow: 'হাম্বা', goat: 'ভ্যা ভ্যা', duck: 'প্যাঁক প্যাঁক', hen: 'কক কক', tiger: 'হালুম', frog: 'ঘ্যাঙর ঘ্যাঙ' };
export const calls = (w) => [`কে ${w.k === 'tiger' ? 'বলে' : 'ডাকে'} ${b(CALLS[w.k])}?`, `Who says ${b(CALLS[w.k])}?`];
export const SWEETS = [['laddu', 'লাড্ডু', 'laddu', 'img/s-laddu.webp'], ['golla', 'রসগোল্লা', 'rosogolla', 'img/ball.webp'], ['kalojam', 'কালোজাম', 'kalojam', 'img/s-kalojam.webp'], ['shondesh', 'সন্দেশ', 'shondesh', 'img/s-shondesh.webp'], ['chomchom', 'চমচম', 'chomchom', 'img/s-chomchom.webp']].map(([k, bn, en, img]) => ({ k, bn, en, img }));
export const isThis = (w) => [`এটা ${b(w.bn)}।`, `It is a ${b(w.bn)}.`];
export const wantSweet = (s) => [`আমাকে ${b(s.bn)} দাও!`, `Give me a ${b(s.bn)}!`];
export const wantSweets = (n, s) => [`${b(ta(n))} ${s.bn} দাও!`, `Give me ${b(ta(n))} (${n}) ${s.bn}!`];
export const price = (n) => [`দাম ${b(NUMS[n - 1].bn)} টাকা। টাকা গুনে দাও!`, `It costs ${b(NUMS[n - 1].bn)} (${n}) taka. Count out the money!`];
const C = (k) => COLOURS.find((c) => c.k === k), MX = (x, y, k, o) => { const r = o || C(k); return { k: r.k, bn: r.bn, en: r.en, c: r.c, a: C(x), b: C(y), pale: !!o }; };
/** Two syrups and what they make. */
export const MIXES = [MX('red', 'yellow', 'orange'), MX('yellow', 'blue', 'green'), MX('red', 'blue', 'purple'), MX('red', 'white', 'pink'), MX('yellow', 'white', '', { k: 'paleyellow', bn: 'হালকা হলুদ', en: 'pale yellow', c: '#ffe88f' }), MX('blue', 'white', '', { k: 'sky', bn: 'আকাশি', en: 'sky blue', c: '#8cc0f5' })];
export const makeIt = (m) => [`${b(m.bn)} রং বানাও!`, `Make ${b(m.bn)} (${m.en})!`];
export const mixed = (m) => [`${b(m.a.bn)} আর ${b(m.b.bn)} মিলে ${b(m.bn)}!`, `${b(m.a.bn)} and ${b(m.b.bn)} make ${b(m.bn)}, ${m.en}!`];
/** Rows that nobody argues about, smallest first. */
export const BIG = [['butterfly', 'cat', 'goat', 'cow', 'elephant'], ['lychee', 'apple', 'pineapple', 'jackfruit']];
export const bigger = () => ['কোনটা বড়?', 'Which one is bigger?'];

export const SAY = {
  three: ['তিনটা ফল! পেট ভরে আসছে।', 'Three fruits! I am getting full.'], knock: ['ঠক ঠক ঠক! দরজায় কে?', 'Knock knock knock! Who is at the door?'], who: ['বলো তো, আমি কে?', 'Who am I?'],
  night: ['শুভ রাত্রি!', 'Good night! <b lang="bn">শুভ রাত্রি</b>'], mould: ['বাহ্! অক্ষরটা লেখা হয়ে গেছে!', 'The mould is full! Pick the next one.'], wrote: ['হয়ে গেছে! খুব সুন্দর।', 'Done! Beautiful.'], stray: ['দাগের বাইরে চলে গেছে। মুছে আবার লেখো।', 'That wandered off. Wipe it and try again.'], nearly: ['প্রায় হয়েছে! গোলাপি জায়গাটা বাকি।', 'Nearly. The pink part is missing.'],
  exact: ['একদম ঠিক!', 'Exactly right!'], more: ['কোন থালায় <b>বেশি</b> মিষ্টি?', 'Which plate has <b>more</b> sweets?'], less: ['কোন থালায় <b>কম</b> মিষ্টি?', 'Which plate has <b>fewer</b> sweets?'], recount: ['আবার গুনে দেখো।', 'Count them again.'], yes: ['হ্যাঁ!', 'Yes!'], look: ['আবার দেখো।', 'Look again.'],
  tap: ['একটা ছবিতে টোকা দাও।', 'Tap a picture.'], back: ['আবার ছবি দেখো।', 'Back to the pictures.'], again: ['আবার শুনবে? নাকি অন্যটা?', 'Again? Or another one?'], howmany: ['কয়টা মিষ্টি?', 'How many sweets?'], well: ['খুব ভালো খেলেছ!', 'You played so well!'], over: ['শেষ! আবার খেলবে?', 'Finished! Play again?'],
  me: ['এটা আমি?', 'Is that me?'], like: ['বাহ্, পছন্দ হয়েছে!', 'I like it!'], turn: ['আমাকে ঘোরাও, দেখি!', 'Turn me round, I want to see!'], smart: ['কী সুন্দর!', 'Very smart!'], thatsme: ['এটাই আমি।', 'That is me!'], meet: ['তোমার সাথে দেখা হয়ে ভালো লাগল।', 'Pleased to meet you.'], sample: ['আমি গোল্লা। চলো বাংলায় খেলি!', 'I am Golla. <b lang="bn">চলো বাংলায় খেলি!</b>'],
  // today's guest
  inside: ['ভেতরে এসো!', 'Come in!'], name: ['আমি অতিথির নাম লিখেছি। ঠিক হয়েছে?', 'I wrote our guest’s name. Is it right?'], oh: ['ওহ্, তাই তো!', 'Oh, so it is!'], taught: ['তুমি আমাকে শিখিয়ে দিলে!', 'You taught me something!'], recall: ['মনে আছে? গতবার এটা তুমি আমাকে শিখিয়েছিলে!', 'Remember? You taught me this one last time!'],
  write: ['চলো, অক্ষরটা লিখি।', 'Let’s write the letter.'], build: ['চলো, অতিথির নাম বানাই।', 'Let’s build our guest’s name.'], hungry: ['অতিথির খিদে পেয়েছে।', 'Our guest is hungry.'], plate: ['গুনে গুনে থালায় মিষ্টি দাও।', 'Count the sweets onto the plate.'], fewer: ['আরও লাগবে।', 'It needs more.'], many: ['বেশি হয়ে গেছে।', 'That is too many.'], check: ['চলো, গুনে দেখি।', 'Let’s count and see.'],
  right: ['ঠিক বলেছি?', 'Am I right?'], silly: ['হি হি! ভুল বলেছি।', 'Hee hee! I got it wrong.'], correct: ['হ্যাঁ! ঠিক বলেছি।', 'Yes! I was right.'], missing: ['একটা সংখ্যা হারিয়ে গেছে। কোনটা?', 'A number is missing. Which one?'], sum: ['সব মিলে কয়টা?', 'How many altogether?'],
  drum: ['ঢোল বাজাও, আমি ছড়া বলি!', 'You play the drum, I say the rhyme!'], turnyou: ['এবার তুমি জোরে জোরে বলো!', 'Now you say it, nice and loud!'], up: ['এবার একটু উঠে দাঁড়াও!', 'Now stand up!'], show: ['বড় কাউকে দেখাও।', 'Show it to a grown-up.'], found: ['কী দারুণ খুঁজেছ!', 'What a good find!'],
  press: ['চলো, একটা সন্দেশ বানাই!', 'Let’s make a shondesh!'], push: ['ছাঁচে চাপ দাও।', 'Press the mould.'], shelf: ['তোমার সন্দেশ দোকানে রেখে দিলাম।', 'I put your shondesh in your shop.'], bye: ['অতিথি বাড়ি যাচ্ছে। টা টা!', 'Our guest is going home. Bye-bye!'], enough: ['আজ এটুকুই। খুব মজা হলো!', 'That is all for today. What fun!'],
  // the play room
  which: ['কোন খেলাটা খেলবে?', 'Which game shall we play?'], pair: ['একই রকম দুইটা ছবি খুঁজে বের করো।', 'Find two pictures that are the same.'], pairword: ['ছবির সাথে তার নাম মেলাও।', 'Match each picture with its name.'], next: ['এরপর কোন মিষ্টি?', 'Which sweet comes next?'], order: ['ছোট থেকে বড় সাজাও। সবচেয়ে ছোট কোনটা?', 'Put them in order, smallest first.'], smaller: ['এর চেয়েও ছোট আছে।', 'There is one smaller than that.'], gameover: ['খেলা শেষ! দারুণ খেলেছ!', 'All done! You played so well!'],
  // the page that was eaten
  lost: [['কোন পাতা?', 'What page?'], ['আমি তো সকাল থেকে এখানেই বসে আছি।', 'I have been here all morning.'], ['আমি আসার আগে থেকেই এমন ছিল।', 'It was like this when I came.'], ['খুব ছোট্ট একটা পাতা ছিল।', 'It was a very small page.'], ['হুঁ। একটু রস দরকার ছিল।', 'Mm. It needed syrup.'], ['আচ্ছা, আমিই খেয়েছি। খুব মজা ছিল!', 'Fine. I ate it. It was delicious!']],
};

/** [[what kind of line, the sentence as written]], each once, for the recording script and for the check that nothing is silent. */
export function all() {
  const out = new Map(), add = (kind, ...t) => t.flat().forEach((x) => { const raw = String(x).replace(/<[^>]+>/g, ''); for (const m of raw.match(/[^।!?]+[।!?]*/g) || []) { const [k] = sentences(m); if (k && !out.has(k)) out.set(k, [kind, m.trim()]); } });
  for (const w of [...ANIMALS, ...FRUITS]) add('word', w.bn, w.line[0], `এটা ${w.bn}।`, starts(w)[0], forLetter(w.bn[0], w.bn) + '!');
  for (const w of ANIMALS) add('ask', where(w)[0], came(w)[0], GUESTS[w.k][0]); for (const w of FRUITS) add('ask', give(w)[0], give(w, 1)[0], where(w)[0]);
  for (const w of COLOURS) add('colour', w.bn, `এটা ${w.bn}।`, where(w)[0], seek(w)[0]); add('word', 'পশুপাখি', 'ফল', 'রং', 'অক্ষর', 'সংখ্যা', 'ছবি', 'ছড়া', 'খেলা', 'বানাও', 'আম, কলা, কাঁঠাল');
  for (const x of NUMS) add('number', x.bn, `এটা ${x.bn}।`, `${ta(x.n)}!`, giveN(x.n)[0], `এখানে ${ta(x.n)}।`, `ওখানে ${ta(x.n)}।`);
  for (const l of LETTERS) { add('letter', l.nm, withWord(l), `এটা ${l.nm}।`, l.ex); if (!INSIDE.includes(l.ch) && l.pic) add('letter', `${l.ch}-তে কী?`); }
  for (const r of RHYMES) add('rhyme', r.bn, r.lines.map((x) => x[0])); for (const c of CAST) add('teacher', c.bn, `আমি ${c.bn}।`);
  for (const m of Object.values(LINES)) for (const v of Object.values(m)) for (const t of Array.isArray(v[0]) ? v : [v]) if (!t[0].includes('{w}')) add('teacher', t[0].replace(/আমি \{n\}[।!?]/g, '')); else add('teacher', t[0].replace(/[^।!?.]*\{w\}[।!?]/g, ''));
  for (const k of Object.keys(CALLS)) add('game', calls({ k })[0]); for (const x of SWEETS) { add('game', x.bn, isThis(x)[0], wantSweet(x)[0]); for (let n = 2; n < 6; n++) add('game', wantSweets(n, x)[0]); } for (const n of [3, 4, 6, 7, 8, 9, 11, 12, 13, 15, 16, 18]) add('game', price(n)[0]);
  for (const m of MIXES) add('game', m.bn, makeIt(m)[0], mixed(m)[0]); for (const k of BIG.flat()) { const w = [...ANIMALS, ...FRUITS].find((x) => x.k === k); add('game', `${w.bn} বড়।`, `${w.bn} ছোট।`); } add('game', bigger()[0], 'খাওয়ানোর খেলা', 'কে ডাকে?', 'জোড়া মেলাও', 'এরপর কী?', 'রং মেশাও', 'মিষ্টির দোকান', 'ছোট থেকে বড়');
  for (const v of Object.values(SAY)) add('teacher', Array.isArray(v[0]) ? v.map((x) => x[0]) : v[0]); void PICS;
  return [...out].map(([k, [kind, t]]) => ({ k, kind, t }));
}
