// Everything the children learn, and everything the teacher says. Bangla first, then English for the grown-ups.

/** বিড়াল → বিড়ালের, গরু → গরুর */
export const gen = (s) => s + (/[\u09be-\u09cc]$/.test(s) ? 'র' : 'ের');

// Pictures: one photo each in img/pic. [key, Bangla, how to say it, English, what the teacher says about it (bn), (en)]
const P = [
  ['cat', 'বিড়াল', 'biral', 'cat', 'বিড়াল ডাকে মিয়াও মিয়াও।', 'The cat says miaow.'],
  ['dog', 'কুকুর', 'kukur', 'dog', 'কুকুর ডাকে ঘেউ ঘেউ।', 'The dog says woof woof.'],
  ['cow', 'গরু', 'goru', 'cow', 'গরু ডাকে হাম্বা।', 'The cow says moo.'],
  ['goat', 'ছাগল', 'chhagol', 'goat', 'ছাগল ডাকে ভ্যা ভ্যা।', 'The goat says baa.'],
  ['duck', 'হাঁস', 'hansh', 'duck', 'হাঁস ডাকে প্যাঁক প্যাঁক।', 'The duck says quack quack.'],
  ['hen', 'মুরগি', 'murgi', 'hen', 'মুরগি ডাকে কক কক।', 'The hen says cluck cluck.'],
  ['fish', 'মাছ', 'machh', 'fish', 'মাছ পানিতে সাঁতার কাটে।', 'The fish swims in the water.'],
  ['parrot', 'টিয়া', 'tia', 'parrot', 'টিয়া পাখি সবুজ।', 'The parrot is green.'],
  ['elephant', 'হাতি', 'hati', 'elephant', 'হাতির আছে লম্বা শুঁড়।', 'The elephant has a long trunk.'],
  ['tiger', 'বাঘ', 'bagh', 'tiger', 'বাঘ বলে হালুম!', 'The tiger says halum!'],
  ['butterfly', 'প্রজাপতি', 'projapoti', 'butterfly', 'প্রজাপতি ফুলে ফুলে ওড়ে।', 'The butterfly flies from flower to flower.'],
  ['frog', 'ব্যাঙ', 'byang', 'frog', 'ব্যাঙ ডাকে ঘ্যাঙর ঘ্যাঙ।', 'The frog says croak croak.'],
  ['mango', 'আম', 'am', 'mango', 'আম হলুদ আর মিষ্টি।', 'The mango is yellow and sweet.'],
  ['banana', 'কলা', 'kola', 'banana', 'কলা লম্বা আর হলুদ।', 'The banana is long and yellow.'],
  ['jackfruit', 'কাঁঠাল', 'kanthal', 'jackfruit', 'কাঁঠাল অনেক বড়।', 'The jackfruit is very big.'],
  ['lychee', 'লিচু', 'lichu', 'lychee', 'লিচুর ভেতরটা সাদা।', 'The lychee is white inside.'],
  ['guava', 'পেয়ারা', 'peyara', 'guava', 'পেয়ারা সবুজ।', 'The guava is green.'],
  ['apple', 'আপেল', 'apel', 'apple', 'আপেল লাল।', 'The apple is red.'],
  ['orange', 'কমলা', 'komla', 'orange', 'কমলা গোল।', 'The orange is round.'],
  ['pineapple', 'আনারস', 'anarosh', 'pineapple', 'আনারসের মাথায় পাতা।', 'The pineapple has leaves on its head.'],
  ['watermelon', 'তরমুজ', 'tormuj', 'watermelon', 'তরমুজের ভেতরটা লাল।', 'The watermelon is red inside.'],
  ['grapes', 'আঙুর', 'angur', 'grapes', 'আঙুর থোকায় থোকায় ধরে।', 'Grapes grow in bunches.'],
];
export const PICS = Object.fromEntries(P.map(([k, bn, say, en, lb, le]) => [k, { k, bn, say, en, line: [lb, le], img: `img/pic/${k}.webp` }]));
export const ANIMALS = P.slice(0, 12).map((p) => PICS[p[0]]);
export const FRUITS = P.slice(12).map((p) => PICS[p[0]]);

