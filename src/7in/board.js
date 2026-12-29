// The Waveshare ESP32-S3-Touch-LCD-7 itself, drawn in millimetres by the maker's own sizes: the glass 192.96 by 110.76, the
// picture on it 154.88 by 86.72, the board behind it 106 by 73. The back is seen from behind.
const { esc } = require('../sheet.js');

const box = (cls, x, y, w, h, r = 0) => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}"${r ? ` rx="${r}"` : ''}/>`;
const ring = (cls, x, y, r) => `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}"/>`;
const path = (cls, d) => `<path class="${cls}" d="${d}"/>`;
const silk = (x, y, size, text, side = 'middle', turn = 0) => `<text class="silk" transform="translate(${x} ${y})${turn ? ` rotate(${turn})` : ''}" font-size="${size}" text-anchor="${side}">${esc(text)}</text>`;
const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

/* --- its parts --- */

// a small part with its two ends: lying, or upright
const bit = (x, y, lying = true, l = 1.7, w = 0.95) => (lying
  ? box('thin white', x - l / 2, y - w / 2, l, w) + path('thin', `M${x - l * 0.24} ${y - w / 2}v${w}M${x + l * 0.24} ${y - w / 2}v${w}`)
  : box('thin white', x - w / 2, y - l / 2, w, l) + path('thin', `M${x - w / 2} ${y - l * 0.24}h${w}M${x - w / 2} ${y + l * 0.24}h${w}`));
const row = (x, y, n, step, lying = false) => times(n, (i) => bit(x + i * step, y, lying));
const column = (x, y, n, step, lying = true) => times(n, (i) => bit(x, y + i * step, lying));
// a chip with n legs on each of two sides
const legs = (x, y, w, h, n, upright = true) => times(n, (i) => {
  const at = ((upright ? h : w) * (i + 0.5)) / n;
  return upright ? box('thin white', x - 1, y + at - 0.24, w + 2, 0.48) : box('thin white', x + at - 0.24, y - 1, 0.48, h + 2);
}) + box('line white', x, y, w, h, 0.2) + ring('thin', x + 0.8, y + 0.8, 0.3);
const flat = (x, y, s) => times(7, (i) => path('thin', `M${x - 0.35} ${y + s * (i + 1) / 8}h${s + 0.7}M${x + s * (i + 1) / 8} ${y - 0.35}v${s + 0.7}`)) + box('line white', x, y, s, s, 0.15) + ring('thin', x + 0.7, y + 0.7, 0.25);
const diode = (x, y, w, h) => (h > w
  ? box('thin white', x + w * 0.2, y - 0.7, w * 0.6, h + 1.4) + box('line white', x, y, w, h, 0.2) + path('thin', `M${x} ${y + 1.1}h${w}`)
  : box('thin white', x - 0.7, y + h * 0.2, w + 1.4, h * 0.6) + box('line white', x, y, w, h, 0.2) + path('thin', `M${x + 1.1} ${y}v${h}`));
const coil = (x, y, s) => box('line white', x, y, s, s, 0.7) + ring('thin', x + s / 2, y + s / 2, s * 0.36);
const small3 = (x, y) => box('thin white', x - 1.3, y - 1.4, 0.7, 2.8) + box('thin white', x + 0.6, y - 1.4, 0.7, 2.8) + box('thin white', x - 1.5, y - 0.75, 3, 1.5, 0.1);
// a plug's socket open to the edge: n pins one under another. to: -1 its mouth looks left, 1 right
const socket = (x, y, w, h, n, to) => box('line white', x, y, w, h, 0.3) + box('thin', x + (to < 0 ? 0.5 : 1.4), y + 0.8, w - 1.9, h - 1.6, 0.2)
  + times(n, (i) => path('thin', `M${to < 0 ? x + 0.9 : x + w - 0.9} ${y + h * (i + 0.5) / n + (n > 1 ? 0 : 0)}h${to < 0 ? w - 0.2 : -(w - 0.2)}`));
