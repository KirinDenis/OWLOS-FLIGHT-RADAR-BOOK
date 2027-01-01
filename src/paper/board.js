// The e-paper board, the Elecrow CrowPanel ESP32 4.2" E-Paper, in millimetres from its left upper corner: 106.98 by 87 and 84.8 by
// 63.6 of picture by the maker's page, the rest measured on the pictures there. From behind as it is turned over like a page, the
// keys at the left
const { box, ring, path, silk, times, bit, row, column, legs, diode, coil, small3 } = require('../parts.js');

const W = 107;
const H = 87;
const f = (n) => +n.toFixed(2);
const at = (x, y, inside) => `<g transform="translate(${x} ${y})">${inside}</g>`;

// where the keys are, down the edge
const MENU = 22;
const DIAL = 43.6;
const EXIT = 65.2;
const DIAL_R = 6.3;

/* --- the front. picture: what is on the paper, an svg's inside, 400 by 300; mm: how many of its points a millimetre of the page is --- */

const P = { x: 11, y: 8, w: 84.8, h: 63.6 };           // the picture
let ids = 0;
function front(picture, mm) {
  const id = `paper${++ids}`;
  // the dial and the two keys come out past the edge
  let s = `<clipPath id="${id}"><rect x="${W}" y="0" width="6" height="${H}"/></clipPath><g clip-path="url(#${id})">${wheel(W - 3.9)}</g>` + [MENU, EXIT].map((y) => box('line white', W - 0.5, y - 1.3, 1.8, 2.6, 0.4)).join('');
  s += box('edge white', 0, 0, W, H, 3) + box('line', 7.9, 5.4, 91, 77, 0.4) + path('thin', 'M8.6 82.4V6.1H98.2V82.4');
  s += path('thin', 'M8.6 74.8H11.8L14.6 77.4H92.2L95 74.8H98.2') + [10.6, 96.2].map((x) => box('thin', x - 1.7, 74.9, 3.4, 3.4, 0.2) + ring('thin', x, 76.6, 0.9)).join('');
  s += box('thin', 46.8, 80.4, 13.6, 0.7, 0.3) + box('thin white', 45.6, 82.4, 16.2, 1.1, 0.2);
  return s + `<svg x="${P.x}" y="${P.y}" width="${P.w}" height="${P.h}" viewBox="0 0 400 300" overflow="visible" style="--mm: ${mm}px">${picture}</svg>` + box('line', P.x, P.y, P.w, P.h);
}

/* --- the back --- */

// the dial lies flat behind the edge: its rim is milled
function wheel(x, y = DIAL) {
  return ring('line white', x, y, DIAL_R) + ring('thin', x, y, DIAL_R - 1) + times(40, (i) => {
    const [s, c] = [Math.sin(i * Math.PI / 20), Math.cos(i * Math.PI / 20)];
    return path('fine', `M${f(x + s * (DIAL_R - 1))} ${f(y + c * (DIAL_R - 1))}L${f(x + s * DIAL_R)} ${f(y + c * DIAL_R)}`);
  });
}
const black = (x, y, w, h, text, size, turn = 0) => box('solid', x - w / 2, y - h / 2, w, h, 0.3) + silk(x, y, size, text, 'middle', turn).replace('class="silk"', 'class="silk paper" dominant-baseline="central"');
const sidekey = (y) => box('line white', -1.3, y - 1.2, 2.4, 2.4, 0.3) + box('line white', 0.2, y - 3.7, 2.5, 7.4, 0.3) + path('thin', `M0.9 ${y - 3.7}v7.4`);
const press = (x, y) => [-1.7, 1.7].map((d) => box('thin white', x - 4, y + d - 0.5, 8, 1)).join('') + box('line white', x - 2.4, y - 2.4, 4.8, 4.8, 0.3) + ring('line white', x, y, 1.3) + [[-1.8, -1.8], [1.8, -1.8], [-1.8, 1.8], [1.8, 1.8]].map(([a, b]) => ring('solid', x + a, y + b, 0.3)).join('');
const post = (x, y) => ring('line white', x, y, 2.4) + ring('thin', x, y, 1.7) + ring('line white', x, y, 1);
const PINS = [['IO3', 'IO8'], ['IO9', 'IO14'], ['IO15', 'IO16'], ['IO17', 'IO18'], ['IO19', 'IO20'], ['IO21', 'IO38'], ['GND', '3V3'], ['GND', '3V3'], ['GND', '3V3'], ['GND', '3V3']];

// a table printed on the board: what is on which pin
const table = (x, y, w, h, size, head, all) => box('fine', x, y, w, h) + (head ? silk(x + 0.6, y + 1.2, size * 1.2, head, 'start') : '') + all.map((t, i) => silk(x + 0.6, f(y + (head ? 2.9 : 1.2) + i * 1.5), size, t, 'start')).join('');