// [Bangla, how to say it, English, colour, something that colour]
export const COLOURS = [['লাল', 'lal', 'red', '#e3173e', 'apple'], ['হলুদ', 'holud', 'yellow', '#ffc61a', 'banana'], ['সবুজ', 'shobuj', 'green', '#2f9e44', 'parrot'], ['নীল', 'nil', 'blue', '#2563d9', null], ['কমলা', 'komla', 'orange', '#ff8616', 'orange'], ['গোলাপি', 'golapi', 'pink', '#ff86b6', null], ['বেগুনি', 'beguni', 'purple', '#7a3cc2', 'grapes'], ['সাদা', 'shada', 'white', '#ffffff', 'duck']].map(([bn, say, en, c, pic]) => ({ k: en, bn, say, en, c, pic }));

// ১ to ২০: the youngest count to five, the middle ones to ten, the oldest to twenty
export const NUMS = [['১', 'এক', 'ek', 'one'], ['২', 'দুই', 'dui', 'two'], ['৩', 'তিন', 'tin', 'three'], ['৪', 'চার', 'char', 'four'], ['৫', 'পাঁচ', 'panch', 'five'], ['৬', 'ছয়', 'chhoy', 'six'], ['৭', 'সাত', 'shat', 'seven'], ['৮', 'আট', 'at', 'eight'], ['৯', 'নয়', 'noy', 'nine'], ['১০', 'দশ', 'dosh', 'ten'], ['১১', 'এগারো', 'egaro', 'eleven'], ['১২', 'বারো', 'baro', 'twelve'], ['১৩', 'তেরো', 'tero', 'thirteen'], ['১৪', 'চৌদ্দ', 'chouddo', 'fourteen'], ['১৫', 'পনেরো', 'ponero', 'fifteen'], ['১৬', 'ষোলো', 'sholo', 'sixteen'], ['১৭', 'সতেরো', 'shotero', 'seventeen'], ['১৮', 'আঠারো', 'atharo', 'eighteen'], ['১৯', 'উনিশ', 'unish', 'nineteen'], ['২০', 'বিশ', 'bish', 'twenty']].map(([d, bn, say, en], i) => ({ n: i + 1, d, bn, say, en }));

