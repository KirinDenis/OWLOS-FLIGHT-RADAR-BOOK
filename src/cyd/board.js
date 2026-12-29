// The three classic CYDs in millimetres: ESP32-2432S028 (2.8"), ESP32-2432S032 (3.2"), ESP32-3248S035 (3.5"). Drawn with the
// USB at the left, from the front and from the back. The sizes of the first two are their maker's; the third is measured off
// photographs, by the size of the chip on it.
const { box, ring, path, silk, times, bit, row, column, legs, diode, small3, socket } = require('../parts.js');

const HOLE = 1.6;

/* --- what they have in common --- */

const hole = (x, y) => ring('line white', x, y, 2.6) + ring('line white', x, y, HOLE);
const holes = ({ w, h, in: d }) => [[d, d], [w - d, d], [d, h - d], [w - d, h - d]].map(([x, y]) => hole(x, y)).join('');

// the chip lying, its aerial at the right: 25.5 by 18
const chip = (x, y) => times(14, (i) => path('thin', `M${x + 2.2 + i * 1.27} ${y - 0.9}v19.8`)) + times(10, (i) => path('thin', `M${x - 0.9} ${y + 3.2 + i * 1.27}h2`))
  + box('edge white', x, y, 25.5, 18, 0.3) + box('line', x + 0.9, y + 1, 17.6, 16, 0.6) + path('line', `M${x + 19.2} ${y}v18M${x + 24.4} ${y + 1.6}h-3.4v2.4h3.4v2.4h-3.4v2.4h3.4v2.4h-3.4v2.4h3.4v2.4h-3.4`)
  + silk(x + 9.7, y + 8.4, 2.8, 'ESP32') + silk(x + 9.7, y + 11.8, 1.9, 'WROOM-32');

// the two kinds of USB, their mouths to the left; y: the middle
const micro = (y) => path('edge white', `M-1 ${y - 3.6}H5.4V${y + 3.6}H-1L-1.500 ${y + 2.8}V${y - 2.8}Z`) + path('thin', `M-0.4 ${y - 3.4}v6.8M2 ${y - 1.9}h1.6v0.8h-1.6ZM2 ${y + 1.1}h1.6v0.8h-1.6Z`) + times(5, (i) => path('thin', `M5.4 ${y - 1.3 + i * 0.65}h1.3`));
const typec = (y) => box('edge white', -1.2, y - 4.5, 8, 9, 1.1) + path('thin', `M-0.4 ${y - 4.2}v8.4M2.2 ${y - 2.9}h2.4v1.1h-2.4ZM2.2 ${y + 1.8}h2.4v1.1h-2.4Z`) + times(8, (i) => path('thin', `M6.8 ${y - 2.8 + i * 0.8}h1.2`));

// a plug's socket at the upper edge, or at the lower one; x: its left end, n: pins
const plug = (x, y, w, n, up) => {
  const h = 4.8;
  const by = up ? y + h : y;
  return times(n, (i) => path('thin', `M${x + w / 2 + (i - (n - 1) / 2) * 1.25} ${by}v${up ? 1.6 : -1.6}`)) + box('line white', x, y, w, h, 0.3) + box('thin', x + 1.6, up ? y - 0.1 : y + 1.7, w - 3.2, 3.2, 0.2)
    + times(n, (i) => path('thin', `M${x + w / 2 + (i - (n - 1) / 2) * 1.25} ${up ? y + 0.4 : y + 2.2}v2.2`)) + box('thin', x + 0.4, up ? y + 1 : y + 1.6, 0.8, 2.2) + box('thin', x + w - 1.2, up ? y + 1 : y + 1.6, 0.8, 2.2);
};

const key = (x, y) => box('thin white', x + 1, y - 0.8, 1.8, 8) + box('line white', x, y, 3.8, 6.4, 0.3) + box('line white', x + 0.9, y + 1.3, 2, 3.8, 0.3);

// the card's slot, the card goes in from the lower edge, y
const card = (x, y) => times(8, (i) => box('thin white', x + 2.6 + i * 1.2, y - 16.2, 0.7, 1.5)) + [[-1.1, -13.4], [15.4, -13.4], [-1.1, -4], [15.4, -4]].map(([a, b]) => box('thin white', x + a, y + b, 1.3, 1.9, 0.2)).join('')
  + path('edge white', `M${x} ${y - 14.9}H${x + 15.6}V${y + 0.2}H${x + 9.400}L${x + 8.6} ${y - 0.5}H${x}Z`) + path('line', `M${x + 13.4} ${y - 0.6}v-4.6h1.2M${x + 1.2} ${y - 13.6}v4.6h1`) + path('thin', `M${x + 1} ${y - 1.6}h7.2`);