// USB-C with its mouth to the left; y its middle
const usb = (y) => box('edge white', -1.2, y - 4.5, 8.4, 9, 1.1) + path('thin', `M-0.4 ${y - 4.2}v8.4M2.4 ${y - 2.9}h2.6v1.1h-2.6ZM2.4 ${y + 1.8}h2.6v1.1h-2.6Z`) + times(8, (i) => path('thin', `M7.2 ${y - 2.8 + i * 0.8}h1.1`));
const push = (x) => times(2, (i) => box('thin white', x - 0.9 + i * 6.9, 69.4, 1.2, 1.7)) + box('line white', x + 1.4, 72.4, 3.4, 1.7, 0.3) + box('line white', x, 68.3, 6.2, 4.6, 0.3) + path('thin', `M${x} ${69.6}h6.2`);
const screw = (x, y) => ring('line white', x, y, 3.3) + ring('line', x, y, 2.3) + path('thin', `M${x - 1.1} ${y - 0.35}h0.75v-0.75h0.7v0.75h0.75v0.7h-0.75v0.75h-0.7v-0.75h-0.75Z`);
const bridge = (x, name) => box('line white', x, 62.3, 6.8, 10.5, 0.2) + path('thin', `M${x + 2.4} 62.3v10.5M${x + 0.8} 65.6v7.2M${x + 1.6} 65.6v7.2`) + times(3, (i) => ring('line white', x + 1.2 + i * 2.2, 64, 0.65))
  + box('line white', x + 2.8, 66.2, 3.8, 6.6, 0.3) + path('thin', `M${x + 2.8} 68h3.8`) + silk(x + 3.4, 60.1, 1.6, name) + silk(x + 3.4, 61.9, 1.4, '120R  NC');

/* --- the board, 0 0 at its upper left corner --- */

const W = 106;
const H = 73;

