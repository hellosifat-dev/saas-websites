# Next Please

A free front desk for a small clinic, a salon, a service centre, or any place where people sit and wait. Plain HTML, CSS and JavaScript: no build step, no account, nothing to install. Open `index.html`.

## What it does

- **Floor**: the waiting room from above. Every person has a number and a waiting time. Call the next one with the button, or drag a person into a room. Turn on "Call out loud" and the browser says the number.
- **Day**: every doctor's day in quarter hours. Pick a free time to book it, pick a name to move or cancel it.
- **Patients**: search, see the last visit, keep a note.
- **Numbers**: the average wait, the hours when people wait longest, and when the chairs fill up.

## Make it yours

- Clinic name: change "Kodom Clinic" in the HTML files and in `js/data.js`.
- Doctors, opening hours, number of chairs: `js/data.js`.
- Colours: the first lines of `css/style.css`.
- The numbers page shows example data. Put your own in `js/numbers.js`.

Everything is kept in the browser of this one computer, and a new day starts with fresh example people. Before you use it with real patients, connect `save` in `js/app.js` to your own server, with a sign-in, and follow your country's rules for health data.

The clinic, its doctors and its patients are made up.

MIT licence. Made by [Sifat Ahmed](https://sifat.codes/).
