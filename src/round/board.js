// The three round boards in millimetres, from the middle of the glass: the Elecrow CrowPanel 1.28", the ESP32-2424S012C and the
// Waveshare ESP32-S3-Touch-LCD-1.28. The glass is by the makers' drawings (Elecrow, Waveshare) or by the board's outer size (the
// 2424S012C), what is on the back is measured on pictures. All of them with the USB down, as they lie before you from behind.
const { box, ring, path, silk, times, bit, row, column, legs, flat, coil, small3 } = require('../parts.js');

const turned = (deg, inside, x = 0, y = 0) => `<g transform="translate(${x} ${y}) rotate(${deg})">${inside}</g>`;
const f = (n) => +n.toFixed(2);
const dir = (r, deg) => [f(r * Math.sin(deg * Math.PI / 180)), f(-r * Math.cos(deg * Math.PI / 180))];

// USB-C with its mouth down; x: the middle, y: its edge
const usb = (x, y) => box('edge white', x - 4.5, y - 7.4, 9, 7.4, 1) + path('thin', `M${x - 4.2} ${y - 0.8}h8.4M${x - 2.9} ${y - 5}v2.4h1.1v-2.4ZM${x + 1.8} ${y - 5}v2.4h1.1v-2.4Z`) + times(8, (i) => path('thin', `M${f(x - 2.8 + i * 0.8)} ${y - 7.4}v-1`));
const key = (x, y, w, h) => box('thin white', x - w / 2 - 0.7, y - h / 2 + 0.5, w + 1.4, h - 1) + box('line white', x - w / 2, y - h / 2, w, h, 0.3) + ring('line white', x, y, Math.min(w, h) * 0.3);

/* --- the Elecrow: its picture on the maker's page has the USB at the right, so all of it is drawn so and turned --- */

function backA() {
  // the glass, the sticky ring on it, the board: round, cut off where the screen's ribbon comes round
  const [cx, cy] = dir(17.8, 208);
  let s = ring('edge white', 0, 0, 21.05) + ring('thin', 0, 0, 20.2) + box('line white', -5.2, 19.4, 10.4, 2.2, 0.4) + times(9, (i) => path('thin', `M${-4 + i} 20.5v1`))
    + path('edge white', `M${cx} ${cy}A17.8 17.8 0 1 1 ${-cx} ${cy}L6.9 18.6V20.3H-6.9V18.6Z`);
  s += ring('line white', -3, -13.1, 5.1) + ring('thin', -3, -13.1, 4.4) + path('line', 'M-3.600-15.4h1.4v3.4l-0.7 1-0.7-1Z') + box('thin white', -9.2, -11.6, 1.8, 2.6, 0.5) + box('thin white', 1.6, -17, 1.8, 2.4, 0.5);
  s += turned(-38, box('line white', -2.4, -1.2, 4.8, 2.4, 0.2) + box('thin white', -1.2, -2, 2.4, 0.8), -12.3, -11.3) + key(-11.5, -5.1, 3, 3.2) + key(-11.5, 0.9, 3, 3.2) + silk(-9.1, -5.1, 1.05, 'RESET', 'middle', -90) + silk(-9.1, 0.9, 1.05, 'BOOT', 'middle', -90);
  s += box('line white', -17.7, -2.7, 3.4, 4.4, 0.2) + box('thin', -17.1, -2, 1.6, 3) + path('thin', 'M-15.500-0.5h1.2');
  s += box('line white', 5, -15.2, 4.3, 4.5, 0.3) + times(2, (i) => path('thin', `M${6.4 + i * 1.4} -15.2v-1.1`)) + path('thin', 'M5.700-12.2h2.900');
  s += turned(-90, usb(0, 0), 18.3, -0.5) + path('line white', 'M-15.4 5.6C-13-0.6-5.8 2-7.4 9.6L-8.6 11.8') + ring('line white', -11.8, 7.9, 3.7) + ring('thin', -11.8, 7.9, 3);
  s += path('line white', 'M-6 10H-0.800L0.6 11.4V16.6L-0.8 18H-6L-7.4 16.6V11.4Z') + ring('thin', -1.8, 16.2, 0.9);
  s += flat(-2.6, 2.4, 5.2) + legs(-6.5, -4.6, 2.8, 4.4, 4) + legs(2.6, -2, 4.4, 2.8, 5, false) + box('line white', 4.4, 5, 2.8, 3.6, 0.4) + box('thin', 4.9, 5.6, 1.8, 2.4, 0.2);
  s += box('thin', 1.6, 10.2, 4, 4.4) + times(4, (i) => path('thin', `M${2.2 + i} 9.2v1M${2.2 + i} 14.6v1`));
  s += path('line', 'M7.6 15.2L8.6 14.1L7.4 13L8.4 11.9L9.8 13.2L10.8 12.1L9.4 10.8L10.4 9.7L11.8 11L12.8 9.900L11.4 8.6L12.4 7.5L13.8 8.8L14.8 7.7L13.4 6.4L14.4 5.3L15.9 6.7');
  s += row(-7, -7.4, 1, 1, true) + column(-1.7, -5.2, 3, 1.9) + column(2.6, -9.2, 4, 1.5) + small3(3.8, -4.4) + column(10.4, -10, 2, 1.7) + small3(13, -9.6) + column(14.8, -7.6, 1, 1) + row(-4.4, 3.4, 1, 1) + column(-6.2, 4, 3, 1.8, false) + row(3.6, 17.4, 2, 1.7) + row(-0.8, 19.2, 3, 1.7, true);
  return s;
}

