// The board, its live picture on the site and the dashboard round it: how the three go together, and how to open it
const { figure, mark, steps, names, cards, title } = require('../sheet.js');
const { box, path } = require('../parts.js');
const { front, P } = require('./board.js');
const { plates } = require('./the-cover.js');
const screen = require('./screen.js');

const K = 0.555;                                      // mm of the paper to one of the figure

// the computer: the page with the dashboard on it. p: mm of the figure to one of the panel's
const [CX, CY, CW, CH] = [0, 0, 208, 150];
const p = 0.405;
const [DX, DY] = [CX + (CW - 461 * p) / 2, CY + 13];
const computer = box('edge white', CX, CY, CW, CH, 4) + box('line', CX + 5, CY + 5, CW - 10, CH - 10, 1) + path('line', `M${CX + 5} ${CY + 11}h${CW - 10}`)
  + path('edge', `M${CX + 84} ${CY + CH}l-4 13h48l-4 -13M${CX + 62} ${CY + CH + 13}h84`)
  + `<g transform="translate(${DX} ${DY}) scale(${p})" style="--mm: ${(1 / K / p).toFixed(4)}px">${plates(K * p)}</g>`;

// the board, its socket at the left edge
const k = 1.24;
const [BX, BY] = [288, 16];
const px = 400 / P.w / K / k;
const board = `<g transform="translate(${BX} ${BY}) scale(${k})" style="--mm: ${(1 / K / k).toFixed(4)}px">${front(screen('radar', px), px)}</g>`;
const plug = BY + 64.2 * k;
const at = CY + 116;                                   // the socket of the computer
const cable = path('edge', `M${CX + CW + 2} ${at - 3.5}h12v7h-12ZM${BX - 9} ${plug - 3.5}h-12v7h12Z`) + box('edge', BX - 9, plug - 1.9, 10, 3.8) + path('line', `M${CX + CW} ${at}h2`)
  + path('edge', `M${CX + CW + 14} ${at}C${CX + CW + 40} ${at} ${BX - 46} ${plug} ${BX - 21} ${plug}`);

const all = figure([-14, -12, 432, 168], K, cable + computer + board
  + mark(1, BX + 50, BY - 8, 'middle', BX + 50, BY - 6, BX + 50, BY + 5) + mark(2, 245, 74, 'middle', 245, 76, 245, 105)
  + mark(3, DX + 230 * p, -5.5, 'middle', DX + 230 * p, -3.5, DX + 230 * p, DY + 6) + mark(4, DX + 104 * p, -5.5, 'middle', DX + 104 * p, -3.5, DX + 104 * p, DY + 2.5) + mark(5, DX + 356.7 * p, -5.5, 'middle', DX + 356.7 * p, -3.5, DX + 356.7 * p, DY + 6)
  + mark(6, -6, DY + 40 * p + 2, 'end', -5, DY + 40 * p, DX + 6 * p, DY + 40 * p) + mark(7, -6, DY + 250 * p + 2, 'end', -5, DY + 250 * p, DX + 6 * p, DY + 250 * p));

module.exports = {
  name: 'THE RADAR AND THE SITE',
  large: true,
  sheets: [title('The radar at the right, the same radar on the site at the left') + all + cards([
    names('ONE RADAR, TWO PLACES', [
      ['1 THE RADAR', 'It works by itself, with the site or without it.'],
      ['2 THE CABLE', 'One that carries data, not only power. All that you do on the site goes through it.'],
      ['3 THE LIVE SHEET', 'What is on the paper, here, now, and larger.'],
      ['4 THE PRINTER', 'What it is doing at the moment.'],
      ['5 THE KEYS', 'MENU, the dial and EXIT, as at the edge of the board.'],
      ['6 WHAT IS ALWAYS THERE', 'Alerts and WiFi. At the right the window.'],
      ['7 THE PANEL', 'The settings of the window that is on the paper.'],
    ]),
    names('THEY GO TOGETHER', [
      ['TURN A KNOB', 'The radar remembers it at once, and prints it as soon as it can.'],
      ['PRESS A KEY', 'On the board or here: it is the same key.'],
      ['OPEN ANOTHER WINDOW', 'On either of them: its panel comes out under the sheet by itself.'],
      ['PULL THE CABLE OUT', 'The radar goes on with all you have set.'],
    ]),
    steps('OPEN IT', [
      'Plug the radar into a computer. A phone cannot do this.',
      'Open fly.owlos.sk in Chrome or Edge, and press [CONNECT A DEVICE].',
      'Pick the port in the window that comes up. The radar may start again: that is normal.',
      'Under its picture on the site press [SETTINGS].',
    ]),
    names('NO RADAR YET?', [['', 'There is a demo on the site, with a dashboard and a made-up sky. Every switch of it works.']]),
  ], 9.4)],
};
