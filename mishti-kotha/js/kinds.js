// What a sweet can be. No drawing here, so any page can read it.
export const KINDS = {
  golla: { name: 'Rosogolla', bn: 'রসগোল্লা', col: '#fffaf0', dark: '#f6d9ae', syrup: 1, size: [1, 0.95, 0.97], page: '#7be0cf', nb: 'নরম, গোল, রসে ডোবানো। খুশি হলে লাফায়।', note: 'Soft, round, soaked in syrup. Bounces when it is pleased.' },
  chomchom: { name: 'Chomchom', bn: 'চমচম', col: '#ff9fb2', dark: '#e0738a', size: [1.14, 0.84, 0.9], page: '#ffd23f', fleck: ['#fff', 150, 5], nb: 'টাঙ্গাইলের মিষ্টি, আর সেটা সবাইকে বলে বেড়ায়।', note: 'From Tangail, and it will tell you so.' },
  kalojam: { name: 'Kalojam', bn: 'কালোজাম', col: '#5b1f47', dark: '#3a0d2e', size: [0.92, 1.05, 0.92], page: '#ff9ac1', gloss: 0.2, nb: 'বাইরে কালো, ভেতরে গোলাপি। ভেবেচিন্তে কথা বলে।', note: 'Dark outside, pink inside. Thinks before it speaks.' },
  laddu: { name: 'Laddu', bn: 'লাড্ডু', col: '#ff9d1c', dark: '#e07a00', size: [1, 0.97, 0.97], bump: 1, page: '#8fd0ff', fleck: ['#ffd36b', 260, 9], nb: 'বেশি হাসলে ঝরঝর করে ভেঙে পড়ে।', note: 'Falls apart when it laughs too hard.' },
  malai: { name: 'Roshmalai', bn: 'রসমালাই', col: '#ffe58f', dark: '#e9c45a', size: [1.12, 0.8, 0.98], page: '#ff7f50', fleck: ['#5aa53a', 70, 7], nb: 'ঠান্ডা দুধে শুয়ে থাকে। খুব শান্ত, ঘুম ভাঙানো কঠিন।', note: 'Lies flat in cold milk. Very calm, very hard to wake.' },
  shondesh: { name: 'Shondesh', bn: 'সন্দেশ', col: '#e9b678', dark: '#c58d4b', size: [0.98, 0.94, 0.8], box: 1, page: '#b9e769', nb: 'কাঠের ছাঁচে বানানো। সবকিছু ঠিকঠাক চায়।', note: 'Pressed in a wooden mould. Likes things done properly.' },
};
export const EYES = { round: { r: 0.25, gap: 0.33, pup: 0.62 }, big: { r: 0.33, gap: 0.39, pup: 0.66 }, sleepy: { r: 0.27, gap: 0.35, pup: 0.6, lid: 0.3 }, one: { r: 0.4, gap: 0, pup: 0.6, up: 0.3, low: -0.15 } };
export const HATS = ['none', 'flower', 'gamcha', 'topor', 'glasses', 'cap'];
export const MOODS = {
  cheeky: { name: 'Cheeky', bore: 7, energy: 1.15, smile: 0.75, brow: 0.2, peek: 1, note: 'Turns its face away.' },
  shy: { name: 'Shy', bore: 11, energy: 0.85, smile: 0.35, brow: 0.35, blush: 0.6, away: 1, note: 'Looks away when you come close.' },
  sleepy: { name: 'Sleepy', bore: 3.4, energy: 0.6, smile: 0.3, brow: 0, lid: 0.34, note: 'Falls asleep if you are slow.' },
  strict: { name: 'Strict', bore: 14, energy: 1, smile: 0.12, brow: -0.5, tap: 1, note: 'Waits very still, leaning back.' },
};
export const DEFAULT = { kind: 'golla', eyes: 'round', hat: 'none', mood: 'cheeky', name: 'Golla' };

