// Every word, letter and line on the site.
// [Bangla, how to say it, English, box]
export const WORDS = [
  ['জল', 'jol', 'water', 'food'], ['ভাত', 'bhat', 'cooked rice', 'food'], ['মাছ', 'machh', 'fish', 'food'], ['ডিম', 'dim', 'egg', 'food'], ['চা', 'cha', 'tea', 'food'], ['আম', 'am', 'mango', 'food'], ['কলা', 'kola', 'banana', 'food'], ['রুটি', 'ruti', 'flatbread', 'food'], ['মিষ্টি', 'mishti', 'sweet', 'food'],
  ['মা', 'ma', 'mother', 'people'], ['বাবা', 'baba', 'father', 'people'], ['ভাই', 'bhai', 'brother', 'people'], ['বোন', 'bon', 'sister', 'people'], ['দাদি', 'dadi', "father's mother", 'people'], ['নানা', 'nana', "mother's father", 'people'], ['বন্ধু', 'bondhu', 'friend', 'people'], ['শিশু', 'shishu', 'child', 'people'], ['অতিথি', 'otithi', 'guest', 'people'],
  ['বাড়ি', 'bari', 'house', 'town'], ['রাস্তা', 'rasta', 'road', 'town'], ['বাজার', 'bajar', 'market', 'town'], ['নদী', 'nodi', 'river', 'town'], ['নৌকা', 'nouka', 'boat', 'town'], ['রিকশা', 'riksha', 'rickshaw', 'town'], ['বৃষ্টি', 'brishti', 'rain', 'town'], ['সূর্য', 'shurjo', 'sun', 'town'], ['চাঁদ', 'chand', 'moon', 'town'],
  ['ভালো', 'bhalo', 'good', 'feel'], ['খুশি', 'khushi', 'happy', 'feel'], ['ক্লান্ত', 'klanto', 'tired', 'feel'], ['রাগ', 'rag', 'anger', 'feel'], ['গরম', 'gorom', 'hot', 'feel'], ['ঠান্ডা', 'thanda', 'cold', 'feel'], ['বড়', 'boro', 'big', 'feel'], ['ছোট', 'chhoto', 'small', 'feel'], ['সুন্দর', 'shundor', 'beautiful', 'feel'],
  ['এক', 'ek', 'one', 'count'], ['দুই', 'dui', 'two', 'count'], ['তিন', 'tin', 'three', 'count'], ['চার', 'char', 'four', 'count'], ['পাঁচ', 'panch', 'five', 'count'], ['ছয়', 'chhoy', 'six', 'count'], ['সাত', 'shat', 'seven', 'count'], ['আট', 'at', 'eight', 'count'], ['নয়', 'noy', 'nine', 'count'],
].map(([bn, say, en, box]) => ({ bn, say, en, box }));
export const BOXES = [['food', 'To eat', '#ffb02e'], ['people', 'At the door', '#ff9ac1'], ['town', 'Outside', '#7be0cf'], ['feel', 'How it is', '#b9e769'], ['count', 'One to nine', '#ffd23f']];

// [letter, how it sounds, example, how to say it, what it means]
export const VOWELS = [['অ', 'aw', 'অতিথি', 'otithi', 'guest'], ['আ', 'aa', 'আম', 'am', 'mango'], ['ই', 'i', 'ইলিশ', 'ilish', 'hilsa fish'], ['ঈ', 'ee', 'ঈদ', 'eed', 'Eid'], ['উ', 'u', 'উট', 'ut', 'camel'], ['ঊ', 'oo', 'ঊষা', 'usha', 'dawn'], ['ঋ', 'ri', 'ঋতু', 'ritu', 'season'], ['এ', 'e', 'এক', 'ek', 'one'], ['ঐ', 'oi', 'ঐক্য', 'oikko', 'unity'], ['ও', 'o', 'ওষুধ', 'oshudh', 'medicine'], ['ঔ', 'ou', 'ঔষধ', 'oushodh', 'remedy']];
export const CONS = [['ক', 'kaw', 'কলা', 'kola', 'banana'], ['খ', 'khaw', 'খাতা', 'khata', 'notebook'], ['গ', 'gaw', 'গান', 'gan', 'song'], ['ঘ', 'ghaw', 'ঘর', 'ghor', 'room'], ['চ', 'chaw', 'চা', 'cha', 'tea'], ['ছ', 'chhaw', 'ছাতা', 'chhata', 'umbrella'], ['জ', 'jaw', 'জল', 'jol', 'water'], ['ঝ', 'jhaw', 'ঝড়', 'jhor', 'storm'], ['ট', 'taw', 'টাকা', 'taka', 'money'], ['ঠ', 'thaw', 'ঠান্ডা', 'thanda', 'cold'], ['ড', 'daw', 'ডিম', 'dim', 'egg'], ['ঢ', 'dhaw', 'ঢাকা', 'Dhaka', 'Dhaka'], ['ত', 'taw, softly', 'তারা', 'tara', 'star'], ['থ', 'thaw, softly', 'থালা', 'thala', 'plate'], ['দ', 'daw, softly', 'দই', 'doi', 'yoghurt'], ['ধ', 'dhaw, softly', 'ধান', 'dhan', 'rice in the field'], ['ন', 'naw', 'নদী', 'nodi', 'river'], ['প', 'paw', 'পাখি', 'pakhi', 'bird'], ['ফ', 'faw', 'ফুল', 'ful', 'flower'], ['ব', 'baw', 'বই', 'boi', 'book'], ['ভ', 'bhaw', 'ভাত', 'bhat', 'cooked rice'], ['ম', 'maw', 'মাছ', 'machh', 'fish'], ['র', 'raw', 'রাত', 'rat', 'night'], ['ল', 'law', 'লাল', 'lal', 'red'], ['শ', 'shaw', 'শীত', 'sheet', 'winter'], ['স', 'shaw', 'সাগর', 'shagor', 'sea'], ['হ', 'haw', 'হাত', 'hat', 'hand']];
export const LETTERS = [...VOWELS, ...CONS].map(([ch, snd, ex, say, en]) => ({ ch, snd, ex, say, en }));

