# Mishti Kotha

A Bangla play app for children from two to ten, in Bangladesh and abroad. The teacher is Golla, a rosogolla in a clay pot. It asks for fruit, counts sweets aloud, reads rhymes and shows where a letter went wrong. There are no prices, links or forms where children play. Those are behind a door for grown-ups.

**Live:** https://mishti-kotha.sifat.codes/

![Home page](preview.jpg)

## What children can do

- **Today's guest** (`today.html`): one small story a day, about six minutes. Someone knocks. The child guesses who it is, corrects the name Golla wrote wrongly, writes the letter or builds the name, counts sweets onto a plate, drums along to a rhyme and says it, gets up to find something of a colour, and presses a shondesh with the guest's letter in it. Then the guest goes home and the story is over. It never starts the next thing by itself.
- **My shop** (home page): every shondesh made for a guest stays on a shelf.
- **Feed Golla** (home page): it asks for a fruit by name. Drag the right picture into its mouth. Shake the phone for new fruit.
- **Letters** (`letters.html`): all 11 vowels and 39 consonants. Each one has a word and a picture (অ-তে অজগর), is read aloud, and is traced with a finger on a slate. A good trace fills its carved mould.
- **Numbers** (`numbers.html`): ১ to ১০, and to ২০ for the oldest. Golla asks for a number of sweets, and counts each one aloud as it goes into the pot.
- **Pictures** (`words.html`): 12 animals, 10 fruits and 8 colours with real photographs. Tap one to hear its name, or play find-it: Golla says a name and you tap the right picture.
- **Rhymes** (`rhymes.html`): five rhymes. Each line lights up as it is read, and can be read slowly.
- **The play room** (`games.html`): seven small games. Each one adjusts to the child's age, takes a few minutes and then ends by itself. The next game never starts on its own.
  - *The feeding game* (`lesson.html`): ten short rounds of feeding, finding, counting, letters and colours.
  - *Who says it?*: hear a call (হালুম, হাম্বা, প্যাঁক প্যাঁক), find the animal.
  - *Find the pair*: two pictures alike for the youngest, a picture and its written name for the oldest.
  - *What comes next?*: a row of sweets with a pattern to carry on.
  - *Mix the colours*: pour two syrups into a bowl and see what they make. A wrong mix is named too, so it still teaches something.
  - *The sweet shop*: give the right sweet, then the right number, then pay in taka coins.
  - *Small to big*: put animals, fruit or sweets in order of size.
- **Make a sweet** (`maker.html`): pick a sweet, eyes, a hat, a temper and a name. It becomes the teacher on every page.
- **Which letter does it start with?** (bottom of `letters.html`): a picture, and two to four letters; tap the one its name starts with.
- **Which plate has more?** (bottom of `numbers.html`): two plates of sweets; tap the one with more. The oldest are sometimes asked for fewer.
- **The sweet jar**: every finished thing drops a sweet into the jar in the header: a laddu for a letter, a chomchom for counting right, a kalojam for five pictures found, a roshmalai for a whole rhyme, a shondesh for the game. The home page shows the jar and what each sweet was for.

The games remember what a child finds hard. A thing answered wrongly comes back soon; a thing known well rests for a day, then three, then a week. This is kept in the browser and never shown to the child as a score.

It is built not to pull a child back in: no streaks, no countdowns, no prizes by chance, no notifications, no endless list, nothing lost by missing a day. A guest who was missed simply waits.

Made for children who cannot read yet. If a child does nothing for a while, Golla asks again; a little later the right answer jiggles. A wrong answer shakes and stays, and is never the end. For the youngest, Golla's requests show the picture too. On devices with no Bangla voice, older children see a close-up of part of the picture (or the colour) in Golla's bubble, so the pictures game and the feeding game can still be played without hearing the word.

## For grown-ups