// All fifty letters, each with the word a child meets it in. [letter, how it sounds, word, how to say it, English, picture]
export const VOWELS = [['অ', 'aw', 'অজগর', 'ojogor', 'python'], ['আ', 'aa', 'আম', 'am', 'mango', 'mango'], ['ই', 'i', 'ইঁদুর', 'indur', 'mouse'], ['ঈ', 'ee', 'ঈগল', 'eegol', 'eagle'], ['উ', 'u', 'উট', 'ut', 'camel'], ['ঊ', 'oo', 'ঊষা', 'usha', 'dawn'], ['ঋ', 'ri', 'ঋষি', 'rishi', 'wise old man'], ['এ', 'e', 'একতারা', 'ektara', 'one-string lute'], ['ঐ', 'oi', 'ঐরাবত', 'oirabot', 'the white elephant of the old stories'], ['ও', 'o', 'ওল', 'ol', 'elephant-foot yam'], ['ঔ', 'ou', 'ঔষধ', 'oushodh', 'medicine']];
export const CONS = [['ক', 'ko', 'কলা', 'kola', 'banana', 'banana'], ['খ', 'kho', 'খরগোশ', 'khorgosh', 'rabbit'], ['গ', 'go', 'গরু', 'goru', 'cow', 'cow'], ['ঘ', 'gho', 'ঘড়ি', 'ghori', 'clock'], ['ঙ', 'ngo', 'ব্যাঙ', 'byang', 'frog', 'frog'], ['চ', 'cho', 'চশমা', 'choshma', 'glasses'], ['ছ', 'chho', 'ছাগল', 'chhagol', 'goat', 'goat'], ['জ', 'jo', 'জাহাজ', 'jahaj', 'ship'], ['ঝ', 'jho', 'ঝিনুক', 'jhinuk', 'shell'], ['ঞ', 'nyo', 'মিঞা', 'mia', 'gentleman'], ['ট', 'to', 'টিয়া', 'tia', 'parrot', 'parrot'], ['ঠ', 'tho', 'ঠোঁট', 'thont', 'lips'], ['ড', 'do', 'ডিম', 'dim', 'egg'], ['ঢ', 'dho', 'ঢোল', 'dhol', 'drum'], ['ণ', 'no', 'হরিণ', 'horin', 'deer'], ['ত', 'to, softly', 'তরমুজ', 'tormuj', 'watermelon', 'watermelon'], ['থ', 'tho, softly', 'থালা', 'thala', 'plate'], ['দ', 'do, softly', 'দই', 'doi', 'yoghurt'], ['ধ', 'dho, softly', 'ধান', 'dhan', 'rice in the field'], ['ন', 'no', 'নৌকা', 'nouka', 'boat'], ['প', 'po', 'পেয়ারা', 'peyara', 'guava', 'guava'], ['ফ', 'pho', 'ফুল', 'phul', 'flower'], ['ব', 'bo', 'বাঘ', 'bagh', 'tiger', 'tiger'], ['ভ', 'bho', 'ভালুক', 'bhaluk', 'bear'], ['ম', 'mo', 'মাছ', 'machh', 'fish', 'fish'], ['য', 'jo', 'যব', 'job', 'barley'], ['র', 'ro', 'রসগোল্লা', 'roshogolla', 'rosogolla', 'golla'], ['ল', 'lo', 'লিচু', 'lichu', 'lychee', 'lychee'], ['শ', 'sho', 'শাপলা', 'shapla', 'water lily'], ['ষ', 'sho', 'ষাঁড়', 'shar', 'bull'], ['স', 'sho', 'সিংহ', 'shingho', 'lion'], ['হ', 'ho', 'হাতি', 'hati', 'elephant', 'elephant'], ['ড়', 'ro', 'পাহাড়', 'pahar', 'hill'], ['ঢ়', 'rho', 'আষাঢ়', 'ashar', 'the first rainy month'], ['য়', 'yo', 'ময়ূর', 'moyur', 'peacock'], ['ৎ', 't', 'শরৎ', 'shorot', 'autumn'], ['ং', 'ng', 'রং', 'rong', 'colour'], ['ঃ', 'h', 'উঃ', 'uh', 'ouch'], ['ঁ', 'through the nose', 'চাঁদ', 'chand', 'moon']];
// What a letter is called at school in Bangladesh, where that is more than its sound.
export const CALLED = { 'অ': 'স্বরে অ', 'আ': 'স্বরে আ', 'ই': 'হ্রস্ব ই', 'ঈ': 'দীর্ঘ ঈ', 'উ': 'হ্রস্ব উ', 'ঊ': 'দীর্ঘ ঊ', 'জ': 'বর্গীয় জ', 'ণ': 'মূর্ধন্য ণ', 'ন': 'দন্ত্য ন', 'য': 'অন্তঃস্থ য', 'শ': 'তালব্য শ', 'ষ': 'মূর্ধন্য ষ', 'স': 'দন্ত্য স', 'ড়': 'ড-এ শূন্য ড়', 'ঢ়': 'ঢ-এ শূন্য ঢ়', 'য়': 'অন্তঃস্থ অ', 'ৎ': 'খণ্ড ত', 'ং': 'অনুস্বার', 'ঃ': 'বিসর্গ', 'ঁ': 'চন্দ্রবিন্দু' };
export const LETTERS = [...VOWELS, ...CONS].map(([ch, snd, ex, say, en, pic]) => ({ ch, nm: CALLED[ch] || ch, snd, ex, say, en, pic: pic === 'golla' ? 'img/golla.webp' : pic ? `img/pic/${pic}.webp` : null, vowel: VOWELS.some((v) => v[0] === ch) }));
/** Letters that only sit inside a word, never at its start. */
export const INSIDE = ['ঙ', 'ণ', 'ৎ', 'ং', 'ঃ', 'ঁ', 'ড়', 'ঢ়', 'য়', 'ঞ'];
/** How the teacher reads a letter out: its name, then its word. "দন্ত্য স। স-তে সিংহ।" */
export const readOut = (l) => `${l.nm}। ${withWord(l)}`;
export const withWord = (l) => (INSIDE.includes(l.ch) ? `${l.ex} শব্দে আছে ${l.nm}।` : `${l.ch}-তে ${l.ex}।`);