const light = (x, y) => box('line white', x, y, 5, 5, 0.3) + ring('line', x + 2.5, y + 2.5, 1.9) + [[1.9, 1.7], [2.5, 2.9], [3.2, 1.9]].map(([a, b]) => box('thin', x + a - 0.3, y + b - 0.3, 0.6, 0.6)).join('');
const eye = (x, y) => box('thin white', x, y, 3, 5.4) + box('line white', x + 0.3, y + 1.3, 2.4, 2.8) + path('thin', `M${x + 0.7} ${y + 2}h1.6v0.6h-1.6v0.6h1.6`);
const volts = (x, y) => box('thin white', x + 1, y - 1.2, 2.6, 1.4) + times(3, (i) => box('thin white', x + 0.2 + i * 1.6, y + 2.6, 0.9, 1.4)) + box('line white', x, y, 4.6, 2.7, 0.2);
const empty = (x, y) => times(4, (i) => path('thin', `M${x - 2} ${y + 0.6 + i * 1.25}h1.6M${x + 5.4} ${y + 0.6 + i * 1.25}h1.6`)) + `<rect class="thin" x="${x}" y="${y}" width="5" height="5" stroke-dasharray="0.6 0.6"/>`;
const signs = (x, y) => path('line', `M${x} ${y + 8}L${x + 4.8} ${y}L${x + 9.6} ${y + 8}Z`) + path('thin', `M${x + 3} ${y + 6.4}L${x + 6.8} ${y + 3.800}`) + ring('line', x - 6, y + 4, 4) + path('line', `M${x - 8.8} ${y + 1.2}l5.6 5.6`) + silk(x - 6, y + 5, 2.6, 'Pb');

/* --- the boards: w, h, how far in the holes are; front: where the screen's frame, its picture, the notch for the chip's
 * aerial, the light and the light sensor are --- */

const BOARDS = {
  28: {
    w: 86, h: 50, in: 4, inch: '2.8\u2033', name: 'ESP32-2432S028', width: '86', height: '50',
    front: { frame: [7.6, 70.8], picture: [17.9, 3.4, 57.6, 43.2], notch: [79.1, 15.6, 19.1], eye: [80.4, 8.2], sockets: [11.4, 18.6] },
  },
  32: {
    w: 93.7, h: 55, in: 3.5, inch: '3.2\u2033', usb: 'c', name: 'ESP32-2432S032', width: '93.7', height: '55',
    front: { frame: [8.6, 77.4], picture: [17.3, 3.1, 64.8, 48.6], notch: [86.7, 18.3, 18.4], light: [87.3, 8.9], eye: [88.6, 40], sockets: [23.2, 31.7] },
  },
  35: {
    w: 101.5, h: 55, in: 3.6, inch: '3.5\u2033', name: 'ESP32-3248S035', width: 'about 101', height: '55',
    front: { frame: [6.9, 87.2], picture: [17.1, 3, 73.4, 49], notch: [94.7, 18.3, 18.2], light: [95.2, 9], eye: [96.400, 39.7], sockets: [12.8, 19.8] },
  },
};

const plate = ({ w, h }) => box('edge white', 0, 0, w, h, 3.4);

// the board from the front. picture: what is on its screen, an svg's inside, W by H
function front(b, picture, [W, H]) {
  const { frame, picture: p, notch, light: led, eye: cds, sockets } = b.front;
  let s = sockets.map((y) => box('thin white', 1, y - 0.7, 2.2, 1.4, 0.7)).join('') + box('line', notch[0], notch[1], b.w - notch[0], notch[2]) + path('thin', `M${b.w - 1.4} ${notch[1] + 1.6}h-3.4v2.4h3.4v2.4h-3.4v2.4h3.4v2.4h-3.4v2.4h3.4v2.4h-3.4`);
  const usb = b.usb === 'c' ? [-1.2, 9] : [-1.4, 7.2];
  s = box('edge white', usb[0], (sockets[0] + sockets[1]) / 2 - usb[1] / 2, 4, usb[1], 0.8) + plate(b) + holes(b) + s + (led ? light(...led) : '') + eye(...cds);
  s += box('edge white', frame[0], 0.2, frame[1], b.h - 0.4, 0.3) + path('thin', `M${frame[0] + 1.7} 0.2V${b.h - 0.2}M${frame[0] + 3} 1.2H${frame[0] + frame[1] - 1}V${b.h - 1.2}H${frame[0] + 3}Z`);
  return `${s}${box('line white', ...p)}<svg x="${p[0]}" y="${p[1]}" width="${p[2]}" height="${p[3]}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${picture}</svg>`;
}

