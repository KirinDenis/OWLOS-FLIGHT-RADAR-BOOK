// One name, several screens: how to see which one is there, and how to tell the radar
const { figure, mark, title, next, row, names, cards } = require('../sheet.js');
const { BOARDS, front, micro, typec, box, ring, path } = require('./board.js');
const { card, desk28 } = require('./glass.js');

/* --- what may be seen: the screen of the 2.8", dark as it is --- */

const W = 57.6;
const H = 43.2;
const MM = 320 / W;
const seen = (inside, over = '') => figure([0, -7.5, W + 1, H + 0.5], 1, `<svg x="0" y="0" width="${W}" height="${H}" viewBox="0 0 320 240">${inside}</svg>${box('edge', 0, 0, W, H)}${over}`);
const dark = (inside) => `<rect class="ground" width="320" height="240"/><g class="dark">${inside}</g>`;
// a word over the picture, its line to what it is about
const word = (text, x, x1, y1) => `<text class="size" x="${x}" y="-3.4" text-anchor="middle">${text}</text><polyline class="lead" points="${x} -2.4 ${x} 0"/><polyline class="lead over" points="${x} 0 ${x} 4.4 ${x1} ${y1}"/>`;
const EAR = [26.6, 18.4];
const four = `<div class="sides seen">${[
  [seen(dark(card(MM)), word('orange', 19, ...EAR)), 'RIGHT.', 'The ground is dark, the letters are light, the owl has orange ears. There is nothing to do.'],
  [seen(card(MM, 'ILI9341 V2')), 'LIKE A NEGATIVE.', 'The ground is light, the lines on it are dark. On the 2.8\u2033 press [BOOT] once.'],
  [seen(dark(`<g transform="translate(0 240) scale(1 -1)">${card(MM)}</g>`)), 'AS IN WATER.', 'The letters stand on their heads. On the 2.8\u2033 press [BOOT] twice: after the first it looks worse still.'],
  [seen(dark(card(MM, 'ST7789 RGB')), word('blue', 19, ...EAR)), 'RED IS BLUE.', 'All can be read, but the ground is brown and the owl\u2019s ears are blue. On the 3.2\u2033 press [BOOT] once.'],
].map(([fig, name, text]) => `<div style="width: ${W + 1}mm">${fig}<b>${name}</b> ${text.replace(/\[([^\]]+)\]/g, '<kbd>$1</kbd>')}</div>`).join('')}</div>`;

/* --- the round of BOOT --- */

const kind = (x, y, name, sub, first) => box(first ? 'edge white' : 'line white', x - 11, y - 5.5, 22, 11, 1.2) + `<text class="silk" x="${x}" y="${y + (sub ? 0 : 1.4)}" font-size="3.6" text-anchor="middle">${name}</text>${sub ? `<text class="size" x="${x}" y="${y + 3.6}" style="font-size: calc(var(--mm) * 2.3)" text-anchor="middle">${sub}</text>` : ''}`;
const arrow = (d, x, y, deg) => path('line', d) + `<path class="solid" transform="translate(${x} ${y}) rotate(${deg})" d="M0 0L-3-1.100V1.100Z"/>`;
const T = (x, y, text, side = 'middle') => `<text class="size" x="${x}" y="${y}" text-anchor="${side}">${text}</text>`;
const round = figure([0, -3, 79, 33], 1, T(0, 0, '2.8\u2033', 'start') + kind(16, 8, 'V2', 'it starts so', true) + kind(63, 8, 'V1') + kind(39.5, 26, 'V3')
  + arrow('M27 8H51.6', 52, 8, 0) + arrow('M61 13.5C60 20 56 24.500 51 26', 50.6, 26.1, 166) + arrow('M28.4 26C22 25 18 20 17 14', 16.9, 13.6, -98) + T(39.5, 6.4, 'BOOT') + T(60.5, 24.6, 'BOOT', 'start') + T(18.4, 24.6, 'BOOT', 'end'));

/* --- the sockets at the left edge, a hint --- */