// Rhymes. All old enough to belong to everyone: folk rhymes, Jogindranath Sarkar (1897) and Rabindranath Tagore.
export const RHYMES = [
  { k: 'chand', bn: 'আয় আয় চাঁদ মামা', en: 'Come, Uncle Moon', by: ['লোকছড়া', 'Folk rhyme'], pic: null, sky: 1, lines: [['আয় আয় চাঁদ মামা টিপ দিয়ে যা,', 'Come, come, Uncle Moon, put a dot on our forehead,'], ['চাঁদের কপালে চাঁদ টিপ দিয়ে যা।', 'a little moon on the moon’s own forehead.'], ['ধান ভানলে কুঁড়ো দেব,', 'When we husk the rice we will give you the bran,'], ['মাছ কাটলে মুড়ো দেব,', 'when we cut the fish we will give you the head,'], ['কালো গাইয়ের দুধ দেব,', 'we will give you milk from the black cow,'], ['দুধ খাবার বাটি দেব,', 'and a little bowl to drink it from.'], ['চাঁদের কপালে চাঁদ টিপ দিয়ে যা।', 'A little moon on the moon’s own forehead.']] },
  { k: 'tota', bn: 'আতা গাছে তোতা পাখি', en: 'A parrot in the custard-apple tree', by: ['লোকছড়া', 'Folk rhyme'], pic: 'parrot', lines: [['আতা গাছে তোতা পাখি,', 'A parrot in the custard-apple tree,'], ['ডালিম গাছে মৌ,', 'bees in the pomegranate tree.'], ['এত ডাকি তবু কথা', 'I call and call, and still'], ['কও না কেন বউ?', 'why won’t you talk to me, little bride?']] },
  { k: 'mama', bn: 'তাই তাই তাই', en: 'Off to Uncle’s house', by: ['লোকছড়া', 'Folk rhyme'], pic: 'cow', lines: [['তাই তাই তাই,', 'Tai, tai, tai,'], ['মামা বাড়ি যাই।', 'off to Uncle’s house we go.'], ['মামা দিল দুধ-ভাত,', 'Uncle gave us milk and rice,'], ['পেট ভরে খাই।', 'we eat until we’re full.'], ['মামি এল লাঠি নিয়ে,', 'Auntie came with a stick,'], ['পালাই পালাই।', 'run away, run away!']] },
  { k: 'nodi', bn: 'আমাদের ছোটো নদী', en: 'Our little river', by: ['রবীন্দ্রনাথ ঠাকুর', 'Rabindranath Tagore'], pic: null, river: 1, lines: [['আমাদের ছোটো নদী চলে বাঁকে বাঁকে,', 'Our little river runs bend after bend,'], ['বৈশাখ মাসে তার হাঁটু জল থাকে।', 'in the month of Boishakh it is only knee-deep.'], ['পার হয়ে যায় গরু, পার হয় গাড়ি,', 'Cows walk across it, carts roll across it,'], ['দুই ধার উঁচু তার, ঢালু তার পাড়ি।', 'its two banks are high and its sides slope down.']] },
  { k: 'ojogor', bn: 'অ-য় অজগর', en: 'অ is for python', by: ['যোগীন্দ্রনাথ সরকার', 'Jogindranath Sarkar'], pic: 'mango', lines: [['অ-য় অজগর আসছে তেড়ে।', 'অ, the python, is coming at a charge.'], ['আ-য় আমটি আমি খাব পেড়ে।', 'আ, the mango, I will pick it and eat it.'], ['ই-য় ইঁদুরছানা ভয়ে মরে।', 'ই, the baby mouse, is scared stiff.'], ['ঈ-য় ঈগল পাখি পাছে ধরে।', 'ঈ, the eagle might catch him.'], ['উ-য় উট চলেছে মুখটি তুলে।', 'উ, the camel walks with its nose in the air.']] },
];

// The four who teach. Everything here can be changed in the maker.
export const CAST = [
  { kind: 'golla', eyes: 'round', hat: 'none', mood: 'cheeky', name: 'Golla', bn: 'গোল্লা', line: ['হাসিখুশি। খুশি হলে লাফায়, নিজের কথায় নিজেই হাসে।', 'Cheerful. Bounces when it is pleased and laughs at its own jokes.'] },
  { kind: 'chomchom', eyes: 'big', hat: 'flower', mood: 'shy', name: 'Chompa', bn: 'চম্পা', line: ['লাজুক। কাছে গেলে মুখ ফিরিয়ে নেয়, কিন্তু সব মনে রাখে।', 'Shy. Turns away when you come close, but remembers everything.'] },
  { kind: 'malai', eyes: 'sleepy', hat: 'cap', mood: 'sleepy', name: 'Moyna', bn: 'ময়না', line: ['ঘুমকাতুরে। চুপ থাকলে ঘুমিয়ে পড়ে। একটা টোকা দিলেই জেগে ওঠে।', 'Sleepy. Nods off when it is quiet. One tap wakes it up.'] },
  { kind: 'kalojam', eyes: 'round', hat: 'glasses', mood: 'strict', name: 'Kalu Sir', bn: 'কালু স্যার', line: ['গম্ভীর। হেলান দিয়ে বসে থাকে, ঠিক হলে মাথা নাড়ে।', 'Serious. Sits back and nods when you get it right.'] },
];

