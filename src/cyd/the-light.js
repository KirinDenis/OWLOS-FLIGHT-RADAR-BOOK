// The light on the board: what it says, and what may light it
const { esc, figure, mark, list, names, cards, title } = require('../sheet.js');
const screen = require('./screen.js');

// [what, its colour, lit so long of so long (seconds), what has happened], in the order that wins
const SAYS = [
  ['SOS', 'red', 0.12, 0.25, 'A plane sends 7500, 7600 or 7700.'],
  ['WEATHER', 'yellow', 1, 2, 'A warning has come: a storm, the pressure, the air.'],
  ['IN RANGE', 'green', 0.7, 1.4, 'A plane you wait for is there.'],
  ['TAKE-OFF', 'blue', 0.7, 1.4, 'A plane you wait for has taken off.'],
  ['LANDING', 'cyan', 0.7, 1.4, 'And now it has landed.'],
  ['ANY NEAR', 'white', 0.3, 2, 'Any plane in the air close to your home.'],
  ['NO DATA', 'amber', 1, 1, 'No WiFi, or no answer.'],
];
const W = 30;                                          // six seconds, five millimetres each
const strip = (on, of) => {
  let s = on < of ? '' : `<rect class="solid" x="0" y="0" width="${W}" height="4"/>`;
  for (let t = 0; on < of && t < 6 - 1e-6; t += of) {
    s += `<rect class="solid" x="${(t * 5).toFixed(2)}" y="0" width="${(Math.min(on, 6 - t) * 5).toFixed(2)}" height="4"/>`;
  }
  return figure([-0.3, -0.3, W + 0.3, 4.3], 1, `${s}<rect class="thin" x="0" y="0" width="${W}" height="4"/>`);
};
const tableOf = (all) => `<table class="light"><tbody>${all.map(([what, colour, on, of, says]) => `<tr><td><b>${what}</b></td><td>${colour}</td><td>${strip(on, of)}</td><td>${esc(says)}</td></tr>`).join('')}</tbody></table>`;
const table = tableOf(SAYS);

const B = 0.235;
const r2 = (n, y, x) => mark(n, 490, y + 5, 'start', 488, y, x, y);
const led = figure([-4, -4, 506, 324], B, screen(2, 'set-led', 1 / B) + r2(1, 42, 474) + r2(2, 242, 474));

module.exports = {
  SAYS,
  tableOf,
  name: 'THE LIGHT',
  large: true,
  sheets: [
    `<div class="beside"><div class="says">${title('What it says. Black is lit: six seconds of each')}${table}</div><div>${title('The gear, LED: each of them on or off')}${led}</div></div>`
    + list([
      ['ON OR OFF', 'SOS, WEATHER and the three of the planes you wait for are on in a new radar. ANY NEAR and NO DATA are off.'],
      ['HOW NEAR', 'For ANY NEAR: 1, 2, 5 or 10 kilometres, or miles. Beside an airport it would never go out.'],
    ], 2, 1, 10.2)
    + cards([
      names('WHERE IT IS', [['', 'On the 2.8\u2033 at the back: turn the board to a wall, and the wall lights up. On the 3.2\u2033 and the 3.5\u2033 at the front, beside the screen.']]),
      names('ON SCREEN', [['', 'The key with the house lights up in the same colour in every window, on the desk the ring round the owl. So you see it when the board\'s own light looks the other way.']]),
      names('TWO AT ONCE', [['', 'The one higher up in the figure wins.']]),
      names('HOW LONG', [['TOUCH', 'till you touch the screen, a minute at most.'], ['10 S', 'ten seconds.'], ['WHILE', 'as long as it lasts.'], ['', 'A touch on the screen puts it out in any case.']]),
      names('BRIGHTNESS', [['', 'LOW, MID or HIGH. This little light is very strong: LOW is for the bedroom.']]),
      names('TEST', [['', 'Red, green and blue, one after another.']]),
      names('NO RED IN THE TEST?', [['', 'Tap RED ON. On some boards the red one is at GPIO 4, on others at GPIO 22, and the radar cannot tell. The test runs again at once.']]),
      names('A LIGHT IS NOT AN ALARM', [['', 'All of it comes from public data. Nothing here is made to wake you when it matters.']]),
    ], 10.2),
  ],
  more: `.says { width: 136mm; } .light { width: 100%; border-collapse: collapse; margin-top: 2.6mm; font-size: 10pt; } .light td:first-child { white-space: nowrap; } .light td { border-bottom: 0.1mm solid #000; padding: 1.75mm 2mm 1.75mm 0; vertical-align: middle; } .light .fig { margin: 0; }
`,
};