// words: with the small ones printed on it, that nobody reads on a small drawing
function board(words = true) {
  let s = box('edge white', 0, 0, W, H, 1);
  // the screen's ribbon through its slot, and the connector that holds it
  s += box('line', 36.6, 23.2, 34.6, 6.4, 0.8) + box('line white', 38.4, 24.2, 31.4, 15.4, 0.3);
  s += box('line white', 41.6, 39.6, 24.8, 7) + times(30, (i) => path('thin', `M${42.4 + i * 0.8} 39.6v7`));
  s += box('line white', 38.2, 45.4, 30.2, 6.8, 0.4) + box('line white', 36.9, 47.2, 32.8, 2.4, 0.3) + times(36, (i) => path('thin', `M${39.4 + i * 0.8} 50.6v1.6`));
  // the touch's
  s += box('line white', 55.6, 5.6, 4.9, 7) + times(4, (i) => path('thin', `M${56.6 + i} 5.6v5.6`)) + box('line white', 53.8, 11.4, 8.4, 5.2, 0.3) + path('thin', 'M53.8 13h8.4M54.8 15.4h6.4');
  // the chip: its lid, its legs, the aerial at the board's edge
  s += times(14, (i) => path('thin', `M1.2 ${48.6 + i * 1.27}h20.4`)) + box('edge white', 2.2, 47.2, 18.4, 25.8, 0.3) + box('line', 3, 48, 16.8, 18, 0.6);
  s += path('line', 'M2.2 67h18.4M4 71.6v-3.4h2.2v3.4h2.2v-3.4h2.2v3.4h2.2v-3.4h2.2v3.4h2.2v-3.4h2') + silk(11.4, 55.6, 2.6, 'ESP32-S3') + silk(11.4, 59, 1.9, 'WROOM-1');
  s += socket(-0.6, 2.9, 5.6, 10.8, 4, -1) + ['3V3', 'GND', 'RXD', 'TXD'].map((t, i) => silk(5.9, 5.1 + i * 2.55, 1.6, t, 'start')).join('') + silk(0.9, 2.3, 1.6, 'UART2', 'start');
  // the card's slot: the card goes in from the board's upper edge; its contacts and the window over them are to the right
  s += times(9, (i) => box('thin white', 16.7 + i * 1.11, 14.2, 0.75, 1.5)) + [[10.7, 3.1], [26.4, 3.1], [26.4, 13.2]].map(([x, y]) => box('thin white', x, y, 1.6, y > 9 ? 1.5 : 2.4, 0.2)).join('')
    + path('edge white', 'M11.6 -0.2H15.6L16.8 0.5H26.8V14.8H11.6Z') + path('line', 'M12.1 1.5V5.9H13.9V4.6L13.300 4V1.5') + box('line', 25.2, 8.9, 1, 4.7) + path('thin', 'M25.2 11.6L26.2 9.6M11.6 13.2H12.9L12.3 13.700M14.9 14.2H24.2');
  s += silk(0.9, 16.8, 1.7, 'UART1', 'start') + usb(22.2) + usb(37.33) + silk(0.9, 44.6, 1.7, 'USB', 'start') + coil(1.9, 27.9, 4);
  s += flat(9.8, 21.6, 4.2) + legs(26.8, 30, 3.6, 10.2, 8) + small3(20.4, 25.2) + small3(22.8, 21.6) + small3(12.4, 32.6) + small3(17, 32.6) + small3(21.4, 32.6) + small3(12.4, 38.8) + small3(17, 38.8) + small3(21.4, 38.8);
  s += column(30.2, 9.4, 9, 1.75) + row(11.2, 18.4, 5, 1.7) + column(16.4, 21.4, 3, 1.75) + row(11, 28.9, 7, 1.75) + row(11, 35.7, 7, 1.75) + row(11, 42, 6, 1.75);
  // the 3.3 volts
  s += box('thin white', 44.6, 15.4, 4, 2.4) + times(3, (i) => box('thin white', 43.7 + i * 2.1, 21.6, 1, 2)) + box('line white', 43, 17, 6.8, 4.8, 0.2) + bit(39.6, 18.2, true, 3, 1.6) + bit(39.6, 21, true, 3, 1.6) + column(52, 18.6, 3, 1.75);
  s += silk(36.7, 4.4, 4.3, 'ESP32-S3-Touch-LCD-7', 'start') + silk(36.7, 8, 2.3, '800×480 Pixels', 'start') + silk(79.8, 8, 2.3, 'Rev1.2', 'end');
  s += silk(69.6, 10.8, 1.5, 'I2C') + silk(69.6, 12.6, 1.4, '3V3  5V') + times(3, (i) => ring('line', 67.4 + i * 2.2, 14.3, 0.6));
  s += legs(80.9, 8.9, 3.8, 6, 4) + legs(74.8, 17.9, 4.2, 5.4, 4) + legs(77.2, 30, 4.2, 5.8, 4) + diode(85.6, 17, 3, 6.4) + diode(90, 17, 3, 6.4) + diode(73, 26.2, 5.2, 2.6) + diode(85.6, 26.2, 6, 2.6) + diode(85.6, 31.8, 3, 6.4) + diode(90, 31.8, 3, 6.4);
  s += column(75.4, 9.8, 4, 1.75) + column(88.4, 9.6, 3, 1.75) + row(80.6, 27.5, 3, 1.7) + column(72.6, 31, 5, 1.75) + small3(69.8, 19.6) + coil(80.8, 38, 4.5) + legs(72.8, 39.2, 3.4, 4.6, 4) + column(86.6, 41.4, 3, 1.75) + column(89.4, 41.4, 3, 1.75);
  // the light behind the picture, and the three volts it is made of
  s += legs(32.4, 64.2, 3.6, 4.6, 4) + diode(37.6, 59, 3.2, 6) + coil(36.9, 66.9, 4.6) + column(29.6, 57.2, 8, 1.75) + row(24, 60, 2, 1.75) + column(42.6, 57.8, 5, 1.75);
  s += silk(47.8, 56.3, 1.7, 'VCOM') + box('line white', 45.6, 57.4, 4.4, 5, 0.3) + ring('line', 47.8, 59.7, 1.5) + path('thin', 'M46.8 59.7h2M47.800 58.7v2');
  s += row(56, 59, 6, 1.75) + row(56, 62.4, 6, 1.75) + legs(68.6, 57.8, 3.2, 3.8, 3) + bit(68.6, 55.4, true, 3.4, 1.7) + diode(75.6, 53, 3, 6) + coil(75.4, 61.8, 4.4) + column(81.6, 57.4, 6, 1.75);
  // the buttons and the switch
  s += silk(48.4, 66.9, 1.8, 'RESET') + push(45.3) + silk(59.4, 66.9, 1.8, 'BOOT') + push(56.3);
  s += silk(66.2, 66.7, 1.5, 'UART1') + silk(72.3, 66.7, 1.5, 'UART2') + box('line white', 68, 71.4, 2, 2.6, 0.2) + times(2, (i) => box('thin white', 65.2 + i * 8.2, 69, 1, 2)) + box('line white', 66, 68.2, 7.6, 3.6, 0.2) + box('thin', 67.4, 69.2, 4.8, 1.6);
  s += bridge(84.4, 'RS-485') + bridge(96, 'CAN');
  // the lights
  s += [['DONE', 52.6], ['CHARGE', 54.8], ['POWER', 57]].map(([t, y]) => silk(101, y + 0.5, 1.4, t, 'end') + bit(103.3, y, true, 2.2, 1.2)).join('');
  // the plugs at the right
  s += box('line white', 95.4, 40.4, 9.2, 8.6, 0.4) + box('thin', 97, 41.6, 6.4, 6.2, 0.2) + path('thin', 'M98 43.4h6.600M98 46h6.6') + silk(94.4, 44.8, 1.6, 'Battery', 'middle', -90);
  for (const [name, y, h, pins] of [['Sensor', 8.1, 8.3, ['AD', 'GND', '3V3']], ['CAN', 16.9, 5.6, ['H', 'L']], ['I2C', 22.9, 9.6, ['SCL', 'SDA', 'GND', 'VCC']], ['RS-485', 32.9, 5.9, ['B', 'A']]]) {
    s += socket(100.9, y, 6.4, h, pins.length, 1) + silk(96.2, y + h / 2, 1.5, name, 'middle', -90) + pins.map((t, i) => silk(98.6, y + h * (i + 0.5) / pins.length, 1.05, t, 'middle', -90)).join('');
    s += path('thin', `M97 ${y + 0.3}v${h - 0.6}`);
  }
  s += [[32.57, 4.66], [90.57, 4.66], [32.57, 53.66], [90.57, 53.66]].map(([x, y]) => screw(x, y)).join('');
  return words ? s : s.replace(/<text class="silk"[^>]*font-size="(?:1|2\.3)(?:\.\d+)?"[^>]*>[^<]*<\/text>/g, '');
}

