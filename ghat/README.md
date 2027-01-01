# Ghat

A free dashboard for a company that runs boats, ferries or night launches. Plain HTML, CSS and JavaScript: no build step, no account, nothing to install. Open `index.html`.

## What it does

- **Tonight**: the river with every launch on it. Pull the clock to see where they are at any time. Put up a river signal and nobody leaves.
- **Cabins**: the launch from the side. Every window is a cabin. A dark window is free, a lit one is sold. Click a dark one to sell it.
- **Tickets**: search, sort, take money, tick people off at the gangway, save everything as a table for Excel.
- **Money**: fares and diesel for the last 28 nights, and how full every launch was.

## Make it yours

- Company name: change "Padma Night Line" in the HTML files and in `js/data.js`.
- Launches, routes, prices and the number of cabins: `js/data.js`.
- Colours: the first lines of `css/style.css`.

Tickets are kept in the visitor's own browser. A new night starts at nine in the morning with fresh example tickets. To share one list between several counters, replace `save` and the line that reads `localStorage` in `js/app.js` with calls to your own server.

The company, the launches and the passengers are made up.

MIT licence. Made by [Sifat Ahmed](https://sifat.codes/).