/* --- from behind --- */

// usb: which sockets it has, micro, c or both
function back28(usb = 'micro') {
  const b = BOARDS[28];
  let s = plate(b) + holes(b) + box('line', 79.4, 15.4, 6.6, 20.2);
  s += usb === 'both' ? typec(29.6) + micro(39.4) : usb === 'c' ? typec(35) : micro(35);
  s += socket(0.4, 11.4, 5.6, 10.4, 4, -1) + legs(17.2, 37.4, 4, 9.6, 8) + column(24.2, 38, 5, 1.9) + row(12.4, 40, 1, 1);
  s += volts(17.6, 14) + volts(17.6, 22.6) + column(15.2, 14.6, 2, 1.8, false) + column(24.4, 14.6, 2, 1.8, false) + column(15.2, 23.2, 2, 1.8, false) + column(24.4, 23.2, 2, 1.8, false) + diode(11.2, 21.4, 2, 4) + small3(11, 13) + times(3, (i) => ring('thin', 18.8 + i * 2.4, 31, 0.9));
  s += plug(24.5, 0.6, 9.2, 2, true) + silk(29.1, 9.2, 1.7, 'SPEAK') + row(36.4, 4.6, 6, 1.7) + legs(47.4, 2.8, 4.6, 4.6, 4, false) + small3(20, 4.6);
  s += silk(35.6, 13, 2.4, b.name) + signs(37.2, 14.8) + empty(49.4, 23.4) + row(37.6, 31.6, 4, 1.8);
  s += legs(62.4, 3.8, 5.6, 4.6, 8, false) + key(71, 1.6) + key(75.700, 1.6) + silk(72.9, 11, 1.5, 'BOOT') + silk(77.8, 11, 1.5, 'RST') + column(81.8, 9.4, 3, 1.8);
  s += card(31.6, 50) + light(53.8, 35.4) + plug(51, 45, 9.6, 4, false) + plug(66.4, 45, 9.6, 4, false) + row(67.4, 39.8, 5, 1.8) + silk(63.5, 46.8, 1.5, 'CN1') + silk(64.8, 49.2, 1.5, 'P3');
  return s + chip(60, 16.5);
}

