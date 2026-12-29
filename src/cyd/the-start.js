// The first start: from the box to the planes over your own house
const { figure, mark, list, title, next, names } = require('../sheet.js');
const screen = require('./screen.js');

const K = 0.2535;
const MM = 1 / K;
// three pictures in a row, each 320 by 240 points, with room for numbers at the left, the right and under it
const one = (name, marks, top = -4) => figure([-14, top, 334, 262], K, screen(1, name, MM) + marks);
const L = (n, y, x) => mark(n, -6, y + 5, 'end', -5, y, x, y);
const R = (n, y, x) => mark(n, 326, y + 5, 'start', 325, y, x, y);
const U = (n, x, y, ...p) => mark(n, x, -10, 'middle', x, -8, x, y, ...p);
const D = (n, x, y) => mark(n, x, 260, 'middle', x, 247, x, y);

const flash = [
  ['1. PLUG IT IN', 'A USB cable, one that carries data, from the board to a computer. Open fly.owlos.sk there in Chrome or Edge. From a phone it does not work.'],
  ['2. CONNECT', 'Press [CONNECT A DEVICE] on the site and choose the port in the window that comes up. Then choose your board from the cards: the name printed on its back is on its card.'],
  ['3. WRITE THE FIRMWARE', 'Tick Erase if the board is new, then press [FLASH]. This book is about version 0.19: if the site offers STABLE and BETA, take the one that says so. Leave the cable alone till it is done.'],
  ['4. LOOK AT THE COLOURS', 'Wrong colours, or everything in a mirror? Press BOOT in the first seconds: the chapter THE SCREEN.'],
  ['5. FIVE CROSSES', 'Press each one in its middle: the chapter THE TOUCH. Then the desk is there.'],
  ['6. NO WIFI YET', 'Open RADAR. The planes you see are made up, and a card says DEMO. From here on the pictures lead you.'],
];
const card = ([a, b]) => names(a, [['', b]]);

module.exports = {
  name: 'THE FIRST START',
  large: true,
  sheets: [
    `<div class="cards" style="font-size: 10pt; margin-top: 3mm">${flash.map(card).join('')}</div>`
    + next('The demo, your network, its password')
    + `<div class="beside row3">${one('demo', D(1, 130, 197))}${one('wifi', L(2, 34, 13) + D(3, 80, 236) + R(4, 66, 308))}${one('wifi-keys', L(5, 181, 5) + D(6, 55, 236) + D(7, 262, 236) + R(8, 181, 316))}</div>`
    + list([
      ['SET UP WIFI', 'Tap it, and the radar looks for the networks round it.'],
      ['HOW LOUD', 'More bars, a better signal. Tap the name of your own network.'],
      ['LOOK AGAIN', 'Yours is not there? Listen once more. The radar hears 2.4 GHz only.'],
      ['A LOCK', 'It asks for a password. OPEN does not and is joined at once. JOINED is the one you are on.'],
      ['ABC', 'One capital letter.'],
      ['SHOW', 'You type in dots. This shows the letters.'],
      ['JOIN', 'Joins, and remembers the network. The radar keeps five of them.'],
      ['#+=', 'The other signs. DEL over it takes the last one away.'],
    ], 4, 1, 9.6),
    title('Your home, and the way to the site')
    + `<div class="beside row3">${one('desk-home', D(9, 160, 235), -18)}${one('home-keys', U(10, 270, 36) + D(11, 262, 236), -18)}${one('about', U(12, 92, 50, 74, 54) + U(13, 200, 32), -18)}</div>`
    + list([
      ['SET HOME', 'On the 3.5\u2033 SET YOUR HOME. A new radar looks at the harbour of New York. Tap these words on the desk.'],
      ['WHERE YOU LIVE', 'A town, a postcode, or latitude and longitude: 48.9 18.1. A postcode of another country goes with its name: 10115, Germany. The space is behind #+=.'],
      ['FIND', 'In a moment the planes over you are there.'],
      ['ABOUT', 'The gear, DATA, the last row. Which version it is, and whether the site has a newer one.'],
      ['THE SITE', 'Point the camera of your phone at it, here or on the radar. It is the same code.'],
    ], 3, 9, 10)
    + '<div class="cards" style="font-size: 10pt">' + [
      ['THAT IS ALL', 'The radar needs the computer no more. Any USB charger will do. When it is switched on again, it opens the window it was on.'],
      ['NO PORT IN THE LIST', 'Try another cable, many only charge. On Windows the driver of the CH340 may be missing. It will not connect? Hold BOOT while you plug the cable in.'],
      ['ANOTHER HOME, ANOTHER WIFI', 'The gear, DATA: the rows HOME and WIFI, [CHANGE]. The old network is not forgotten.'],
      ['WHO LEARNS WHERE YOU LIVE', 'The servers for planes and ships hear a point rounded to about a kilometre, the one for the weather to about ten. No name, no address. What you type for FIND goes to OpenStreetMap, to be found.'],
      ['THE PASSWORD', 'It goes into the board and stays there. The radar never shows it again. Give the board away one day? Flash it with Erase first.'],
      ['FROM THE SITE', 'WiFi and home can be sent from fly.owlos.sk too, over the cable, if you would rather type on a real keyboard.'],
    ].map(card).join('') + '</div>',
  ],
  more: '.row3 { gap: 0; }\n',
};