/* --- all of it from behind, 0 0 at the glass's upper left corner --- */

const PANEL = [14.4, 4.6, 165.72, 97.6];               // the picture's own steel back on the glass
const EARS = [[19.76, 18.31], [145.96, 18.31], [19.76, 83.96], [145.96, 83.96]];   // its four threads for M3 screws
const AT = [PANEL[0] + 26.29, PANEL[1] + 24.45];       // the board on it

function back() {
  const [x, y, w, h] = PANEL;
  let s = box('edge white', 0, 0, 192.96, 110.76, 7) + box('line white', x, y, w, h, 0.6) + box('thin', x + 1.4, y + 1.4, w - 2.8, h - 2.8, 0.4);
  s += box('line white', x + 66, y - 1.4, 31.6, 27, 0.4) + path('thin', `M${x + 76} ${y - 1.4}v27M${x + 97.6} ${y - 1.4}v27`) + flat(x + 83, y + 8.6, 6.6);
  s += EARS.map(([a, b]) => box('line white', x + a - 7, y + b - 3.8, 14, 7.6, 0.8) + ring('line', x + a, y + b, 2.9) + ring('line', x + a, y + b, 1.5)).join('');
  return `${s}<g transform="translate(${AT[0]} ${AT[1]})">${board(false)}</g>`;
}

// from the front, what is on the glass given
const VIEW = [19.04, 13.04, 154.88, 86.72];
const front = (picture) => box('edge white', 0, 0, 192.96, 110.76, 7) + box('line', ...VIEW) + `<svg x="${VIEW[0]}" y="${VIEW[1]}" width="${VIEW[2]}" height="${VIEW[3]}" viewBox="0 0 800 480" preserveAspectRatio="none">${picture}</svg>`;

module.exports = { board, back, front, W, H, PANEL, EARS, AT, VIEW, box, ring, path, silk, times };