const edge = (x, sockets, name, sub) => `<g transform="translate(${x} 0)">${path('line white', 'M16 -4H3.4A3.4 3.4 0 0 0 0-0.600V24.6A3.4 3.4 0 0 0 3.4 28H16')}${path('thin', 'M16-4C14 0 18 4 16 8S14 16 16 20S18 25 16 28')}${ring('line white', 4, 0, 2.6)}${ring('line white', 4, 0, 1.6)}${ring('line white', 4, 24, 2.6)}${ring('line white', 4, 24, 1.6)}${sockets}</g><text class="silk" x="${x + 8}" y="33.4" font-size="3.3" text-anchor="middle">${name}</text>${T(x + 8, 37.4, sub)}`;
const hint = figure([-2, -5, 77, 38.5], 0.88, edge(0, micro(15), 'V1', 'micro USB') + edge(29, typec(12), 'V2', 'USB-C') + edge(58, typec(8.6) + micro(17.4), 'V3', 'both'));

/* --- where BOOT is, with the screen to you --- */

const c = BOARDS[28];
const S = 0.64;
const there = (x, name, n) => `<rect class="edge" x="${x}" y="${c.h - 8}" width="3.8" height="6.4" stroke-dasharray="1.2 1"/>${mark(name, x + 1.9 + n, c.h + 8, 'middle', x + 1.9 + n, c.h + 3.6, x + 1.9, c.h - 1.6)}`;
const corner = figure([-2, -1, c.w + 2, c.h + 9.6], S, front(c, desk28(960 / 57.6 / S), [960, 720]) + there(71, 'BOOT', -9) + there(75.7, 'RST', 7));

module.exports = {
  name: 'THE SCREEN',
  large: true,
  sheets: [
    title('One name on the board, several screens in the shops: what you may see after the first start') + four
    + `<div class="kindly">${[
      ['What each press of BOOT brings', round, 'The board cannot tell which screen it has: your eyes have to. Press until it is right, the third press brings you back to the first. The 3.2\u2033 has two, RGB and BGR, the 3.5\u2033 only one.'],
      ['The sockets of a 2.8\u2033: a hint, no more', hint, 'Mostly it is so, but makers change parts and keep the name. What you see is what counts.'],
      ['Where BOOT is, the screen to you', corner, 'With the USB at the left it is behind the lower right corner, on all three. [RST] beside it starts the radar again.'],
    ].map(([head, fig, text]) => `<div>${title(head)}${fig}<p>${text.replace(/\[([^\]]+)\]/g, '<kbd>$1</kbd>')}</p></div>`).join('')}</div>`
    + cards([
      names('WHEN', [['A NEW BOARD', 'first shows a cross to press. As long as the crosses are there, BOOT changes the screen.'], ['LATER', 'in the first 8 seconds after it gets power: the line on the little card runs out with them. Missed it? Press [RST] and try again.']]),
      names('IT REMEMBERS', [['EVERY PRESS', 'is kept at once, over a restart and over a new version. The name of the screen stands on the card, and for a moment after the press.'], ['FROM THE SITE', 'the same: on the dashboard, the plate BOARD, the switch KIND.']]),
      names('NOTHING OF THIS HELPS', [['STRIPES, HALF A PICTURE', 'or nothing but light: most likely it is another board. Read the name on its back and choose again on the site.'], ['ALL DARK', 'USB-C at both ends of the cable may not feed a CYD. Take one with the wide USB plug at the computer\u2019s end. On a board with two sockets try the other one too.']]),
    ], 9),
  ],
  more: `.fig .ground { fill: #000; stroke: none; } .fig .dark * { stroke: #fff; } .fig .dark .solid, .fig .dark .glass { fill: #fff; stroke: none; } .fig .dark .white, .fig .dark .paper { fill: #000; } .fig .dark .paper { stroke: none; }
.fig .over { stroke: #fff; } .seen { margin-top: 1mm; } .seen .fig { margin: 0 0 1.8mm; }
.kindly { display: grid; grid-template-columns: 79mm 79mm 79mm; justify-content: space-between; margin-top: 2mm; } .kindly > div { display: grid; grid-template-rows: auto 40mm auto; } .kindly .fig { margin: auto; align-self: center; } 
`,
};