// touch: true, the one with touch as a phone's, its ribbon and its chip seen
function back32(touch = true) {
  const b = BOARDS[32];
  let s = plate(b) + holes(b) + box('line', 87, 18, 6.7, 18.8) + typec(27.2);
  s += plug(7.2, 0.4, 9.2, 2, true) + legs(16.800, 2, 4.6, 4.8, 4, false) + box('line white', 22.7, 0, 4.4, 2.6, 0.2) + box('line white', 24, -1.4, 1.6, 1.5) + socket(0.4, 8.4, 5.4, 10.4, 4, -1);
  s += box('line white', 16.2, 10.4, 3.6, 3, 0.4) + column(12.2, 9.4, 5, 1.9) + volts(22.6, 9.2) + volts(20.8, 15.6) + legs(14.8, 22.800, 5, 9.4, 8) + diode(9.8, 20.2, 3.6, 2) + column(24.4, 22.4, 4, 2.2) + column(24.4, 33, 2, 2);
  s += row(28.4, 4.4, 7, 1.7) + legs(41, 2.2, 4.6, 4.8, 4, false) + plug(49.4, 0.4, 9.2, 2, true) + silk(54, 9.2, 1.7, 'SPEAK', 'middle', 180);
  // the screen's own ribbon comes through the board
  s += box('line', 30.7, 14.2, 3, 26.4, 1.5) + box('line white', 31.6, 17, 10.4, 20.6) + times(24, (i) => path('thin', `M31.6 ${17.8 + i * 0.83}h10.4`)) + box('edge white', 41.8, 14.4, 5, 26, 0.3) + path('thin', 'M43.4 17v20.8') + times(25, (i) => path('thin', `M46.8 ${17.2 + i * 0.83}h1.4`));
  s += silk(59.2, 15.4, 2.2, b.name, 'middle', 180) + `<g transform="translate(57.4 22.4) rotate(180) scale(0.62)" style="--mm: 1.6px">${signs(1.6, 0)}</g>` + empty(56, 25);
  s += legs(66, 2.6, 5.4, 4.6, 8, false).replace(/line white/g, 'thin white') + key(73.6, 1.4) + key(78.4, 1.4) + silk(74.9, 11.2, 1.5, 'BOOT', 'middle', 90) + silk(79.7, 11, 1.5, 'RST', 'middle', 90) + column(84.8, 4, 4, 1.8);
  s += box('line', 8.2, 32.6, 3, 19, 1.5) + box('line white', 26, 42.2, 6.4, 8.2, 0.3) + box('thin', 26.6, 43, 2.4, 6.6) + times(6, (i) => path('thin', `M32.4 ${44 + i * 0.9}h1`)) + silk(34.6, 46.3, 1.5, 'TP-C', 'middle', 90);
  if (touch) {
    s += path('line white', 'M9 37.8H20.4C22 37.800 21.8 44.4 23.4 44.4H27.4V47.8H23.4C21.8 47.800 22 50.2 20.4 50.2H9Z') + box('line white', 10.800, 40.6, 6.8, 6.6, 0.2) + column(19.6, 40, 5, 1.8) + times(5, (i) => path('thin', `M22.8 ${45 + i * 0.6}h4.600`));
  }
  s += plug(34, 50, 10.6, 4, false) + plug(73.6, 50, 10.2, 4, false) + silk(45.4, 52.5, 1.5, 'CN1', 'middle', 90) + silk(71.4, 52.8, 1.5, 'P3', 'middle', 180) + card(48.6, 55) + row(68.6, 40.4, 4, 1.8);
  return s + chip(68.2, 18.5);
}

function back35() {
  const b = BOARDS[35];
  let s = plate(b) + holes(b) + box('line', 94.9, 18, 6.6, 19) + micro(38.6);
  s += socket(0.4, 10.1, 5.4, 10.4, 4, -1) + volts(18.2, 4.8) + volts(18.2, 13.2) + column(15.8, 5.4, 2, 1.8, false) + column(24.8, 5.4, 2, 1.8, false) + column(15.8, 13.8, 2, 1.8, false) + column(24.8, 13.8, 2, 1.8, false) + diode(9.8, 18.700, 4, 2) + small3(12, 13.4) + times(3, (i) => ring('thin', 17.6 + i * 2.4, 21.6, 0.9));
  s += box('line', 8.8, 24.4, 2, 21.8, 1) + legs(20, 43.6, 4.2, 9.4, 8) + small3(28.4, 45) + small3(28.4, 50.4) + column(32, 42.8, 5, 1.8);
  s += row(29.6, 4.4, 7, 1.8) + legs(42.4, 3.2, 4.600, 4.6, 4, false) + plug(52.4, 0.4, 9.2, 2, true) + silk(57, 9.2, 1.7, 'SPEAK');
  s += silk(50.1, 22, 2.5, b.name) + signs(54.6, 10.6) + legs(61, 31, 5.200, 4.6, 4) + box('line white', 34.6, 28.6, 5.4, 8.2, 0.3) + box('thin', 35.200, 29.4, 2, 6.6) + times(6, (i) => path('thin', `M40 ${30.400 + i * 0.9}h1.1`)) + silk(37.3, 27.6, 1.5, 'TP-C');
  s += legs(68.8, 4.2, 5.8, 4.6, 8, false) + key(77.8, 1.6) + key(82.4, 1.6) + silk(79.700, 11, 1.5, 'BOOT') + silk(84.6, 11, 1.5, 'RESET') + column(89.6, 3.8, 5, 1.8);
  s += row(47.4, 36.8, 5, 1.8) + card(41.6, 55) + plug(60.9, 50, 10.2, 4, false) + plug(79.6, 50, 10.4, 4, false) + small3(74.8, 46.4) + row(80.6, 45.2, 5, 1.8) + silk(66, 47.8, 1.5, 'CN1') + silk(77.6, 53.6, 1.5, 'P3');
  return s + chip(76, 18.5);
}

module.exports = { BOARDS, front, back28, back32, back35, micro, typec, plug, box, ring, path, silk };
