// The first start: from the box to the planes over your own house. The board has no touch and no keyboard: what has to be typed is
// typed on the site
const { figure, mark, list, title, next, names, cards } = require('../sheet.js');
const drawing = require('../drawing.js');
const typed = require('../typed.js');
const { box } = require('../parts.js');
const leaves = require('./leaves.js');

// the part of the panel DATA where one types, in the panel's millimetres
const S = 0.56;
const LINES = [['WIFI', 'OWL NEST'], ['PASSWORD', '\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022'], ['HOME', 'Trencin'], ['WATCH', '']];
const form = figure([-1, 1, 163, 112], S, `<svg x="4" y="2" width="154" height="100" viewBox="4 2 154 100">${drawing(__dirname, 'pics/bay-data.svg', -1, -1, 463, 111)}${typed(LINES, 34, 12.05, 82.2)}</svg>` + box('line', 4, 2, 154, 100, 2)
  + mark(2, 160.5, 40.4, 'start', 159.5, 38.1, 140, 38.1) + mark(3, 160.5, 52.4, 'start', 159.5, 50.1, 140, 50.1) + mark(4, 160.5, 64.5, 'start', 159.5, 62.2, 140, 62.2) + mark(5, 30.5, 111, 'middle', 30.5, 104.5, 30.5, 90));

const a = leaves(0.204, true);
const b = leaves(0.211, true);
const card = ([name, text]) => names(name, [['', text]]);

module.exports = {
  name: 'THE FIRST START',
  large: true,
  sheets: [
    cards([
      ['1. PLUG IT IN', 'A USB cable, one that carries data, from the board to a computer. Open fly.owlos.sk there in Chrome or Edge. From a phone it does not work.'],
      ['2. CONNECT', 'Press [CONNECT A DEVICE] on the site and choose the port in the window that comes up. Then choose the card of your board: 4.2\u2033 CrowPanel E-Paper.'],
      ['3. WRITE THE FIRMWARE', 'Tick Erase if the board is new, then press [FLASH]. This book is about version 0.19: if the site offers STABLE and BETA, take the one that says so. Leave the cable alone till it is done.'],
      ['4. THE FIRST PRINT', 'The paper turns black and white a few times. That is how it prints a new page. In some seconds the desk is there.'],
      ['5. NO WIFI YET', 'The planes you see are made up. The board has no keyboard, so you type on the site.'],
      ['6. THE PANEL DATA', 'Under the picture of your board on the site press [SETTINGS]. While there is no WiFi, this panel comes by itself. Later the key [DATA] brings it.'],
    ].map(card), 10)
    + next('The demo at the left, the panel DATA on the site, and what comes of it')
    + `<div class="beside row3">${a.leaf('demo', a.U(1, 40, 2))}${form}${a.leaf('radar', a.U(6, 40, 2))}</div>`
    + list([
      ['DEMO SKY', 'It stands in place of your town, and says that the planes are not real. At the foot stands why: here no WiFi is set.'],
      ['WIFI', 'Your network\u2019s name, written exactly as your phone has it. The radar hears 2.4 GHz only.'],
      ['PASSWORD', 'It goes over the cable into the board, and nowhere else.'],
      ['HOME', 'A town, a postcode, or two numbers: 48.9 18.1. If the wrong place comes, add the country: 10115, Germany.'],
      ['SEND', 'The words beside it say how it went.'],
      ['YOUR OWN SKY', 'Now your town is there, and at the foot who sends the planes. These are real.'],
    ], 3, 1, 10.2),
    title('Before it has a home, with one, and the way from the board to the site')
    + `<div class="beside row3">${b.leaf('desk-home', b.D(7, 187, 295))}${b.leaf('desk', b.D(8, 187, 295))}${b.leaf('about', b.U(9, 112, 75, 93, 75) + b.U(10, 318, 24))}</div>`
    + list([
      ['SET HOME', 'A new radar looks at the harbour of New York. These words stay on the desk till it has a home of its own.'],
      ['ALL OK', 'It has, and everybody it asked has answered: the chapter THE DESK.'],
      ['THE NEWEST ONE', 'Hold MENU for a second: which version it is, and whether the site has a newer one.'],
      ['THE SITE', 'Point the camera of your phone at it, here or on the paper.'],
    ], 4, 7, 10.2)
    + cards([
      ['THAT IS ALL', 'The radar needs the computer no more. Any USB charger will do. When it is switched on again, it opens the window it was on.'],
      ['NO PORT IN THE LIST', 'Try another cable, many only charge. On Windows the driver of the CH340 may be missing. It will not begin to write? Hold BOOT at the back while you plug the cable in.'],
      ['ANOTHER HOME, ANOTHER WIFI', 'The same way: on the site, [DATA]. The old network is not forgotten. The radar keeps five of them and joins the one it finds.'],
      ['WHO LEARNS WHERE YOU LIVE', 'The server for planes hears a point rounded to about a kilometre, the one for the weather to about ten. No name, no address. What you type at HOME goes to OpenStreetMap, to be found.'],
      ['THE PASSWORD', 'It stays in the board, and the radar never shows it again. Give the board away one day? Flash it with Erase first.'],
      ['THE CODE IS NOT READ', 'On the paper it is white on black, and not every phone likes that. Then type the address: fly.owlos.sk'],
    ].map(card), 10),
  ],
  more: '.row3 { gap: 0; align-items: center; }\n',
};
