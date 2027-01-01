// How a finger works a round glass, the five crosses, and the one button
const { figure, mark, title, names, cards, row } = require('../sheet.js');
const { cross, small, ring, path } = require('../cyd/glass.js');
const { touched } = require('../cyd/the-touch.js');
const screen = require('./screen.js');

/* --- the hands: a picture as it is, over it where the finger goes --- */

const K = 0.228;
const at = (r, deg) => [120 + r * Math.sin(deg * Math.PI / 180), 120 - r * Math.cos(deg * Math.PI / 180)].map((v) => v.toFixed(1));
const tip = ([x, y], deg, l = 13) => `<path class="solid" d="M0 0L${-l * 0.36} ${l}H${l * 0.36}Z" transform="translate(${x} ${y}) rotate(${deg})"/>`;
// a finger's end from above, its nail; turned so that it points to deg
const finger = (x, y, deg) => `<g transform="translate(${x} ${y}) rotate(${deg})">${path('edge white', 'M-15 78C-16 40-19 22-16 8C-13-6 13-6 16 8C19 22 16 40 15 78')}${path('line', 'M-9 9C-9 0 9 0 9 9C10 20 8 26 0 26S-10 20-9 9Z')}${path('thin', 'M-10 44Q0 48 10 44M-11 50Q0 54 11 50')}</g>`;
const hand = (name, over) => figure([-26, -10, 266, 252], K, screen(name, 1 / K) + over);
const rim = hand('radar', path('edge', `M${at(134, 64)}A134 134 0 0 0 ${at(134, 14)}`) + tip(at(134, 12), -80) + finger(...at(96, 66).map(Number), -60));
const zoom = hand('radar', path('edge', `M${at(52, 18)}L${at(78, 18)}`) + tip(at(90, 18), 18) + finger(...at(36, 24).map(Number), -34));
const tap = hand('radar-row', finger(166, 108, -76));

/* --- the crosses --- */

const FIVE = [[48, 48], [192, 48], [192, 192], [48, 192], [120, 120]];
const S = 0.232;
const five = figure([-3, -3, 243, 243], S, FIVE.map(([x, y], i) => cross(x, y, i === 0) + small(i === 2 || i === 3 ? x : x + (x > 120 ? -24 : 24), i === 2 || i === 3 ? y - 20 : y + 4.6, `${i + 1}`, 14)).join('')
  + small(120, 157, 'TOUCH ALIGNMENT', 15) + small(120, 171, 'PRESS AND HOLD THE CENTRE OF THE CROSS', 7) + small(120, 183, 'POINT 1 OF 5') + small(120, 197, 'BOOT BUTTON: SKIP') + ring('line', 120, 120, 121));

module.exports = {
  name: 'THE TOUCH',
  large: true,
  sheets: [
    title('Three things a finger does on RADAR and MAP. Laid on lightly, as on a phone')
    + row([
      [rim, 'ROUND THE RIM', 'The picture turns with your finger. Put what you see out of the window at the top. Near north it snaps to north.'],
      [zoom, 'INSIDE THE CIRCLE', 'Away from home: nearer. Towards home: farther. From 2 to 250 kilometres.'],
      [tap, 'A TAP', 'On a plane: its card. On an empty spot: the row of keys, for five seconds. Once more: it is gone.'],
    ], 80, 10.2)
    + `<div class="beside lower"><div>${title('The five crosses, in the order they come')}${five}</div><div class="right">${cards([
      names('WHY THE CROSSES', [['', 'The part that feels the finger lies over the picture, laid there by hand, never twice the same. Five points tell the radar how it lies. It asks once, after the firmware is written.']]),
      names('HOW TO DO IT', [['1', 'Lay the finger on the middle of the cross that is lit, and keep it there for a second.'], ['2', 'Lift it: the next one comes.'], ['3', 'TOUCH ALIGNED, and the radar is there. TRY AGAIN: one was not hit well, all five once more.']]),
      names('IT MISSES THE KEYS', [['', 'Do them again: the gear, VIEW, the last row, TOUCH, [ALIGN].']]),
      names('A BARE FINGER', [['', 'The glass is hard, and fine wires in it feel you. A nail, a pen, a glove: nothing.']]),
    ], 9.8)}</div></div>`
    + cards([
      names('BOOT, AT THE BACK, PRESSED', [['', 'On RADAR and MAP the next range: 5, 10, 25, 50, 100, 200. On WEATHER the next page. On the crosses: they go, without being done.']]),
      names('BOOT, HELD FOR A SECOND', [['', 'Back to the desk from anywhere. It lets go of a picked plane too.']]),
      names('NO TOUCH AT ALL', [['', 'Everything can be done from the site as well: a click on the live picture there is a finger here.']]),
    ], 9.8),
  ],
  more: `.lower { margin-top: 3mm; gap: 8mm; } .lower .fig { margin: 0; } .right { flex: 1; } .right .cards { columns: 2; margin-top: 2.4mm; } .right .card { margin-bottom: 3.4mm; }
`,
};
