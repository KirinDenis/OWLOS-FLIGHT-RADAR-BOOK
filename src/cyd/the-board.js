// Which of the three it is, and what is where on its back
const { figure, mark, size, list, title, names } = require('../sheet.js');
const { BOARDS, front, back28, back32, back35, path } = require('./board.js');
const { desk28, desk35 } = require('./glass.js');

const [A, B, C] = [BOARDS[35], BOARDS[32], BOARDS[28]];
const at = (x, y, inside) => `<g transform="translate(${x} ${y})">${inside}</g>`;

/* --- sheet one: the fronts, one millimetre to a millimetre --- */

const face = (b, drawn, h) => front(b, drawn(960 / b.front.picture[2]), [960, h]);
const sizes = (b, w, h) => size('x', 0, b.w, b.h + 5, w, 1, [[0, b.h - 4, b.h + 6.4], [b.w, b.h - 4, b.h + 6.4]]) + size('y', 0, b.h, b.w + 5, h, 1, [[0, b.w - 4, b.w + 6.4], [b.h, b.w - 4, b.w + 6.4]]);
const RIGHT = 265 - B.w - 12;
const upper = figure([-1.5, -9, 263.5, 62.4], 1, face(A, desk35, 640) + sizes(A, 'about 101', '55') + mark(1, 97.7, -4, 'middle', 97.7, -2.6, 97.7, 9) + mark(2, 109.6, 43.6, 'start', 108.4, 42.3, 98.9, 42.3)
  + at(RIGHT, 0, face(B, desk28, 720) + sizes(B, '93.7', '55') + mark(1, 89.8, -4, 'middle', 89.8, -2.6, 89.8, 8.9) + mark(2, 101.8, 44, 'start', 100.6, 42.7, 91.3, 42.7)));
// a ruler, to see whether the paper came out in its true size
const ruler = (y) => path('line', `M0 ${y}H80`) + Array.from({ length: 81 }, (_, i) => path(i % 10 ? 'thin' : 'line', `M${i} ${y}v${i % 10 ? (i % 5 ? 1.6 : 2.4) : 3.4}`)).join('') + Array.from({ length: 9 }, (_, i) => `<text class="size" x="${i * 10}" y="${y + 6.6}" text-anchor="middle">${i * 10}</text>`).join('');
const lower = figure([-1.5, -2, C.w + 12, 70], 1, face(C, desk28, 720) + sizes(C, '86', '50') + mark(2, 94, 12.2, 'start', 92.8, 10.9, 83.1, 10.9) + ruler(61));

const one = title('The three of them from the front, in their true size, millimetres') + upper + `<div class="under"><div style="width: ${A.w}mm">${
  names('3.5\u2033', [['ESP32-3248S035', 'is printed on its back, with an R or a C after it, or E32R35T. The screen is 480 by 320 points. The site calls it 3.5\u2033 CYD.']])}</div><div style="width: ${B.w + 10.5}mm">${
  names('3.2\u2033', [['ESP32-2432S032', 'is printed on its back, with R, C or N after it. The screen is 320 by 240 points. The site calls it 3.2\u2033 CYD.']])}</div></div>
<div class="beside low">${lower}<div class="which">${
  names('2.8\u2033', [['ESP32-2432S028', 'is printed on its back, with an R after it or without, or E32R28T. The screen is 320 by 240 points. The site calls it 2.8\u2033 CYD.']])
  + names('IS IT YOURS?', [['PRINT THIS PAGE', 'at 100 %, not \u201cfit to page\u201d, and lay the board on its drawing. The ruler tells whether the paper came out true.']])
  + names('BESIDE THE SCREEN', [['1  LIGHT', 'It flashes when a plane you wait for comes, or a storm. On the 2.8\u2033 it is at the back.'], ['2  LIGHT SENSOR', 'The radar does not use it.']])
  + names('WHERE THE DRAWINGS COME FROM', [['', 'The 2.8\u2033 and the 3.2\u2033 are drawn by their maker\u2019s sizes, the 3.5\u2033 is measured on photographs. The 3.2\u2033 has never been on our table. The E32R28T and the E32R35T are another maker\u2019s: the same radar, but their sockets are in other places.']])}</div></div>`;

