// The board itself: its glass and keys from the front, and what is where on its back
const { figure, mark, size, list, title, names, cards } = require('../sheet.js');
const { front, back, W, H, P, MENU, DIAL, EXIT } = require('./board.js');
const screen = require('./screen.js');

const F = 1.36;
const px = 400 / P.w / F;
const R = (n, y, x) => mark(n, W + 9, y + 1, 'start', W + 8.4, y, x, y);
const face = figure([-9.6, -4, W + 13, H + 9.4], F, front(screen('radar', px), px)
  + R(1, MENU, W + 1.5) + R(2, DIAL, W + 2.6) + R(3, EXIT, W + 1.5) + R(4, 12.6, P.x + P.w - 1.2) + mark(5, W + 9, 79.6, 'start', W + 8.4, 78.6, W + 5, 78.6, 78, 70.4)
  + size('x', 0, W, H + 7.4, '107', F, [[0, H + 1, H + 8.4], [W, H + 1, H + 8.4]]) + size('x', P.x, P.x + P.w, H + 3.4, '84.8', F, [[P.x, P.y + P.h + 1, H + 4.4], [P.x + P.w, P.y + P.h + 1, H + 4.4]])
  + size('y', 0, H, -7.4, '87', F, [[0, -1, -8.4], [H, -1, -8.4]]) + size('y', P.y, P.y + P.h, -3.4, '63.6', F, [[P.y, P.x - 1, -4.4], [P.y + P.h, P.x - 1, -4.4]]));

const one = title('The board from the front. The sizes are millimetres') + `<div class="beside">${face}<div class="right">${list([
  ['MENU', 'Back to the desk. Held: the page ABOUT.'],
  ['THE DIAL', 'Turned up or down with the thumb. It is a key as well: press it.'],
  ['EXIT', 'Lets go of what is picked. Nothing is picked? Back to the desk.'],
  ['THE STRIP', 'Beside each key stands what it does just now.'],
  ['THE PICTURE', '400 by 300 points in four inks: black, dark grey, light grey, white.'],
], 1, 1, 11)}${cards([
  names('PAPER, NOT A SCREEN', [['', 'What stands on it is printed, as on a page. It gives no light of its own: read it like a book, by day or under a lamp. And it stays there when the power is gone.']]),
  names('WHAT IT HAS NOT', [['', 'No touch, no colours, no light and no lamp. So there is no BACKLIGHT, no NIGHT and no LED among its settings.']]),
], 11)}</div></div>`
  + cards([
    names('WHICH BOARD IT IS', [['', 'The CrowPanel ESP32 4.2\u2033 E-Paper by Elecrow, with a dial and two keys. On the site its card says 4.2\u2033 CrowPanel E-Paper. This book is about no other paper.']]),
    names('BARE OR IN A CASE', [['', 'The drawing is of the bare board, white as it comes. In a case you see the paper, the keys and the sockets at the edges, all in the same places.']]),
    names('HOW SURE WE ARE', [['', 'Such a board stands on our table and has shown the radar for weeks. The drawings follow the maker\u2019s sizes and pictures.']]),
  ], 10.4);

/* --- the back --- */

const K = 1.36;
const n = (k, x, y, ...p) => mark(k, x, y + (p[1] === y ? 1 : 0), p[1] !== y ? 'middle' : p[0] > x ? 'end' : 'start', ...p);
const rear = figure([-8.4, -8, W + 8.4, H + 8], K, back()
  + n(1, W + 5, 64.2, W + 4.4, 64.2, W - 3, 64.2) + n(2, W + 5, 27, W + 4.4, 27, 98, 27) + n(3, W + 5, 43.6, W + 4.4, 43.6, 105, 43.6)
  + n(4, 69.9, -3.8, 69.9, -3.2, 69.9, 5.5) + n(5, 83.6, -3.8, 83.6, -3.2, 83.6, 5.5) + n(6, 57.8, -3.8, 57.8, -3.2, 57.8, 4.3) + n(7, 33.2, -3.8, 33.2, -3.2, 33.2, 4.4)
  + n(8, -5, MENU, -4.4, MENU, 1.4, MENU) + n(9, -5, DIAL, -4.4, DIAL, 1, DIAL) + n(10, -5, EXIT, -4.4, EXIT, 1.4, EXIT)
  + n(11, 28, H + 6.4, 28, H + 3.2, 28, 82) + n(12, 64, H + 6.4, 64, H + 3.2, 64, 81));

const two = title('The same board turned over like a page: now the keys are at the left') + `<div class="beside">${rear}<div class="right">${list([
  ['USB-C', 'Feeds the board, and the site talks through it.'],
  ['CHIP', 'The computer and the WiFi. The black end is the aerial: keep metal away from it.'],
  ['BATTERY', 'One lithium cell of 3.7 V. Look first which pin is plus.'],
  ['BOOT', 'Pressed: the next plane. Held for a second: the next range. It is needed only when the firmware does not go in.'],
  ['RESET', 'Starts the radar again. All settings stay.'],
  ['PWR', 'A small light: the board has power.'],
  ['PINS', 'For those who want to add something. The radar does not use them.'],
  ['MENU', 'The upper key.'],
  ['THE DIAL', 'Its edge comes out at the side, there you turn it.'],
  ['EXIT', 'The lower key.'],
  ['A CARD', 'The radar needs none.'],
  ['THE PAPER\u2019S RIBBON', 'Do not pull at it, do not bend it.'],
], 1, 1, 10.6)}</div></div>`
  + cards([
    names('THE CABLE', [['', 'It must carry data, not only power. If nothing happens on a cable with USB-C at both ends, take one with the wide plug at the computer.']]),
    names('ON A BATTERY', [['', 'The paper itself needs next to nothing. But the radar never sleeps, and its WiFi is on all the time: a small cell lasts for hours, not for days.']]),
    names('WHERE TO PUT IT', [['', 'Where there is light, but not in the sun all day long: that is not good for any paper of this kind. And not in the frost.']]),
  ], 10.4);

module.exports = {
  name: 'THE BOARD',
  large: true,
  sheets: [one, two],
  more: `.right { flex: 1; } .right ol { margin-top: 3mm; } .right .cards { columns: 1; margin-top: 3mm; }
`,
};