/* --- the 2424S012C --- */

const outline = (r, dx, dy, bx, by) => `M${-dx} ${dy}A${r} ${r} 0 1 1 ${dx} ${dy}L${bx} ${by}H${-bx}Z`;
function backB() {
  let s = path('edge white', outline(18.5, 8.8, 16.3, 7.1, 20.1));
  s += box('line white', -6.7, -17, 13.2, 13.2, 0.3) + box('line', -6, -12.7, 11.6, 8, 0.4) + box('thin white', -1.8, -16.4, 3.2, 3.2) + ring('line white', -0.2, -14.8, 1.2) + ring('solid', -0.2, -14.8, 0.35) + silk(-0.2, -9, 1.7, 'ESP32-C3') + silk(-0.2, -6.8, 1.3, 'MINI-1U');
  s += key(-12.1, -9.4, 3.3, 4) + silk(-12.1, -11.9, 1.2, 'RST') + key(11.3, -9.5, 3.3, 4) + silk(11.1, -12, 1.2, 'BOOT');
  s += coil(-11.3, -1.8, 3) + coil(5.7, -2.5, 3) + legs(9.2, -2.4, 5, 4, 4, false) + box('line white', 15.4, -2.4, 2.6, 4.6, 0.2) + box('line white', 18, -1, 1.1, 1.9);
  s += box('thin white', -16.8, -1.3, 3, 0) + legs(-16.8, -0.8, 3, 1.6, 3, false) + small3(-8.2, 3.2) + box('thin white', 3, 4.9, 1, 4.2) + box('line white', 2.6, 5.6, 1.6, 2.8, 0.1);
  s += turned(-45, box('thin white', -3.8, -1.3, 7.6, 2.6) + box('line white', -2.2, -2.2, 4.4, 4.4, 0.2) + path('thin', 'M-0.700-1v2M0.700-1v2'), 12.1, 8.9) + silk(15.3, 5.3, 1.2, 'BAT', 'middle', 45);
  s += turned(41, box('line white', -2.9, -2, 5.8, 4, 0.2) + box('thin', -2.3, -0.4, 4.6, 1.8) + times(4, (i) => path('thin', `M${f(-1.7 + i * 1.13)}-0.2v1.4`)), -11.6, 10.6);
  s += box('line white', -6.7, 9.4, 5, 7.7, 0.3) + times(6, (i) => path('thin', `M${f(-6 + i * 0.75)} 9.8v6.9`)) + usb(2.7, 20.3) + ring('thin', -14.9, 7.4, 0.7);
  s += silk(-0.9, 2.6, 1.5, 'ESP32-2424S012', 'middle', 90);
  s += column(-8.6, -14.5, 3, 1.6) + column(-9.4, -8.5, 1, 1, false) + column(-7.8, -8.5, 1, 1, false) + bit(-11.6, -4.4, false, 3.6, 1.6) + bit(-13.3, -4.4, false) + column(-15.7, -4.8, 2, 1.6) + bit(-12.4, -0.2, false) + bit(-14, 3, true, 3.6, 1.6) + bit(-15, 4.8) + bit(-11.2, 3.4, false) + bit(-7, 6.4, false);
  s += bit(8.5, -10.8, false) + bit(9, -5.5, true, 3.6, 1.6) + bit(13.4, -5.5, true, 3.6, 1.6) + bit(16.4, -4.4, false) + bit(7.7, 4.6, false, 3.6, 1.6) + bit(5.9, 5, false) + bit(5.900, 8.900, false, 3.6, 1.600);
  return s;
}

/* --- the Waveshare --- */

