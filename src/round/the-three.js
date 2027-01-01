// The board, its live picture on the site and the dashboard round it: how the three go together, and how to open it
const { figure, mark, steps, names, cards, title } = require('../sheet.js');
const drawing = require('../drawing.js');
const { box, path } = require('../parts.js');
const { BOARDS } = require('./board.js');
const screen = require('./screen.js');
const live = require('./live.js');

const K = 0.57;                                       // mm of the paper to one of the figure

// the computer: the page with the dashboard on it. p: mm of the figure to one of the panel's
const [CX, CY, CW, CH] = [0, 0, 208, 150];
const p = 0.405;
const [DX, DY] = [CX + (CW - 461 * p) / 2, CY + 13];
const plate = (name, x, y, w, h) => drawing(__dirname, `pics/small-${name}.svg`, DX + (x - 1) * p, DY + (y - 1) * p, (w + 2) * p, (h + 2) * p);
const computer = box('edge white', CX, CY, CW, CH, 4) + box('line', CX + 5, CY + 5, CW - 10, CH - 10, 1) + path('line', `M${CX + 5} ${CY + 11}h${CW - 10}`)
  + path('edge', `M${CX + 84} ${CY + CH}l-4 13h48l-4 -13M${CX + 62} ${CY + CH + 13}h84`)
  + plate('says', 0, 0, 88, 165) + plate('left', 88, 0, 92, 165) + plate('right', 281, 0, 92, 165) + `<g transform="translate(${DX} ${DY}) scale(${p})">${live(1 / K / p)}</g>` + plate('hands', 373, 0, 88, 165)
  + plate('pick', 0, 165, 461, 25.7) + plate('radar', 0, 191, 461, 109);

// the board, its socket at the foot
const k = 2.05;
const [BX, BY] = [326, 52];
const px = 1 / K / k / 32.4 * 240;
const board = `<g transform="translate(${BX} ${BY}) scale(${k})" style="--mm: ${(1 / K / k).toFixed(4)}px">${BOARDS.elecrow.front(screen('radar', px))}</g>`;
const foot = BY + 21.05 * k;                           // where the plug goes in
const at = CY + 116;                                   // the socket of the computer
const cable = path('edge', `M${CX + CW + 2} ${at - 3.5}h12v7h-12ZM${BX - 3.5} ${foot + 9}v12h7v-12Z`) + box('edge', BX - 1.9, foot - 1, 3.8, 10) + path('line', `M${CX + CW} ${at}h2`)
  + path('edge', `M${CX + CW + 14} ${at}C${CX + CW + 50} ${at} ${CX + CW + 40} ${foot + 46} ${BX - 40} ${foot + 46}S${BX} ${foot + 40} ${BX} ${foot + 21}`);

const all = figure([-14, -12, 392, 168], K, cable + computer + board
  + mark(1, BX + 52, BY - 40, 'start', BX + 51, BY - 42.4, BX + 32, BY - 30) + mark(2, 258, foot + 26, 'middle', 258, foot + 28, 258, foot + 43)
  + mark(3, DX + 230 * p, -5.5, 'middle', DX + 230 * p, -3.5, DX + 230 * p, DY + 6) + mark(4, DX + 114 * p, -5.5, 'middle', DX + 114 * p, -3.5, DX + 114 * p, DY + 4)
  + mark(5, DX + 44 * p, -5.5, 'middle', DX + 44 * p, -3.5, DX + 44 * p, DY + 2) + mark(6, -6, DY + 250 * p + 2, 'end', -5, DY + 250 * p, DX + 6 * p, DY + 250 * p));

module.exports = {
  name: 'THE RADAR AND THE SITE',
  large: true,
  sheets: [title('The radar at the right, the same radar on the site at the left') + all + cards([
    names('ONE RADAR, TWO PLACES', [
      ['1 THE RADAR', 'It works by itself, with the site or without it.'],
      ['2 THE CABLE', 'One that carries data, not only power. All that you do on the site goes through it.'],
      ['3 THE LIVE GLASS', 'What is on the radar, here, now, and larger. A click on it is a finger on the glass.'],
      ['4 ROUND THE GLASS', 'Six instruments of the plane you picked, or of the nearest.'],
      ['5 WHAT IS ALWAYS THERE', 'Alerts and WiFi at the left, the window and the units at the right.'],
      ['6 THE PANEL', 'The settings of the window that is on the glass.'],
    ]),
    names('THEY GO TOGETHER', [
      ['TURN A KNOB', 'The radar does it at once, and remembers it.'],
      ['TOUCH THE RADAR', 'The live glass and the switches go along.'],
      ['OPEN ANOTHER WINDOW', 'On either of them: its panel comes out under the glass by itself.'],
      ['PULL THE CABLE OUT', 'The radar goes on with all you have set.'],
      ['ALL THREE BOARDS', 'The CrowPanel is drawn. The dashboard of the other two is the same.'],
    ]),
    steps('OPEN IT', [
      'Plug the radar into a computer. A phone cannot do this.',
      'Open fly.owlos.sk in Chrome or Edge, and press [CONNECT A DEVICE].',
      'Pick the port in the window that comes up. The radar may start again: that is normal.',
      'Under its picture on the site press [SETTINGS].',
    ]),
    names('NO RADAR YET?', [['', 'There is a demo on the site, with a dashboard and a made-up sky. Every switch of it works.']]),
  ], 9.7)],
};
