# Baki

A dashboard for a small shop, made like the red ledger that lies on the counter. *Baki* (বাকি) is what is still open in the book.

**Live:** https://baki.sifat.codes/

![The day book](preview.jpg)

## What you can do

- **Day book** (`index.html`): two open pages, money in and money out. Write on the next empty line. The price of known goods fills itself in, and a sale on credit goes to that person's page. Turn the page to see the days before. Count the notes, and the book tells you whether the drawer agrees.
- **Who owes** (`dues.html`): a page for everybody who buys on credit, with what they took, what they paid back and how long it has been open. Copy a friendly reminder. When all is paid, the page gets its stamp.
- **Shelf** (`shelf.html`): everything in the shop, standing on its shelf. The dashed line is where you should buy again, and the list for the market writes itself. Print it.
- **Month** (`month.html`): cash for every day, the goods that bring the most, the hours when the shop is full. Save it as a table for Excel or Google Sheets.
- **Cover** (`cover.html`): your shop's name, taka, rupees, dollars, euros or pounds, and Bangla digits.

## Make it yours

Open `index.html` with a double click. There is nothing to install.

- `js/data.js`: the shop's name, the goods with their prices, the people and the usual costs.
- `css/style.css`: the colours are at the top.
- `js/app.js`: keeps the lines in this browser (`localStorage`) and adds them up. To use a real server, change `save` and the line that reads the book.

## How it is made

Plain HTML, CSS and JavaScript. No build step, no libraries. The charts are drawn as SVG and each has its numbers as a table or text. It works with the keyboard, on a phone, and without motion for people who ask for that.

Fonts: Anek Latin and Anek Bangla by Ek Type, SIL Open Font License, from Google Fonts.

The shop, the people and the phone numbers are made up. Nothing you write leaves your browser. MIT license. Website by [Sifat Ahmed](https://sifat.codes/).
