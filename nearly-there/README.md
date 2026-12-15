# Nearly There

A fictional studio that only makes loading screens. Waiting is the subject: 24 original loading animations to take home, a maker, and a test that shows how the same five seconds feel with a different screen.

**Live:** https://nearly-there.sifat.codes/

![Home page](preview.jpg)

## What you can do

- **Push 99% over.** The number on the home page is made of thousands of grains of sand. Move through it, turn it over, or tilt and shake the phone. It builds itself again.
- **Hold for five seconds.** Keep the button down until you think five seconds have passed. Sand runs into a covered glass, and the cover comes off when you let go.
- **Pick yours off the belt.** All 24 loaders go round on a luggage belt. Swipe it, and open the case you like.
- **Pull a ticket.** The longer you pull, the longer the wait, and the advice on the ticket changes.
- **Pull the lever.** Shape, place and move land at random and make a loader nobody has seen.
- **Library** (`library.html`): change the colours, speed and size of each loader, see it in a button, on a page or on a phone, and copy the HTML and CSS.
- **Maker** (`maker.html`): seven shapes, six places, eight moves. The code changes while you choose, and a link keeps your design.
- **Five seconds** (`test.html`): three waits of the same length in random order. After each one you pull a tape measure to show how long it felt.
- **Take a number** (`order.html`): a checked form that prints a ticket.

At the foot of every page lies the time you have spent on the site, as sand.

## How it is made

Plain HTML, CSS and JavaScript modules. No build step, no libraries.

- `js/loaders.js`: the 24 loaders. Each is one element and a few spans, sized in `em`. `css/loaders.css` holds the same rules for the page.
- `js/sand.js`: the sand. Grains fall, slide and pile up on a small grid that is stretched by CSS.
- `js/make.js`: the engine that the maker and the slot machine share.
- `js/advice.js`: what to show for a wait of a given length.

The code you copy slows down for people who ask their device for less motion. Open `index.html` through any static server, for example `npx serve`.

## Credits

- Fonts: Boldonse and Host Grotesk, SIL Open Font License, from Google Fonts
- Textures and lighting from [Poly Haven](https://polyhaven.com) (CC0): the painted plaster on the walls, and the "Studio Small 09" HDRI the objects were lit with when they were rendered

The studio, its address and its prices are invented. The form sends nothing. MIT licence: use the loaders anywhere. Website by [Sifat Ahmed](https://sifat.codes/).