function backC() {
  let s = path('edge white', outline(19.25, 13.9, 13.4, 7.6, 20.6)) + path('edge white', 'M-12.6 13.2A18.75 18.75 0 0 1-5.6-17.900H5.6A18.75 18.75 0 0 1 12.6 13.2L6.8 19.7Q6.3 20.3 5.4 20.3H-5.400Q-6.3 20.3-6.8 19.7Z');
  s += silk(0, -15.2, 1.15, 'ESP32-S3-Touch-LCD-1.28') + times(12, (i) => path('thin', `M${f(-5.8 + i * 1.05)} -9.4v1.3`)) + box('line white', -7.4, -13.5, 14.8, 4.1, 0.2) + path('thin', 'M-6.800-10.6H6.8M-6.8-13.500V-9.4M6.8-13.5V-9.4');
  s += key(-10.8, -10.9, 3.6, 3) + silk(-9.9, -13, 1.1, 'BOOT') + key(10.9, -10.9, 3.6, 3) + silk(9.7, -13, 1.1, 'RESET');
  s += legs(-4.2, -6.9, 5.6, 5.3, 4) + flat(-14.9, -5.4, 7.2) + silk(-11.3, -1.3, 1.2, 'ESP32-S3') + flat(8.5, -6.8, 2.8) + box('line white', -17.3, -2.3, 1.6, 2.4, 0.2);
  s += box('line white', 12.8, -3.8, 4.1, 7.6, 0.2) + box('thin', 13.8, -2.2, 3.1, 4.4) + path('thin', 'M16.9-0.700h1.4M16.9 0.700h1.400') + silk(14.6, 5.4, 1.2, 'BAT') + [-7.4, -6.2].map((y) => ring('thin', 14.5, y, 0.5)).join('') + [7, 8.2].map((y) => ring('thin', 14.6, y, 0.5)).join('');
  s += box('line', -3.7, -1.1, 10.7, 10.3, 0.4) + times(12, (i) => path('thin', `M${f(-3 + i * 0.86)} -0.9v2.6`)) + path('thin white', 'M-1.4 2.2H5.2V8L4 9H-0.4L-1.4 8Z') + flat(0, 3.6, 3.2);
  s += flat(-7.3, 2.8, 3.2) + turned(52, box('line white', -3.2, -1.2, 6.4, 2.4, 0.2) + path('thin', 'M-2-1.2v2.4M2-1.200v2.4'), -12.6, 9.6) + flat(5.7, 10.2, 2.8) + coil(9.2, 10.5, 2.4) + small3(9.6, 5.6) + bit(7.2, 14.9, true, 2.8, 1.7) + legs(-6.7, 8.2, 2, 1.8, 2) + legs(-6.7, 13.6, 1.5, 3, 2) + usb(0, 21);
  s += column(4.6, -6.2, 4, 1.4) + row(-14.6, -7.6, 2, 1.4) + small3(-11.4, -7.4) + row(-9.4, -7.6, 2, 1.4) + column(-16.8, -4.4, 1, 1) + column(-16.7, 1.4, 3, 1.4) + column(-13.9, 3, 1, 1, false) + row(-11.6, 3.8, 3, 1.4) + column(-4.8, 0.7, 2, 1.4) + row(-2.6, 10.6, 5, 1.5) + row(-2.6, 12.2, 5, 1.5) + column(12, 5, 3, 1.4) + bit(8.4, 8.6);
  return s;
}

/* --- from the front, the picture upright. picture: what is on the screen, an svg's inside, 240 by 240 --- */

let ids = 0;
function screen(picture, r = 16.2) {
  const id = `round${++ids}`;
  return `<clipPath id="${id}"><circle cx="120" cy="120" r="120"/></clipPath><svg x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}" viewBox="0 0 240 240" overflow="visible"><g clip-path="url(#${id})">${picture}</g></svg>` + ring('line', 0, 0, r);
}
// a thing at the back, its edge dashed: seen from the front it is behind the glass
const behind = (x, y, w, h) => `<rect class="line" x="${x}" y="${y}" width="${w}" height="${h}" rx="1" stroke-dasharray="1 0.8"/>`;

const BOARDS = {
  elecrow: { w: 42.1, h: 42.1, name: 'CrowPanel 1.28\u2033', front: (picture) => ring('edge white', 0, 0, 21.05) + ring('thin', 0, 0, 20.4) + ring('thin', 0, 0, 17.05) + screen(picture), usb: behind(-4, 10.9, 9, 7.4), back: () => turned(90, backA()) + silk(-4.9, 0.4, 1.15, 'ESP32') + silk(-4.9, 1.8, 1.15, 'C3') },
  s012: { w: 38.6, h: 37, name: 'ESP32-2424S012C', front: (picture) => turned(-90, path('edge white', outline(18.5, 8.8, 16.3, 7.1, 20.1)) + path('line white', outline(18.1, 8.2, 16.1, 6.9, 19.9))) + screen(picture), usb: behind(12.9, -7.2, 7.4, 9), back: backB },
  waveshare: { w: 40.4, h: 38.5, name: 'ESP32-S3-Touch-LCD-1.28', front: (picture) => turned(-90, box('line white', -4.5, 17, 9, 4) + path('edge white', outline(19.25, 13.9, 13.4, 7.6, 19.25)) + ring('line', 0, 0, 17.8)) + screen(picture), usb: '', back: backC },
};

module.exports = { BOARDS, turned, behind, usb };
