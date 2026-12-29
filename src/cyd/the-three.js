// The board, its live picture on the site and the dashboard round it: how the three go together, and how to open it
const { figure, mark, steps, names, cards, title } = require('../sheet.js');
const drawing = require('../drawing.js');
const { BOARDS, front, box, path } = require('./board.js');
const screen = require('./screen.js');
const live = require('./live.js');

const K = 0.586;                                       // mm of the paper to one of the figure

// the computer: the page with the dashboard on it. p: mm of the figure to one of the panel's
const [CX, CY, CW, CH] = [0, 0, 208, 150];
const p = 0.405;
const [DX, DY] = [CX + (CW - 461 * p) / 2, CY + 13];
const plate = (name, x, y, w, h) => drawing(__dirname, `pics/small-${name}.svg`, DX + (x - 1) * p, DY + (y - 1) * p, (w + 2) * p, (h + 2) * p);
const computer = box('edge white', CX, CY, CW, CH, 4) + box('line', CX + 5, CY + 5, CW - 10, CH - 10, 1) + path('line', `M${CX + 5} ${CY + 11}h${CW - 10}`)
  + path('edge', `M${CX + 84} ${CY + CH}l-4 13h48l-4 -13M${CX + 62} ${CY + CH + 13}h84`)
  + plate('says', 0, 0, 88, 165) + `<g transform="translate(${DX} ${DY}) scale(${p})">${live(1 / K / p)}</g>` + plate('hands', 373, 0, 88, 165)
  + plate('pick', 0, 165, 461, 25.7) + plate('radar', 0, 191, 461, 109);

// the board, its socket towards the computer
const B = BOARDS[28];
const k = 1.5;
const [BX, BY] = [278, 58];
const mm = 1 / K / k;
const board = `<g transform="translate(${BX} ${BY}) scale(${k})" style="--mm: ${mm.toFixed(4)}px">${front(B, screen(1, 'radar', mm / B.front.picture[2] * 320), [320, 240])}</g>`;
const at = BY + 15 * k;                                // the middle of its socket
const cable = path('edge', `M${CX + CW + 2} ${at - 21.500}h12v7h-12ZM${BX - 25} ${at - 3.5}h12v7h-12ZM${BX - 13} ${at - 1.9}h11v3.8h-11Z`) + path('line', `M${CX + CW} ${at - 18}h2`)
  + path('edge', `M${CX + CW + 14} ${at - 18}C${CX + CW + 30} ${at - 18} ${BX - 42} ${at} ${BX - 25} ${at}`);

const all = figure([-14, -12, 410, 168], K, cable + computer + board
  + mark(1, 366, BY - 10, 'middle', 366, BY - 8, 366, BY) + mark(2, 236, at - 32, 'middle', 236, at - 30, 236, at - 10.7)
  + mark(3, DX + 230 * p, -5.5, 'middle', DX + 230 * p, -3.5, DX + 230 * p, DY + 12) + mark(4, DX + 40 * p, -5.5, 'middle', DX + 40 * p, -3.500, DX + 40 * p, DY + 2) + mark(5, -6, DY + 250 * p + 2, 'end', -5, DY + 250 * p, DX + 6 * p, DY + 250 * p));

module.exports = {
  name: 'THE RADAR AND THE SITE',
  large: true,
  sheets: [title('The radar at the right, the same radar on the site at the left') + all + cards([
    names('ONE RADAR, TWO PLACES', [
      ['1 THE RADAR', 'It works by itself, with the site or without it.'],
      ['2 THE CABLE', 'One that carries data, not only power. All that you do on the site goes through it.'],
      ['3 THE LIVE SCREEN', 'The screen of the radar, here, now. A click on it is a finger on the glass.'],
      ['4 WHAT IS ALWAYS THERE', 'Alerts and WiFi at the left, the window and the brightness at the right.'],
      ['5 THE PANEL', 'The settings of the window that is on the screen.'],
    ]),
    names('THEY GO TOGETHER', [
      ['TURN A KNOB', 'The radar does it at once, and remembers it.'],
      ['TOUCH THE RADAR', 'The live screen and the switches go along.'],
      ['OPEN ANOTHER WINDOW', 'On either of them: its panel comes out under the screen by itself.'],
      ['PULL THE CABLE OUT', 'The radar goes on with all you have set.'],
      ['ALL THREE BOARDS', 'The 2.8\u2033 is drawn. The dashboard of the 3.2\u2033 and the 3.5\u2033 is the same. Where one switch differs, it is said.'],
    ]),
    steps('OPEN IT', [
      'Plug the radar into a computer. A phone cannot do this.',
      'Open fly.owlos.sk in Chrome or Edge, and press [CONNECT A DEVICE].',
      'Pick the port in the window that comes up. The radar may start again: that is normal.',
      'Under its picture on the site press [SETTINGS].',
    ]),
    names('NO RADAR YET?', [['', 'There is a demo on the site, with a dashboard like this one and a made-up sky. Every switch of it works.']]),
  ], 9.8)],
};