// a wire in the paper's ribbon: down, slanted, along, and slanted again to the slit
function trace(i) {
  const y = 77.9 + 0.38 * i;
  const d = y - 76.4;
  const x = 55.5 + 0.25 * i;
  return path('fine', `M${f(70.6 + 0.86 * i)} 68.4V76.4l${f(-d)} ${f(d)}H${f(x)}l${f(y - 84.2)} ${f(84.2 - y)}`);
}

function back() {
  let s = box('edge white', 0, 0, W, H, 3) + [[3.4, 3.5], [103.5, 3.5], [3.4, 83.4], [103.5, 83.4], [23, 43.5], [83.8, 43.5]].map(([x, y]) => post(x, y)).join('');
  // the keys and the dial at the edge
  s += sidekey(MENU) + sidekey(EXIT) + black(1.4, 13.6, 2.4, 8, 'MENU', 1.9, 90) + black(1.4, 73, 2.4, 6.2, 'EXIT', 1.9, 90);
  s += `<clipPath id="dial"><rect x="-4" y="36" width="10.4" height="15"/></clipPath><g clip-path="url(#dial)">${wheel(3.9)}</g>` + path('line', 'M6.4 37.8V49.4') + box('line white', 1.6, 41.8, 3, 3.6, 0.9) + times(6, (i) => path('thin', `M6.4 ${f(39.6 + i * 1.6)}h0.8`));
  // the socket for wires, its pins and what is on them
  s += times(10, (i) => {
    const x = f(21.65 + i * 2.56);
    return path('line', `M${x} 8.7V15.8`) + box('thin white', f(x - 0.55), 9.8, 1.1, 2.3) + box('thin white', f(x - 0.55), 15, 1.1, 1.7) + silk(x, 21.1, 1.45, PINS[i][0], 'middle', -90) + silk(x, 27.1, 1.45, PINS[i][1], 'middle', -90);
  }) + box('edge white', 20, 0, 26.4, 8.7) + times(10, (i) => box('thin', f(20.95 + i * 2.56), 1.1, 1.4, 1.4) + box('thin', f(20.95 + i * 2.56), 5.4, 1.4, 1.4)) + box('line', 20.3, 18.2, 25.9, 12, 0) + path('line', 'M20.3 24.1H46.2');
  // the lamp, BOOT, RESET, the chip
  s += black(56.4, 1.9, 6.2, 2.1, 'PWR', 1.7) + bit(54.8, 4.3) + box('line white', 56.6, 3.6, 2.8, 1.4) + path('thin', 'M57.5 3.6v1.4M58.5 3.6v1.4') + bit(58, 5.8);
  s += press(69.9, 5.5) + black(69.6, 1.7, 7, 2.1, 'BOOT', 1.7) + press(83.6, 5.5) + black(83.3, 1.7, 7.9, 2.1, 'RESET', 1.7);
  s += times(14, (i) => box('thin white', 80.8, f(18.9 + i * 1.27), 1.7, 0.7)) + times(12, (i) => box('thin white', f(83.2 + i * 1.5), 17.1, 0.7, 19.4)) + box('line white', 81.5, 17.8, 24.8, 18.1, 0.2) + box('line white', 82.4, 18.7, 17.9, 16.4, 0.4) + ring('solid', 85.2, 20.9, 0.35)
    + path('thin', 'M101.4 34.8V19.2H103V22.4H104.6V19.2M103 24.8H104.6V28H103V30.4H104.6V33.6H103') + silk(91.4, 26.9, 1.9, 'ESP32-S3', 'middle', -90);
  // the battery's socket and the USB
  s += box('line white', 101.8, 41.4, 4.4, 4.5, 0.2) + box('thin', 103.2, 42.2, 3, 2.9) + path('thin', 'M101.8 42.6h-1M101.8 44.6h-1M98.2 42.5h1M98.2 44.7h1M98.7 44.2v1') + black(105.1, 49.1, 2.2, 5, 'BAT', 1.7, 90);
  s += box('edge white', 99.7, 59.7, 7.7, 9.1, 0.9) + path('thin', 'M106.7 60.1V68.4M101.8 61.2h2.2v1.1h-2.2ZM101.8 66.2h2.2v1.1h-2.2Z') + times(9, (i) => path('thin', `M99.7 ${f(61 + i * 0.8)}h-1`)) + black(105.1, 74.1, 2.2, 5.7, 'USB', 1.7, 90);
  // the card's slot
  s += box('line white', 20.4, 73.4, 15, 13.3, 0.4) + times(9, (i) => path('thin', `M${f(22 + i * 1.3)} 73.4v-0.9`)) + path('thin', 'M21.3 74.4v5.2h0.7v-5.2M33 86.7V81.2h1.9v4.4l-0.9 1.1') + box('thin white', 19.5, 81.6, 0.9, 2) + box('thin white', 35.4, 81.6, 0.9, 2) + path('line', 'M31.2 86.7h4.2v0.7h-3.8Z') + black(39.6, 80, 3.6, 2.3, 'TF', 1.7);
  // the paper's ribbon, folded round the lower edge of its slit, and its socket
  s += path('line white', 'M44.4 83.4H83.4V85H44.4Z') + path('line white', 'M69.8 68.4H82.1V84.2H45.7V79.4L69.8 76.8Z') + times(13, trace);
  s += box('line white', 69, 63.1, 14.4, 2.3, 0.3) + times(20, (i) => path('fine', `M${f(69.8 + i * 0.66)} 63.1v1.7`)) + box('line white', 68.2, 65.4, 16, 3.3, 0.3);
  // what is printed beside them
  s += table(37.1, 65.6, 13.9, 6.8, 1.1, '', ['IO10 => SPI_CS', 'IO40 => SPI_MOSI', 'IO39 => SPI_CLK', 'IO13 => SPI_MISO']) + table(84.6, 70, 15.4, 12.3, 1.1, 'E-paper', ['IO48 => LCD_BUSY', 'IO47 => LCD_RES', 'IO46 => LCD_D/C', 'IO45 => LCD_SPI_CS', 'IO12 => LCD_SPI_CLK', 'IO11 => LCD_SPI_MOSI']);
  s += box('fine', 11.3, 41.4, 3, 4.8) + ['IO6', 'IO5', 'IO4'].map((t, i) => silk(12.8, f(42.3 + i * 1.5), 1.1, t)).join('') + [['IO2', 24.9], ['IO1', 62.4]].map(([t, y]) => box('fine', 15, y - 0.8, 3.1, 1.6) + silk(16.6, y, 1.1, t)).join('') + box('fine', 44.1, 62.9, 4, 1.7) + silk(46.1, 63.8, 1.1, 'IO42') + box('fine', 45, 31.4, 3, 1.7) + silk(46.5, 32.3, 1.1, 'IO7');
  s += silk(34, 37.9, 1.9, 'ESP32 Display-4.2(E) inch');
  // the small parts
  s += bit(16.6, 23, true, 2.6, 1.2) + column(16.6, 40.8, 3, 3, true) + bit(16.6, 60.3, true, 2.6, 1.2) + row(22.3, 64, 2, 1.5) + row(28.3, 64, 3, 1.4) + row(35, 64, 3, 1.5) + small3(40.4, 63.7) + bit(43.3, 64, false);
  s += coil(54.7, 30, 4.2) + bit(48.8, 32.2, false, 2.6, 1.1) + small3(51.3, 33.8) + bit(53.7, 33.2, false, 2.6, 1.2) + small3(57.5, 36.4) + bit(62.5, 31.9, true, 2.6, 1.3) + [0, 1, 2].map((i) => diode(59.9 + i * 1.9, 36.3, 1.5, 3)).join('');
  s += row(45.4, 44, 5, 1.45) + bit(54.1, 44, false, 2.7, 1.2) + column(56.8, 42.8, 2, 1.5) + row(60.2, 42.1, 2, 3.3, true);
  s += box('line white', 72, 43, 6, 6.5, 0.5) + ring('thin', 75, 46.25, 2.2) + column(69.8, 41.2, 2, 1.7, true) + legs(68.8, 43.7, 2.2, 2.8, 3) + column(69.7, 47.9, 2, 1.5, true) + column(74.1, 51.1, 3, 1.7, true) + column(77.3, 51, 3, 1.7, false) + [50.7, 56.8].map((y) => small3(80.2, y)).join('') + column(80.3, 53, 2, 1.5, true) + bit(80.2, 59.2) + bit(80.2, 48.2) + small3(85.8, 47.9) + bit(83.2, 48.5, false, 2.4, 1.2);
  s += legs(84.2, 50.2, 3.9, 10, 8) + diode(91.3, 39.9, 5, 3.4) + diode(92.2, 44.3, 4, 2.7) + row(87.4, 41.2, 2, 1.4) + small3(89, 45.6) + legs(93.2, 47.4, 1.9, 3, 3) + bit(89.2, 48.3) + bit(90.2, 51.8, false, 2.7, 1.2) + row(93.4, 52.5, 2, 1.9) + column(92.2, 55.3, 2, 1.6, true) + legs(98, 51.2, 3, 2.4, 3, false) + bit(99.5, 55.7);
  s += column(92.7, 63.2, 4, 1.5, true) + column(79.3, 9.6, 2, 1.5, true) + row(90.3, 11.6, 3, 1.7);
  return s;
}

module.exports = { W, H, P, MENU, DIAL, EXIT, front, back, wheel };
