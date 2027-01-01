// Two kinds of touch, how to press on each, and the five crosses
const { figure, mark, title, names, cards } = require('../sheet.js');
const { back32, box, ring, path } = require('./board.js');
const { crosses } = require('./glass.js');

const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

/* --- the two kinds, cut through and looked at from the side: 84 mm wide --- */

const HATCH = '<pattern id="hatch" width="2" height="2" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path class="thin" d="M0 0V2"/></pattern>';
const slab = (y, h, hatch = true) => `<rect class="line white" x="0" y="${y}" width="84" height="${h}"/>${hatch ? `<rect class="line" x="0" y="${y}" width="84" height="${h}" style="fill: url(#hatch)"/>` : ''}`;
const picture = (y) => slab(y, 5, false) + times(27, (i) => box('thin', 1.2 + i * 3.05, y + 1.2, 2.3, 2.6));
// a finger from the side, its nail down (a press), or lying flat (a touch); the tip at x, y
const nail = (x, y) => path('edge white', `M${x + 25} ${y - 27}C${x + 17} ${y - 21} ${x + 5} ${y - 11} ${x + 0.8} ${y - 6.6}C${x - 2.6} ${y - 3} ${x - 1.4} ${y - 0.4} ${x + 0.4} ${y}C${x + 6} ${y - 1} ${x + 14} ${y - 6.4} ${x + 21} ${y - 11.6}C${x + 27} ${y - 16} ${x + 32} ${y - 19} ${x + 36} ${y - 21}`)
  + path('line white', `M${x + 0.4} ${y}C${x - 1.8} ${y - 1.4} ${x - 2.2} ${y - 3.4} ${x + 0.8} ${y - 6.6}C${x + 3} ${y - 9} ${x + 5.4} ${y - 11.4} ${x + 7.6} ${y - 13.2}C${x + 8.6} ${y - 11.400} ${x + 5} ${y - 5} ${x + 0.4} ${y}Z`) + path('thin', `M${x + 17} ${y - 15.4}C${x + 18.4} ${y - 13.6} ${x + 19} ${y - 12.4} ${x + 19} ${y - 11}M${x + 19} ${y - 16.8}C${x + 20.4} ${y - 15} ${x + 21} ${y - 13.8} ${x + 21} ${y - 12.4}`);
const pad = (x, y) => path('edge white', `M${x + 38} ${y - 23}C${x + 28} ${y - 19} ${x + 12} ${y - 12} ${x - 1} ${y - 9.4}C${x - 7} ${y - 8} ${x - 9} ${y - 4} ${x - 7} ${y - 1.4}C${x - 6} ${y} ${x - 3} ${y} ${x} ${y}H${x + 5}C${x + 13} ${y} ${x + 25} ${y - 5} ${x + 42} ${y - 11.4}`)
  + path('line white', `M${x - 8} ${y - 4.400}C${x - 8} ${y - 7} ${x - 5} ${y - 9} ${x + 2.400} ${y - 10.1}C${x + 1.600} ${y - 7.6} ${x - 4} ${y - 5.4} ${x - 8} ${y - 4.4}Z`) + path('thin', `M${x + 17} ${y - 14}C${x + 18.6} ${y - 11} ${x + 19} ${y - 8.6} ${x + 18.8} ${y - 6}M${x + 19.6} ${y - 15}C${x + 21} ${y - 12} ${x + 21.6} ${y - 9.400} ${x + 21.4} ${y - 7}`);
const Q = (n, y, y1 = y) => mark(n, 89, y1 + 1.300, 'start', 88, y1, ...(y1 === y ? [] : [86, y1]), 82.5, y);
const VIEW = [-1, -4, 93, 48];

const X = 30;
const dots = times(17, (i) => (Math.abs(5 + i * 4.7 - X) < 5 ? '' : ring('solid', 5 + i * 4.7, 30.7, 0.55)));
// the soft film bends down to the glass under the nail
const film = path('line white', `M0 26.4H${X - 13}C${X - 6} 26.4 ${X - 4} 29.8 ${X} 29.8S${X + 6} 26.4 ${X + 13} 26.4H84V28.4H${X + 13}C${X + 6} 28.4 ${X + 4} 31.8 ${X} 31.8S${X - 6} 28.4 ${X - 13} 28.4H0Z`);
const pressed = figure(VIEW, 0.98, `<defs>${HATCH}</defs>` + picture(37) + slab(32, 5) + dots + film + nail(X, 29.8) + Q(1, 27.4, 24) + Q(2, 30.7, 29.6) + Q(3, 34.5, 35.2) + Q(4, 39.5, 40.8));

