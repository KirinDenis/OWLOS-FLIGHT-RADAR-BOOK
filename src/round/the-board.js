// Which of the three it is, and what is where on its back
const { figure, mark, size, list, title, names, cards } = require('../sheet.js');
const { path } = require('../parts.js');
const { BOARDS } = require('./board.js');
const screen = require('./screen.js');

const at = (x, y, inside) => `<g transform="translate(${x} ${y})">${inside}</g>`;
const { elecrow: A, s012: B, waveshare: C } = BOARDS;

/* --- sheet one: the three from the front, 1.6 times as large as they are --- */

const F = 1.62;
const px = 240 / 32.4 / F;                             // points of the screen to a millimetre of the paper
const X = [26, 80, 134];
const wide = (x0, x1, y, text) => size('x', x0, x1, 24.4, text, F, [[x0, y, 25.2], [x1, y, 25.2]]);
const high = (y0, y1, x, text, from) => size('y', y0, y1, x, text, F, [[y0, from, x + 0.8], [y1, from, x + 0.8]]);
// the glass and its picture: how large they are across
const fronts = figure([0, -21.6, 163.5, 25.6], F,
  at(X[0], 0, A.front(screen('desk', px)) + A.usb + wide(-21.05, 21.05, 2, '42.1') + mark(1, -24, -15.8, 'end', -23.4, -16.4, -14.9, -14.9) + mark(2, -24, 18, 'end', -23.4, 17.4, -11.6, 11.4))
  + at(X[1], 0, B.front(screen('radar', px)) + B.usb + wide(-18.5, 20.1, 2, '38.5') + high(-18.5, 18.5, 23.4, '37', 1) + mark(3, 21.4, -12.6, 'middle', 21, -12, 18.8, -7))
  + at(X[2], 0, C.front(screen('weather', px)) + wide(-19.25, 21, 2, '40.4') + high(-19.25, 19.25, 23.4, '38.5', 1) + mark(3, 21.4, -10.6, 'middle', 21, -10, 19.8, -4.6)));

const one = title('The three of them from the front, larger than they are. The sizes are millimetres') + fronts + `<div class="under">${[
  ['CROWPANEL 1.28\u2033', [['', 'By Elecrow. An ESP32-C3, a round glass, the board hidden behind it. The site calls it 1.28\u2033 round. The CrowPanel with a metal ring that turns, the Rotary Display, is another board: this firmware is not for it.']]],
  ['ESP32-2424S012C', [['', 'So it is printed on its back. An ESP32-C3 too. The C at the end means that the glass feels a finger. On the site: 1.28\u2033 round ESP32-2424S012C.']]],
  ['ESP32-S3-Touch-LCD-1.28', [['', 'By Waveshare, printed on its back. An ESP32-S3, a larger chip. The one with no Touch in its name has the screen on other pins, this firmware is not for it. On the site: 1.28\u2033 round Waveshare.']]],
].map(([a, b]) => names(a, b)).join('')}</div>`
  + cards([
    names('ON THE DRAWING', [['1  THE GLASS', 'Black at its edge, as it should be.'], ['2  THE PICTURE', 'A circle 32.4 mm wide, 240 points across, on all three.'], ['3  THE TAIL', 'The board is a little longer here than the glass is wide.']]),
    names('WHICH WAY IS UP', [['', 'On the CrowPanel the cable comes out at the bottom. On the other two it should be at the right: that is worked out from their wiring. FLIPPED in the settings turns the picture over by half a turn.']]),
    names('WHAT THEY HAVE NOT', [['', 'The CrowPanel\u2019s light is on or off, so it has no BACKLIGHT and no NIGHT among its settings. The other two have both. None of the three has a coloured lamp: here the rim of the glass lights instead.']]),
    names('HOW SURE WE ARE', [['', 'The CrowPanel stands on our table. The 2424S012C was brought in by one of the radar\u2019s users, on whose table it works. The Waveshare has not been tried by us: if you have one, tell us how it does. The drawings follow the makers\u2019 sizes and pictures.']]),
  ], 9.6);

/* --- sheet two: the backs, the same number for the same thing on each --- */