`parents.html` opens after a small sum. It shows today at a glance (what went right, what needs another look, and one thing to do together away from the screen), what has been learnt on this device, the settings (the child's age, a break after 10, 20 or 30 minutes of play, language of the page, sound, voice speed, whether the device has a Bangla voice) and the prices. The age changes the games: for 2–4 two answers, counting to five, very forgiving tracing and no scores; for 5–7 three answers; for 8–10 four answers, counting to twenty, small sums, building words and neat tracing. Everything is kept in the browser, nothing is sent anywhere.

The tabs are small picture plates, the same ones that stand on the home page, so a child who cannot read yet can still find the way. On a phone six of them sit in a tray at the bottom.

The page text can be Bangla or English (the button in the header). What Golla says is always Bangla.

## How it is made

Plain HTML, CSS and JavaScript modules, no build step. `js/skin.js` has the light and the materials: milk sponge, syrup, fired clay. `js/sweet.js` makes the characters from simple shapes in code and gives them their moods. `js/stage.js` draws them in one see-through canvas over the page: each stands in an ordinary element, so the layout decides where it goes. `js/trace.js` is the slate. `js/data.js` holds the letters, words, pictures and rhymes. `js/lines.js` holds every sentence the app can say, `js/know.js` what the child knows, `js/today.js` the daily story, `js/games.js` the play room, `js/shelf.js` the shop shelf. `js/voice.js` plays recorded voices, one clip for each whole sentence, when `js/voices.js` lists any; until then, or if a clip is missing, the device's own voice is used. Speech uses the device's own Bangla voice (`speechSynthesis`); without one, every game still works, silently, and the parents' page says how to add one. Without 3D graphics the page shows still pictures instead.

It can be added to a phone or tablet's home screen (`manifest.json`). `sw.js` keeps it working offline once opened: pages and code come from the network first so changes arrive, and pictures are kept as they are seen. When a CSS or JS file changes, raise the `?v=` number in the pages, the imports and `sw.js` together.

Open `index.html` through any static server, for example `npx serve`.

## Credits

- [three.js](https://threejs.org/) r187, MIT, in `vendor/`
- Fonts: Atma and Mina, SIL Open Font License, from Google Fonts
- Studio lighting: "Brown Photostudio 02" HDRI from [Poly Haven](https://polyhaven.com), CC0, in `img/light/`
- Rhymes: "আয় আয় চাঁদ মামা", "আতা গাছে তোতা পাখি" and "তাই তাই তাই" are traditional folk rhymes. "আমাদের ছোটো নদী" is by Rabindranath Tagore (1913, public domain). "অ-য় অজগর আসছে তেড়ে" is by Jogindranath Sarkar, from *Hasikhushi* (1897, public domain).
- Photographs in `img/pic/`, from [Unsplash](https://unsplash.com), free under the Unsplash licence, cropped and made smaller:

| Picture | Photographer | Photo |
| --- | --- | --- |
| cat | Manja Vitolic | [unsplash.com/photos/gKXKBY-C-Dk](https://unsplash.com/photos/gKXKBY-C-Dk) |
| dog | Victor G | [unsplash.com/photos/N04FIfHhv_k](https://unsplash.com/photos/N04FIfHhv_k) |
| cow | Screenroad | [unsplash.com/photos/FquDp5N1Gw0](https://unsplash.com/photos/FquDp5N1Gw0) |
| goat | Strvnge Films | [unsplash.com/photos/P_SSMIgqjY0](https://unsplash.com/photos/P_SSMIgqjY0) |
| duck | Christian Bowen | [unsplash.com/photos/QKUN1xjwDQA](https://unsplash.com/photos/QKUN1xjwDQA) |
| hen | James Wainscoat | [unsplash.com/photos/yEW23jxVsNI](https://unsplash.com/photos/yEW23jxVsNI) |
| fish | zhengtao tang | [unsplash.com/photos/V7SKRhXskv8](https://unsplash.com/photos/V7SKRhXskv8) |
| parrot | Zdeněk Macháček | [unsplash.com/photos/OlKkCmToXEs](https://unsplash.com/photos/OlKkCmToXEs) |
| elephant | Nam Anh | [unsplash.com/photos/QJbyG6O0ick](https://unsplash.com/photos/QJbyG6O0ick) |
| tiger | Rishabh Pandoh | [unsplash.com/photos/-iZV3CqT7LM](https://unsplash.com/photos/-iZV3CqT7LM) |
| butterfly | Fleur | [unsplash.com/photos/SE2zTdS1MNo](https://unsplash.com/photos/SE2zTdS1MNo) |
| frog | Jack Hamilton | [unsplash.com/photos/EP_OHkgn1JI](https://unsplash.com/photos/EP_OHkgn1JI) |
| mango | Becky Mattson | [unsplash.com/photos/7iLlgS5o09c](https://unsplash.com/photos/7iLlgS5o09c) |
| banana | Mockup Graphics | [unsplash.com/photos/Kl3467edwsE](https://unsplash.com/photos/Kl3467edwsE) |
| jackfruit | Rakeem Burrell | [unsplash.com/photos/zEI8yxd_ktY](https://unsplash.com/photos/zEI8yxd_ktY) |
| lychee | 大侠 郭 | [unsplash.com/photos/A8iExcTLgzs](https://unsplash.com/photos/A8iExcTLgzs) |
| guava | VD Photography | [unsplash.com/photos/oPiT4nceNdw](https://unsplash.com/photos/oPiT4nceNdw) |
| apple | Amit Lahav | [unsplash.com/photos/rxN2MRdFJVg](https://unsplash.com/photos/rxN2MRdFJVg) |
| orange | Mae Mu | [unsplash.com/photos/U1iYwZ8Dx7k](https://unsplash.com/photos/U1iYwZ8Dx7k) |
| pineapple | Fernando Andrade | [unsplash.com/photos/nAOZCYcLND8](https://unsplash.com/photos/nAOZCYcLND8) |
| watermelon | Art Rachen | [unsplash.com/photos/izi5AnlbRIA](https://unsplash.com/photos/izi5AnlbRIA) |
| grapes | Kiran CK | [unsplash.com/photos/RdI-YMBLhNY](https://unsplash.com/photos/RdI-YMBLhNY) |

The app, its address and its prices are invented. Nothing on it takes payment. MIT licence for the code; the photographs keep their own licence. Website by [Sifat Ahmed](https://sifat.codes/).
