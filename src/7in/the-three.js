// The board, its live picture on the site and the dashboard round it: how the three go together, and how to open it
const { figure, line, mark, steps, names, cards, title } = require('../sheet.js');
const drawing = require('../drawing.js');
const { box, path } = require('./board.js');
const { radar } = require('./glass.js');

const K = 0.598;                                       // mm of the paper to one of the figure
const glass = (x, y, w, h) => `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 800 480">${radar(800 / w / K)}</svg>`;

// the board: its glass, the picture on it
const [BX, BY, BW, BH] = [0, 62, 138, 79];
const board = box('edge white', BX, BY, BW, BH, 3) + box('line', BX + 13.6, BY + 8, 110.8, 62, 0.6) + glass(BX + 14, BY + 8, 110, 62);

// the computer: the page with the dashboard on it. p: mm of the figure to one of the panel's
const [CX, CY, CW, CH] = [204, 0, 208, 150];
const p = 0.405;
const [DX, DY] = [CX + (CW - 461 * p) / 2, CY + 13];
const plate = (name, x, y, w, h) => drawing(__dirname, `pics/small-${name}.svg`, DX + (x - 1) * p, DY + (y - 1) * p, (w + 2) * p, (h + 2) * p);
const computer = box('edge white', CX, CY, CW, CH, 4) + box('line', CX + 5, CY + 5, CW - 10, CH - 10, 1) + path('line', `M${CX + 5} ${CY + 11}h${CW - 10}`)
  + path('edge', `M${CX + 84} ${CY + CH}l-4 13h48l-4 -13M${CX + 62} ${CY + CH + 13}h84`)
  + plate('says', 0, 0, 88, 165) + box('line', DX + 92.5 * p, DY, 276 * p, 164.5 * p, 1.4) + glass(DX + 97 * p, DY + 2.5 * p, 267 * p, 160 * p) + plate('hands', 373, 0, 88, 165)
  + plate('pick', 0, 165, 461, 25.7) + plate('radar', 0, 191, 461, 109);

const cable = path('edge', `M${BX + BW} ${BY + 18}h9M${BX + BW + 9} ${BY + 14.5}h12v7h-12ZM${CX - 14} ${BY + 14.5}h12v7h-12Z`) + path('edge', `M${BX + BW + 21} ${BY + 18}C${BX + BW + 34} ${BY + 18} ${BX + BW + 24} ${BY + 34} ${BX + BW + 34} ${BY + 34}S${CX - 24} ${BY + 18} ${CX - 14} ${BY + 18}`)
  + path('line', `M${CX - 2} ${BY + 18}h2`);

const all = figure([-12, -12, 424, 168], K, cable + board + computer
  + mark(1, 24, BY - 8, 'middle', 24, BY - 6, 24, BY) + mark(2, 171, BY - 8, 'middle', 171, BY - 6, 171, BY + 28)
  + mark(3, DX + 230 * p, -5.5, 'middle', DX + 230 * p, -3.5, DX + 230 * p, DY + 12) + mark(4, DX + 40 * p, -5.5, 'middle', DX + 40 * p, -3.500, DX + 40 * p, DY + 2) + mark(5, 418, DY + 250 * p + 2, 'start', 417, DY + 250 * p, DX + 455 * p, DY + 250 * p));

module.exports = {
  name: 'THE RADAR AND THE SITE',
  large: true,
  sheets: [title('The radar at the left, the same radar on the site at the right') + all + cards([
    names('ONE RADAR, TWO PLACES', [
      ['1 THE RADAR', 'It works by itself, with the site or without it.'],
      ['2 THE CABLE', 'The upper socket, UART1. All that you do on the site goes through it.'],
      ['3 THE LIVE SCREEN', 'The screen of the radar, here, now. A click on it is a finger on the glass.'],
      ['4 WHAT IS ALWAYS THERE', 'Alerts and WiFi at the left, the window and the brightness at the right.'],
      ['5 THE PANEL', 'The settings of the window that is on the screen.'],
    ]),
    names('THEY GO TOGETHER', [
      ['TURN A KNOB', 'The radar does it at once, and remembers it.'],
      ['TOUCH THE RADAR', 'The live screen and the switches go along.'],
      ['OPEN ANOTHER WINDOW', 'On either of them: its panel comes out under the screen by itself.'],
      ['PULL THE CABLE OUT', 'The radar goes on with all you have set.'],
    ]),
    steps('OPEN IT', [
      'Plug the radar into a computer. A phone cannot do this.',
      'Open fly.owlos.sk in Chrome or Edge, and press [CONNECT A DEVICE].',
      'Pick the port in the window that comes up. The radar may start again: that is normal.',
      'Under its picture on the site press [SETTINGS].',
    ]),
    names('NO RADAR YET?', [['', 'There is a demo on the site, with the same dashboard and a made-up sky. Every switch of it works.']]),
  ], 9.8)],
};