const K = 1.76;
// a number and its leader: level with it at a side, else over or under its end
const n = (k, x, y, ...p) => mark(k, x, y + (p[1] === y ? 0.8 : 0), p[1] !== y ? 'middle' : p[0] > x ? 'end' : 'start', ...p);
const X2 = [25.6, 76.6, 125.4];
const backs = figure([-0.5, -26.6, 150, 26.6], K,
  at(X2[0], 0, A.back() + n(1, 0.5, 26.4, 0.5, 24, 0.5, 18) + n(2, -2.4, -24.8, -2.4, -24.2, -2.4, -13.2) + n(3, 5.1, -24.8, 5.1, -24.2, 5.1, -13.4) + n(4, -4.6, 26.4, -4.6, 24, -4.6, 2.4)
    + n(5, -15.8, 22.6, -15.1, 20.4, -10.4, 13.2) + n(6, -24.1, -2.6, -23.6, -2.6, -20.8, -2.6) + n(7, 24.6, 8, 24, 8, 15, 8) + n(8, 17.8, -19.600, 17.3, -18.800, 12.6, -12.8) + n(9, 1.3, -24.8, 1.3, -24.2, 1.300, -17.6)
    + n(10, 24.6, -3, 24, -3, 17.6, -3) + n(11, -21.4, -14.8, -20.900, -14, -15.4, -6.6) + n(12, -14.8, -20.8, -14.3, -20, -10, -14.6))
  + at(X2[1], 0, B.back() + n(1, 2.7, 26.4, 2.7, 24, 2.7, 20.1) + n(2, 21.8, -9.5, 21.2, -9.5, 12.8, -9.5) + n(3, -21.8, -9.4, -21.2, -9.4, -13.600, -9.4) + n(4, -4.4, -24.8, -4.4, -24.2, -4.4, -16.8) + n(5, 0.6, -24.8, 0.6, -24.2, 0, -16.4)
    + n(6, -4.2, 26.4, -4.2, 24, -4.2, 16.9) + n(7, 21, 16.6, 20, 14.6, 14.4, 9.8) + n(13, 21.8, 0, 21.2, 0, 19, 0) + n(14, -20, 18, -19, 16, -13.4, 11.8))
  + at(X2[2], 0, C.back() + n(1, 0, 26.4, 0, 24, 0, 20.8) + n(2, -22, -10.9, -21.400, -10.9, -12.4, -10.9) + n(3, 22, -10.9, 21.4, -10.9, 12.4, -10.9) + n(4, -22, -3.2, -21.4, -3.2, -14.7, -3.2)
    + n(5, -22, 13, -21, 11.4, -14.3, 8.8) + n(7, 22, 0, 21.4, 0, 16.7, 0) + n(15, 11.4, -21.4, 10.900, -20.600, 7, -12.6) + n(16, 22, -5.4, 21.4, -5.400, 11.2, -5.4)));

const two = title('From behind: CrowPanel, 2424S012C, Waveshare. The same number is the same thing') + backs + list([
  ['USB-C', 'Feeds the board, and the site talks through it.'],
  ['BOOT', 'The one button the radar uses: the chapter THE TOUCH.'],
  ['RESET', 'Or RST. Starts the radar again. All settings stay.'],
  ['CHIP', 'The computer and the WiFi.'],
  ['AERIAL', 'Keep metal away from it. On the 2424S012C it is a socket, with an aerial on a wire.'],
  ['THE GLASS\u2019S RIBBON', 'On the Waveshare it goes in through the window in the middle. Do not pull at it.'],
  ['BATTERY', 'One lithium cell of 3.7 V. Look first which pin is plus.'],
  ['A THIRD BUTTON', 'The radar does not use it.'],
  ['A SOCKET FOR A KNOB', 'Nor this.'],
  ['A COIN CELL', 'For the CrowPanel\u2019s own clock. The radar takes the time from the network.'],
  ['BUZZER', 'The radar makes no sound.'],
  ['MOTOR', 'And it does not shake.'],
  ['SWITCH', 'For the battery.'],
  ['SERIAL LINE', 'And power, for those who add something.'],
  ['PINS', 'The same.'],
  ['MOTION', 'It feels which way the board is held. The radar does not ask it.'],
], 4, 1, 9.8) + cards([
  names('THE CABLE', [['', 'It must carry data, not only power. If the board stays dark on a cable with USB-C at both ends, take one with the wide plug at the computer.']]),
  names('AN AERIAL OF ITS OWN', [['', 'The 2424S012C has none on the board. Without the one on a wire in socket 5 it hears no WiFi.']]),
  names('ON A BATTERY', [['', 'The radar never sleeps, its screen and its WiFi are on all the time. A small cell lasts for hours, not for days.']]),
], 9.6);

module.exports = {
  name: 'THE BOARD',
  large: true,
  sheets: [one, two],
  more: `.under { display: flex; justify-content: space-between; margin-top: 2mm; font-size: 9.4pt; } .under .card { width: 83mm; margin-bottom: 0; }
`,
};