// What it says. Each line is [Bangla, English]. {w} is a Bangla word, {e} its English.
export const LINES = {
  cheeky: { hi: ['হ্যালো! আমি {n}। চলো খেলি!', 'Hello! I am {n}. Let’s play!'], yes: [['দারুণ!', 'Brilliant!'], ['ঠিক! খুব ভালো!', 'Yes! Well done!'], ['ইয়াম! আরও দাও!', 'Yum! More!'], ['বাহ্! তুমি তো পারো!', 'Wow, you know this!']], no: [['উঁহু! এটা {w}।', 'Not that one. This is {w}.'], ['আরেকবার দেখো। এটা {w}।', 'Look again. This is {w}.']], bored: ['কই গেলে? আমি তো এখানেই!', 'Where did you go? I am still here!'], poke: [['হি হি! কাতুকুতু!', 'Hee hee! That tickles!'], ['আবার! আবার!', 'Again! Again!'], ['উফ্! আস্তে!', 'Ooh! Gently!']] },
  shy: { hi: ['ও, হ্যালো। আমি {n}।', 'Oh. Hello. I am {n}.'], yes: [['ধন্যবাদ।', 'Thank you.'], ['খুব সুন্দর।', 'That was lovely.'], ['তুমি মনে রেখেছ!', 'You remembered!']], no: [['না। এটা {w}।', 'No, this is {w}.'], ['প্রায় হয়েছে। এটা {w}।', 'Nearly. This is {w}.']], bored: ['তুমি কি আছ?', 'Are you still there?'], poke: [['ওমা!', 'Oh!'], ['আগে বলবে তো!', 'Please warn me!']] },
  sleepy: { hi: ['হুঁ! আমি {n}। সকাল হলো?', 'Mm. I am {n}. Is it morning?'], yes: [['হুঁ! ঠিক।', 'Mm. Right.'], ['ভালো। এবার একটু ঘুমাই?', 'Good. Can I sleep now?'], ['মজা।', 'Tasty.']], no: [['উঁহু! এটা {w}।', 'No, this is {w}.'], ['হাই! এটা {w}।', 'Yawn. That is {w}.']], bored: ['ঘুম পাচ্ছে...', 'Getting sleepy...'], poke: [['কী? আমি তো জেগেই আছি!', 'What? I was awake!'], ['আর পাঁচ মিনিট...', 'Five more minutes...']] },
  strict: { hi: ['আমি {n}। সোজা হয়ে বসো।', 'I am {n}. Sit up straight.'], yes: [['ঠিক।', 'Correct.'], ['ভালো। পরেরটা।', 'Good. Next.'], ['একদম ঠিক।', 'Exactly right.']], no: [['না। এটা {w}।', 'No. This is {w}.'], ['আবার দেখো। এটা {w}।', 'Look again. This is {w}.']], bored: ['আমি অপেক্ষা করছি।', 'I am waiting.'], poke: [['এভাবে না।', 'Not like that.'], ['হাত গুটিয়ে বসো।', 'Hands in your lap.']] },
};

// For the grown-ups only. [key, name bn, name en, taka a month, pounds a month, who for bn, en, what bn[], en[]]
export const PLANS = [
  ['handi', 'এক হাঁড়ি', 'One pot', 0, 0, 'প্রতিদিন একটা খেলা, যতদিন খুশি', 'One game a day, for as long as you like', ['৫০টা অক্ষর', '১ থেকে ২০', 'একটা মিষ্টি শিক্ষক'], ['All 50 letters', 'Numbers 1 to 20', 'One sweet teacher']],
  ['family', 'পরিবারের হাঁড়ি', 'Family pot', 249, 3, 'তিনটি শিশু পর্যন্ত, আলাদা আলাদা অগ্রগতি', 'Up to three children, each with their own progress', ['সব খেলা, যখন খুশি', 'সব ছড়া আর ছবি', 'নিজের মিষ্টি বানানো', 'ইন্টারনেট ছাড়াও চলে'], ['Every game, any time', 'Every rhyme and picture', 'Make your own sweets', 'Works without internet']],
  ['school', 'স্কুলের হাঁড়ি', 'Classroom pot', 1490, 18, 'কিন্ডারগার্টেন আর প্রাক-প্রাথমিক ক্লাসের জন্য', 'For kindergarten and pre-school classes', ['৩০ জন শিশু', 'বড় পর্দায় দেখানো যায়', 'শিক্ষকের জন্য সাপ্তাহিক হিসাব'], ['30 children', 'Works on a big screen', 'A weekly report for the teacher']],
];