export const DAYS = [['শনিবার', 'shonibar', 'Saturday', 'The Bangla week starts here.'], ['রবিবার', 'robibar', 'Sunday', 'Five minutes, six new words.'], ['সোমবার', 'shombar', 'Monday', 'Yesterday’s words come back once.'], ['মঙ্গলবার', 'mongolbar', 'Tuesday', 'Your first whole sentence.'], ['বুধবার', 'budhbar', 'Wednesday', 'You were busy. Nothing is taken away.'], ['বৃহস্পতিবার', 'brihoshpotibar', 'Thursday', 'It asks where you were, then carries on.'], ['শুক্রবার', 'shukrobar', 'Friday', 'Day off. Eat something sweet.']];

// The four who teach. Everything here can be changed in the maker.
export const CAST = [
  { kind: 'golla', eyes: 'round', hat: 'none', mood: 'cheeky', name: 'Golla', bn: 'গোল্লা', line: 'Peeks between its fingers when you type a password. Laughs at its own jokes.', says: 'Again! Again!' },
  { kind: 'chomchom', eyes: 'big', hat: 'flower', mood: 'shy', name: 'Chompa', bn: 'চম্পা', line: 'Looks away when you come close. Never tells anyone how often you got it wrong.', says: 'Oh. You are back.' },
  { kind: 'malai', eyes: 'sleepy', hat: 'cap', mood: 'sleepy', name: 'Moyna', bn: 'ময়না', line: 'Falls asleep after four quiet seconds. Good for people who need a push.', says: 'Five more minutes.' },
  { kind: 'kalojam', eyes: 'round', hat: 'glasses', mood: 'strict', name: 'Kalu Sir', bn: 'কালু স্যার', line: 'Arms crossed, foot tapping. Says well done about once a week, and means it.', says: 'From the beginning, please.' },
];

// What it says. Keys are what just happened.
export const LINES = {
  cheeky: { hi: 'Hello, I am {n}. I am made of milk and syrup.', yes: ['Mmm. More.', 'Yes! That one!', 'You are good at this.', 'I could eat all day.'], no: ['Pfft! That is {w}.', 'Nice try. That was {w}.'], bored: 'Hello? I am still here.', poke: ['Hee! Stop it.', 'That tickles.', 'Again!'] },
  shy: { hi: 'Oh. Hello. I am {n}.', yes: ['Thank you.', 'That was lovely.', 'You remembered.'], no: ['Sorry, that was {w}.', 'Nearly. That is {w}.'], bored: 'Are you still there?', poke: ['Oh!', 'Please warn me.'] },
  sleepy: { hi: 'Mm. I am {n}. Is it morning?', yes: ['Mm. Good.', 'Yes. Can I sleep now?', 'Tasty.'], no: ['No. {w}. I think.', 'That was {w}. Yawn.'], bored: 'Zzz.', poke: ['What? I was awake.', 'Five more minutes.'] },
  strict: { hi: 'I am {n}. Sit up straight.', yes: ['Correct.', 'Good. Next.', 'As it should be.'], no: ['No. That is {w}.', 'We have been over this. {w}.'], bored: 'I have other students.', poke: ['Do not do that.', 'Hands on the desk.'] },
};
export const PLANS = [['handi', 'A taste', 0, 0, 'One lesson a day, for as long as you like', ['38 letters to press', '45 first words', 'One character']], ['half', 'Half a kilo', 7, 5, 'For one person who means it', ['Every lesson, any time', '2,400 words', 'Make your own characters', 'Works without internet']], ['kilo', 'One kilo', 12, 9, 'For a family, up to five at once', ['Everything in half a kilo', 'Five pots, five tempers', 'Words for grandparents', 'A printed letter chart by post']]];
