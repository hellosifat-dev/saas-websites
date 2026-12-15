# Mishti Kotha

A fictional app for learning Bangla. The teacher is a sweet with a temper: it watches you, gets hungry, gets bored, falls asleep, and covers its eyes when you type a password.

**Live:** https://mishti-kotha.sifat.codes/

![Home page](preview.jpg)

## What you can do

- **Feed it words.** Drag or tap a word into its mouth. The right one makes it jump, the wrong one comes back out. Shake the phone for new words.
- **Write in syrup.** Trace a letter on the slate. It compares your writing with the letter and colours the part you forgot.
- **Skip a day.** Scroll through seven clay cups with the days of the week. One has fallen over, and the teacher jumps past it.
- **Pick a temper.** Cheeky, shy, sleepy or strict. The one you choose teaches on every page.
- **Lesson one** (`lesson.html`): ten questions of five kinds, about three minutes, with a result at the end.
- **Letters** (`letters.html`): 38 letters in carved moulds that fill up as you write them.
- **Words** (`words.html`): 45 words in five sweet boxes, with search and a way to hide the English.
- **Make a teacher** (`maker.html`): six sweets, four kinds of eyes, five things for its head, four tempers and a name. Keep it, save it as a picture or share it as a link.
- **Price** (`price.html`): your teacher jumps on the box you choose, and the family counter works out the cheaper one.

## How it is made

Plain HTML, CSS and JavaScript modules, no build step. `js/skin.js` has the light and the materials: milk sponge, syrup, fired clay. Their pores and finger marks are small pictures in `img/skin`, all made in code. `js/sweet.js` makes the characters from simple shapes in code and gives them their moods. `js/stage.js` draws them in one see-through canvas over the page: each stands in an ordinary element, so the layout decides where it goes. `js/trace.js` is the slate. Spoken Bangla uses the voice of the device, if it has one. Without 3D graphics the page shows still pictures instead.

Open `index.html` through any static server, for example `npx serve`.

## Credits

- [three.js](https://threejs.org/) r187, MIT, in `vendor/`
- Fonts: Atma and Mina, SIL Open Font License, from Google Fonts
- Studio lighting: "Brown Photostudio 02" HDRI from [Poly Haven](https://polyhaven.com), CC0, in `img/light/`

The app, its address and its prices are invented. The forms send nothing. MIT licence. Website by [Sifat Ahmed](https://sifat.codes/).
