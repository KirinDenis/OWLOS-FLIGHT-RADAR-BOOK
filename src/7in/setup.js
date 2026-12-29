// The board's own pages that need the whole screen: SETUP, the WiFi, the keyboard; and the owl's card. Drawn at the screen's own places: 800 by
// 480 points. The networks are made up.
const { esc } = require('../sheet.js');
const { plane, say, ring, path, box, at, ticks, wrap, owl } = require('./glass.js');

const bold = (x, y, t) => `<text class="glass" style="font-weight: 700" x="${x}" y="${y}" font-size="14" letter-spacing="2.4">${esc(t)}</text>`;
const mid = (x, y, size, t, gap = 0) => say(x + gap / 2, y, size, t, 'middle', gap);
const solid = (x, y, w, h) => `<rect class="solid" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
const crescent = (x, y, r) => `<path class="solid" d="M${x + r * 0.35} ${y - r * 0.94}A${r} ${r} 0 1 0 ${x + r * 0.94} ${y + r * 0.35}A${r * 0.8} ${r * 0.8} 0 0 1 ${x + r * 0.35} ${y - r * 0.94}Z"/>`;

/* --- SETUP, its page SCREEN --- */

const TABS = [['SCREEN', 'SCI-FI 100%'], ['RADAR', '23 KM, N UP'], ['PLANES', 'ALL SHOWN'], ['UNITS', 'KM FT °C'], ['ALARM', '9 OF 11 ON'], ['DATA', 'FREE ADSB.LOL']];
const ROWS = [['BACKLIGHT', 'how bright the screen is', '100%', 476], ['NIGHT', 'dimmer from dusk till dawn', 'OFF', 476], ['DIMMING', 'the picture, or a GPIO 6 mod', 'PICTURE', 457], ['DESK MAP', 'day or night, AUTO by the sun', 'AUTO', 476],
  ['SCREEN', 'mounted upside down?', 'NORMAL', 466], ['COLOURS', 'one of three, the whole board', 'SCI-FI', 466], ['TOUCH', 'align the touch screen', 'ALIGN >', 461]];

function setup(mm) {
  const icon = [                                       // of the tabs, round (0, 0)
    box('line', -18, -15, 36, 24, 2) + path('line', 'M0 9V15M-8 15H8') + ring('line', -7, -3, 3.4) + ticks(-7, -3, 5.4, 45, () => 2) + crescent(8, -3, 5.5),
    ring('line', 0, 0, 19.5) + path('line', `M0 0L${at(0, 0, 19.5, 62).join(' ')}`) + ring('thin', 0, 0, 10) + [[-9, -8], [8, -11], [-6, 9], [11, 6], [-12, 2]].map(([x, y]) => ring('solid', x, y, 1.6)).join(''),
    plane(0, 0, 0, 1.75),
    ring('line', 0, 0, 19.5) + ticks(0, 0, 16, 90, () => 3.5) + mid(0, 5, 14, '−2°'),
    wrap(`<g transform="scale(0.4)">${owl(0, 0)}</g>`, mm / 0.4),
    [6, 11, 17, 23].map((h, i) => solid(-13 + i * 7.5, 13 - h, 4.6, h)).join('') + ring('solid', -10.5, -8, 2.6),
  ];
  const sign = [                                       // of the rows
    ring('solid', 0, 0, 4.4) + ticks(0, 0, 8, 45, () => 5),
    crescent(-1, 0, 11) + ring('solid', 10, -9, 1.2),
    ring('solid', 0, 0, 4.4) + ticks(0, 0, 8, 45, (a) => (a === 45 || a === 225 ? 0 : 5)) + path('edge', 'M-12.500 12.500L12.500 -12.500'),
    box('edge', -12.5, -9.5, 25, 19, 0.5) + ring('solid', -5, 0, 3.2) + ring('solid', 5, 0, 3.2),
    box('edge', -11, -9.5, 22, 19, 0.5) + path('line', 'M0 -4V4') + '<path class="solid" d="M0 -7.500L3 -3H-3ZM0 7.500L3 3H-3Z"/>',
    ring('line', 0, 0, 11) + ring('line', 0, 0, 6) + ring('solid', 0, 0, 2.6),
    ring('edge', 0, 0, 7.5) + path('line', 'M-14 0H14M0 -14V14'),
  ];
  let s = say(15, 28, 20, 'SETUP') + say(87, 28, 15, 'SCREEN', 'start', 1.8) + say(737, 24, 20, '13:26', 'end') + say(737, 37, 10, '29 DEC 2026', 'end');
  s += box('line', 748.5, 4.5, 45, 37, 7) + path('line', 'M760 25L771 13L782 25M763 22.500V33.500H779V22.500');
  TABS.forEach(([name, now], i) => {
    const y = 44.5 + i * 72;
    s += box('line', 8.5, y, 155, 65, 14) + box('line', 16.5, y + 9, 47, 47, 9) + `<g transform="translate(40 ${y + 32.5})">${icon[i]}</g>` + bold(75, y + 31, name) + say(74, y + 49.5, 10, now, 'start', 1);
  });
  ROWS.forEach(([name, what, value, x], i) => {
    const y = 44.5 + i * 61;
    s += box('line', 172.5, y, 375, 55, 12) + `<g transform="translate(194 ${y + 27.5})">${sign[i]}</g>` + bold(217, y + 21, name) + say(217, y + 43, 14, what, 'start', 0.7);
    s += box('line', x, y + 5, 540 - x, 24.5, 6) + mid((x + 540) / 2, y + 22, 14, value, 0.6);
  });
  s += path('edge', 'M484 70.500H532');
  // what the row changes, as it will look
  s += box('line', 556.5, 44.5, 235, 427, 18) + ring('solid', 572, 61, 4) + bold(584, 66, 'BACKLIGHT') + say(692, 66, 14, '100%', 'start', 2.4) + box('line', 565.5, 83.5, 217, 130, 4);
  s += [[568.5, 96.5], [568.5, 154.5], [719.5, 96.5], [719.5, 154.5]].map(([x, y]) => box('line', x, y, 60.5, 55, 4) + path('line', `M${x + 4} ${y + 4.5}h16`)).join('') + solid(761.5, 88, 16, 4.500);
  s += `<g transform="translate(674 102) scale(0.28)">${wrap(owl(0, 0), mm / 0.28)}</g>` + box('line', 651, 198.5, 13, 8.5, 3) + box('line', 668, 198.5, 28, 8.5, 3) + mid(674, 261, 36, '100%') + say(568, 285, 10, 'THE LIGHT BEHIND THE GLASS', 'start', 1.1);
  s += [['100%', 566, 383, 60], ['50%', 632.5, 383, 48.5], ['25%', 687.5, 383, 48.5], ['10%', 566, 417, 48.5], ['5%', 621.5, 417, 37], ['2%', 665.5, 417, 37]].map(([t, x, y, w]) => box('line', x, y, w, 27.5, 6) + mid(x + w / 2, y + 18.5, 14, t, 1.6)).join('') + path('edge', 'M588 406.500H604');
  return wrap(s, mm);
}

/* --- the owl's card --- */

function card(mm) {
  let s = box('line', 240.5, 144.5, 319, 197, 14) + say(255.5, 167, 14, 'THIS BOARD', 'start', 2.5);
  [['BOARD', '7"', 256, 0], ['VERSION', '0.19', 256, 1], ['UP', '0 H 1 MIN', 256, 2], ['WIFI', '3 OF 4', 408, 0], ['SIGNAL', '−57 DBM', 408, 1], ['OUR SITE', '200 · 0.8 S', 408, 2]].forEach(([name, value, x, k]) => {
    s += say(x, 196 + k * 34, 10, name, 'start', 1.1) + say(x, 214.5 + k * 34, 14, value, 'start', 0.9);
  });
  s += [256, 288, 320].map((x) => box('line', x, 298, 26, 28, 6) + ring('solid', x + 13, 312, 6)).join('');
  return wrap(s + box('line', 356, 298, 188, 28, 6) + mid(450, 317, 14, 'HIDE PANELS', 2.5), mm);
}

/* --- the WiFi and the keyboard --- */

// a key: two of its corners cut
const key = (x, y, w, h, c) => path('line', `M${x + c} ${y}H${x + w}V${y + h - c}L${x + w - c} ${y + h}H${x}V${y + c}Z`);
const band = (x0, x1) => Array.from({ length: Math.floor((x1 - x0) / 6) }, (_, i) => path('line', `M${x0 + i * 6} 18l5 -8`)).join('');
const top = (t, from, to) => '<path class="solid" d="M8 14.500L14.500 8V21Z"/>' + say(20, 19.5, 15, t) + band(from, to) + path('line', 'M0 28H800');
const foot = (names) => names.map((t, i) => { const w = (792 - 6 * (names.length - 1)) / names.length; const x = 4 + i * (w + 6); return key(x, 430, w, 47, 13) + mid(x + w / 2, 460, 20, t); }).join('');

function networks(mm) {
  let s = top('WIFI', 66, 690) + say(793, 13, 10, 'TAP A NETWORK', 'end');
  [['OWL NEST', 4], ['OWL 12', 3], ['OWL CAFE', 3], ['OWL PRINTER', 2], ['OWL GUEST', 2], ['OWL TV', 1]].forEach(([name, lit], i) => {
    const y = 58 + i * 56.8;
    s += [5, 10, 14.5, 19].map((h, k) => (k < lit ? solid(17.5 + k * 7.5, y + 9 - h, 4.8, h) : box('thin', 17.8 + k * 7.5, y + 9.3 - h, 4.2, h - 0.6, 0))).join('') + say(60, y + 7, 20, name) + path('line', `M9.5 ${y + 28.5}H790.5`);
    s += i === 4 ? say(783, y, 10, 'OPEN', 'end') : solid(766, y - 1, 15, 11) + path('edge', `M769.500 ${y - 1}v-2.500a4 4 0 0 1 8 0v2.500`);
  });
  return wrap(s + say(757, 57.5, 10, 'JOINED', 'end') + foot(['LOOK AGAIN', 'BACK']), mm);
}

function password(mm) {
  let s = top('WIFI PASSWORD', 146, 794) + say(12, 49, 15, 'OWL 12') + key(10, 55.5, 782, 39, 8) + [0, 1, 2, 3, 4].map((i) => ring('solid', 27 + i * 13.3, 75, 4)).join('') + say(89, 80.5, 20, 'c') + path('line', 'M103 63V87');
  ['1234567890', 'qwertyuiop', [...'asdfghjkl', 'DEL'], ['ABC', ...'zxcvbnm.', '#+=']].forEach((row, j) => [...row].forEach((t, i) => {
    const [x, y] = [3.5 + i * 79.4, 106 + j * 79.4];
    s += key(+x.toFixed(1), +y.toFixed(1), 74, 74, 12) + mid(x + 37, y + (t.length > 1 ? 41 : 43), t.length > 1 ? 15 : 20, t);
  }));
  return wrap(s + foot(['SHOW', 'CANCEL', 'JOIN']), mm);
}

module.exports = { setup, card, networks, password };
