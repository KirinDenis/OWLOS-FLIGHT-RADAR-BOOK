// The first start: from the box to the planes over your own house. There is no keyboard on a glass so small: what has to be typed
// is typed on the site
const { figure, mark, list, title, next, names, cards } = require('../sheet.js');
const drawing = require('../drawing.js');
const typed = require('../typed.js');
const { box } = require('../parts.js');
const screen = require('./screen.js');

const K = 0.288;
const disc = (name, marks) => figure([-13, -4, 253, 264], K, screen(name, 1 / K) + marks);
const L = (n, y, x, ...p) => mark(n, -5, y + 4.6, 'end', -3, y, x, y, ...p);
const D = (n, x, y, ...p) => mark(n, x, 262, 'middle', x, 249, x, y, ...p);
const R = (n, y, x, ...p) => mark(n, 243, y + 4.6, 'start', 241, y, x, y, ...p);

// the part of the panel DATA where one types, in the panel's millimetres
const S = 0.6;
const LINES = [['WIFI', 'OWL NEST'], ['PASSWORD', '\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022'], ['HOME', 'Trencin'], ['WATCH', '']];
const form = figure([-1, 1, 163, 112], S, `<svg x="4" y="2" width="154" height="100" viewBox="4 2 154 100">${drawing(__dirname, 'pics/bay-data.svg', -1, -1, 463, 111)}${typed(LINES, 34, 12.05, 82.2)}</svg>` + box('line', 4, 2, 154, 100, 2)
  + mark(2, 160.5, 40.4, 'start', 159.5, 38.1, 140, 38.1) + mark(3, 160.5, 52.4, 'start', 159.5, 50.1, 140, 50.1) + mark(4, 160.5, 64.5, 'start', 159.5, 62.2, 140, 62.2) + mark(5, 30.5, 111, 'middle', 30.5, 104.5, 30.5, 90));

const card = ([a, b]) => names(a, [['', b]]);

module.exports = {
  name: 'THE FIRST START',
  large: true,
  sheets: [
    cards([
      ['1. PLUG IT IN', 'A USB cable, one that carries data, from the board to a computer. Open fly.owlos.sk there in Chrome or Edge. From a phone it does not work.'],
      ['2. CONNECT', 'Press [CONNECT A DEVICE] on the site and choose the port in the window that comes up. Then choose your board from the cards, one of the three that are called round.'],
      ['3. WRITE THE FIRMWARE', 'Tick Erase if the board is new, then press [FLASH]. This book is about version 0.19: if the site offers STABLE and BETA, take the one that says so. Leave the cable alone till it is done.'],
      ['4. FIVE CROSSES', 'Lay a finger on each and hold it for a second: the chapter THE TOUCH. Then the radar is there.'],
      ['5. NO WIFI YET', 'The planes you see are made up, and a card says DEMO. This glass is too small for a keyboard, so you type on the site.'],
      ['6. THE PANEL DATA', 'Under the picture of your board on the site press [SETTINGS]. While there is no WiFi, this panel comes by itself. Later the key [DATA] brings it.'],
    ].map(card), 10)
    + next('The demo at the left, the panel DATA on the site, and what comes of it')
    + `<div class="beside row3">${disc('demo', D(1, 104, 200))}${form}${disc('radar', D(6, 100, 195))}</div>`
    + list([
      ['DEMO', 'Says why the planes are not real: here because no WiFi is set.'],
      ['WIFI', 'Your network\u2019s name, written exactly as your phone has it. The radar hears 2.4 GHz only.'],
      ['PASSWORD', 'It goes over the cable into the board, and nowhere else.'],
      ['HOME', 'A town, a postcode, or two numbers: 48.9 18.1. If the wrong place comes, add the country: 10115, Germany.'],
      ['SEND', 'The words beside it say how it went.'],
      ['YOUR OWN SKY', 'In some seconds the card is gone, and under home stands your town. These planes are real.'],
    ], 3, 1, 10.2),
    title('Before it has a home, and the way from the board to the site')
    + `<div class="beside row3">${disc('desk-home', L(7, 65, 28))}${disc('desk', L(8, 65, 34))}${disc('about', R(9, 161, 165) + L(10, 100, 68))}</div>`
    + list([
      ['SET HOME', 'A new radar looks at the harbour of New York. These words stay on the desk till it has a home of its own.'],
      ['ALL OK', 'It has. Tap a dial, and that window opens: the chapter THE DESK.'],
      ['THE NEWEST ONE', 'The gear, DATA, the last row, ABOUT: which version it is, and whether the site has a newer one.'],
      ['THE SITE', 'Point the camera of your phone at it, here or on the radar. It is the same code.'],
    ], 4, 7, 10.2)
    + cards([
      ['THAT IS ALL', 'The radar needs the computer no more. Any USB charger will do. When it is switched on again, it opens the window it was on.'],
      ['NO PORT IN THE LIST', 'Try another cable, many only charge. On Windows the driver of the CH340 may be missing. It will not begin to write? Hold BOOT while you plug the cable in.'],
      ['ANOTHER HOME, ANOTHER WIFI', 'The same way: on the site, [DATA]. The old network is not forgotten. The radar keeps five of them and joins the one it finds.'],
      ['WHO LEARNS WHERE YOU LIVE', 'The server for planes hears a point rounded to about a kilometre, the one for the weather to about ten. No name, no address. What you type at HOME goes to OpenStreetMap, to be found.'],
      ['THE PASSWORD', 'It stays in the board, and the radar never shows it again. Give the board away one day? Flash it with Erase first.'],
      ['THE SAME ON ALL THREE', 'The three round boards have the same windows and the same hands. Where one of them differs, this book says so.'],
    ].map(card), 10),
  ],
  more: '.row3 { gap: 0; align-items: center; }\n',
};