const lines = times(13, (i) => box('line white', 3 + i * 6.4, 33.2, 3, 1.1));
const field = [6, 12, 18].map((d, i) => path('thin', `M${X + 1 - d} 33C${X + 1 - d} ${30 - i} ${X + 1 - d * 0.6} 28 ${X + 1 - d * 0.34} 26.2M${X + 1 + d} 33C${X + 1 + d} ${30 - i} ${X + 1 + d * 0.6} 28 ${X + 1 + d * 0.34} 26.2`)).join('') + path('thin', `M${X + 1} 33V26.2`);
const touched = figure(VIEW, 0.98, picture(37) + slab(35, 2, false) + slab(26, 7, false) + field + lines + pad(X, 26) + Q(5, 29, 26.4) + Q(6, 33.8, 32.4) + Q(4, 39.5, 40.8));

/* --- which is mine: the corner of the back with the little socket --- */

const part = (n, touch) => figure([0, 0, 46, 27], 1, `<clipPath id="c${n}"><path d="M-2 29.6H40C38 36 42 40 40 45S41 52 39.500 56H-2Z"/></clipPath><g transform="translate(3 -29.4)"><g clip-path="url(#c${n})">${back32(touch)}</g>${path('thin', 'M0 29.6H40C38 36 42 40 40 45S41 52 39.500 55')}</g>`);

const five = figure([-0.2, -1, 96.2, 73], 1, `<svg x="0" y="0" width="96" height="72" viewBox="0 0 320 240">${crosses(320 / 96)}</svg>${box('edge', 0, 0, 96, 72)}`);


module.exports = {
  touched,
  name: 'THE TOUCH',
  large: true,
  sheets: [
    `<div class="kinds"><div>${title('You press on it: resistive, the letter R')}${pressed}</div><div>${title('You touch it: capacitive, the letter C')}${touched}</div>
<div>${title('Which is mine: the little socket at the back')}<div class="corners">${[[part(1, false), 'Empty: R'], [part(2, true), 'A ribbon in it: C']].map(([f, w]) => `<div>${f}<b>${w}</b></div>`).join('')}</div></div></div>`
    + `<ol class="layers">${[['SOFT FILM', 'gives a little under the nail'], ['A GAP', 'kept open by dots too small to see'], ['GLASS', 'where the film touches it, there you are'], ['THE PICTURE', 'behind it all'], ['HARD GLASS', 'gives nowhere'], ['FINE WIRES', 'they feel a finger through the glass']].map(([a, b], i) => `<li><i>${i + 1}</i><div><b>${a}</b> ${b}</div></li>`).join('')}</ol>`
    + `<div class="beside lower"><div>${title('The five crosses, in the order they come, on the 2.8\u2033')}${five}</div><div class="right">${[
      ['HOW TO PRESS', [['R', 'A fingernail, a stylus, the end of a pen with no ink. One point, pressed. The soft side of a finger is too wide for it, and a light touch is no press. A glove is no trouble.'], ['C', 'A bare finger, lightly, as on a phone. A nail, a pen or a glove: nothing.']]],
      ['WHO HAS WHICH', [['2.8\u2033', 'always R. A 2.8\u2033 sold with a C is another board, this is not its firmware.'], ['3.5\u2033', 'R or C. The radar finds out by itself at every start.'], ['3.2\u2033', 'R, C, or N: no touch at all.']]],
      ['WHY THE CROSSES', [['', 'The touch and the picture are two things, laid one on the other by hand, never twice the same. Five points tell the radar how they lie. It asks once, after the firmware is written.']]],
      ['HOW TO DO IT', [['1', 'Press the middle of the cross that is lit and hold it for a second.'], ['2', 'Let go: the next one comes.'], ['3', 'TOUCH ALIGNED, and the radar is there. TRY AGAIN: one of them was not hit well, all five once more.']]],
      ['IT MISSES THE KEYS', [['', 'Do the crosses again: the gear, VIEW, [ALIGN] on the row TOUCH; or on the dashboard, the plate SCREEN, [ALIGN].']]],
      ['NO TOUCH, OR NO WISH', [['', 'Hold [BOOT] for a second: the crosses go. As long as they were not done they come back at the next start. Everything can be set from the site as well.']]],
    ].map(([h, all]) => names(h, all)).join('').replace(/\[([^\]]+)\]/g, '<kbd>$1</kbd>')}</div></div>`,
  ],
  more: `.kinds { display: flex; justify-content: space-between; } .kinds .fig { margin: 0; } .corners { display: flex; flex-direction: column; gap: 1mm; } .corners > div { display: flex; align-items: center; gap: 3mm; font-size: 9pt; }
.layers { columns: 6; column-gap: 5mm; margin-top: 5mm; } .layers li i { flex-basis: 4mm; } .lower { margin-top: 4mm; gap: 8mm; } .lower .fig { margin: 0; } .right { columns: 3; column-gap: 6mm; padding-top: 2.4mm; flex: 1; font-size: 8.8pt; } .right .card { margin-bottom: 4mm; }
`,
};