/* --- sheet two: the backs, the same number for the same thing on each --- */

const S = 1.1;
const L = (n, y, x1 = -1) => mark(n, -6.4, y + 1.2, 'end', -5.4, y, x1, y);
const U = (n, x, y1) => mark(n, x, -4.6, 'middle', x, -3.4, x, y1);
const D = (n, x, h, y1) => mark(n, x, h + 6.8, 'middle', x, h + 3, x, y1);
const X2 = 265 / S - B.w - 2 - 10;
const pair = figure([-10, -9, 265 / S - 10, 62.4], S, back35()
    + L(1, 38.6, -1.5) + U(2, 79.7, 0.8) + U(3, 84.3, 0.8) + D(4, 49.4, 55, 55.2) + U(5, 91.8, 18.5) + U(6, 57, 0.4) + D(7, 66, 55, 54.8) + D(8, 84.8, 55, 54.8) + L(9, 15.3, 0.4) + D(11, 37.3, 55, 36.8)
  + at(X2, 0, back32(true)
    + L(1, 27.2, -1.2) + U(2, 75.5, 0.6) + U(3, 80.3, 0.6) + D(4, 56.4, 55, 55.2) + U(5, 83.5, 18.5) + U(6, 54, 0.4) + D(7, 39.3, 55, 54.8) + D(8, 78.7, 55, 54.8) + L(9, 13.6, 0.4) + D(11, 29.2, 55, 50.4) + U(12, 11.8, 0.4) + U(13, 24.8, -1.4) + D(14, 15, 55, 50.2)));
const third = figure([-10, -9, C.w + 1, 59], S, back28('micro')
    + L(1, 35, -1.5) + U(2, 72.9, 0.8) + U(3, 77.6, 0.8) + D(4, 39.4, 50, 50.2) + U(5, 69.6, 16.5) + U(6, 29.1, 0.6) + D(7, 55.8, 50, 49.8) + D(8, 71.2, 50, 49.8) + L(9, 16.6, 0.4) + mark(10, 49.6, 56.8, 'middle', 49.6, 53, 49.6, 38, 53.8, 38));

const two = title('From behind: the 3.5\u2033 and the 3.2\u2033') + pair + `<div class="beside">${`<div class="third">${title('From behind: the 2.8\u2033')}${third}</div>`}${list([
  ['USB', 'Feeds the board, and the site talks through it. Micro USB or USB-C; some boards have both.'],
  ['BOOT', 'The one button the radar uses: see the next page.'],
  ['RST', 'Starts the radar again. All settings stay.'],
  ['CARD', 'For a microSD card. The radar needs none.'],
  ['CHIP', 'ESP32: the computer and the WiFi. Its end with the zigzag is the aerial: keep metal away from it.'],
  ['SPEAK', 'For a small speaker. The radar makes no sound.'],
  ['CN1', 'Pins for those who add something.'],
  ['P3', 'The same.'],
  ['P1', 'Power and the serial line, the same one as in the USB.'],
  ['LIGHT', 'On the 2.8\u2033 only. The other two have it at the front.'],
  ['TOUCH SOCKET', 'Empty: you press on this screen. A ribbon in it: you touch it, as on a phone.'],
  ['BATTERY', 'The 3.2\u2033 only. One lithium cell of 3.7 V: look first which pin is plus.'],
  ['SWITCH', 'For the battery.'],
  ['TOUCH RIBBON', 'With a small chip on it. A 3.5\u2033 can have it too, a 3.2\u2033 can be without.'],
], 2)}</div>`;

module.exports = {
  name: 'THE BOARD',
  sheets: [one, two],
  more: `.under { display: flex; justify-content: space-between; margin-top: 1.4mm; } .low { margin-top: 2mm; gap: 9mm; } .which { columns: 2; column-gap: 7mm; padding-top: 1.4mm; flex: 1; } .which .card { margin-bottom: 3.4mm; }
.third .fig { margin: 0; }
`,
};
