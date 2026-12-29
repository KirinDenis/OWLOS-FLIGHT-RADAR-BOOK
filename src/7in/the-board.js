// The board itself, before anything is switched on
const { figure, mark, size, list, title, next } = require('../sheet.js');
const { board, back, front, PANEL, EARS, AT, VIEW, box, path, ring, silk } = require('./board.js');
const { desk } = require('./glass.js');

/* --- sheet one: the front, the back, the first cable --- */

const S = 0.57;
const GAP = 34;                                        // between the two of them, mm of the board
const B = 192.96 + GAP;                                // where the back begins
const [px, py] = PANEL;
const both = figure([-13, -14, B + 192.96 + 13, 124], S, front(desk(800 / 154.88 / S))
  + size('x', 0, 192.96, 119, '192.96', S, [[0, 105, 121], [192.96, 105, 121]]) + size('y', 0, 110.76, -7, '110.76', S, [[0, 6, -9], [110.76, 6, -9]])
  + mark(1, 9.5, -7, 'middle', 9.5, -5, 9.5, 30) + mark(2, 74, -7, 'middle', 74, -5, 74, 25)
  + `<g transform="translate(${B} 0)">${back()}`
  + size('x', px + EARS[0][0], px + EARS[1][0], 119, '126.20', S, [[px + EARS[0][0], 96, 121], [px + EARS[1][0], 96, 121]])
  + size('y', py + EARS[0][1], py + EARS[2][1], 200, '65.65', S, [[py + EARS[0][1], px + 151, 202], [py + EARS[2][1], px + 151, 202]])
  + mark(4, px + 40, -7, 'middle', px + 40, -5, px + 40, py + 24.45) + mark(3, px + 19.76, -7, 'middle', px + 19.76, -5, px + 19.76, 19) + mark(5, px + 112, -7, 'middle', px + 112, -5, px + 90, 9)
  + '</g>');

const plug = (x, y) => box('line white', x - 8.6, y - 4.1, 8, 8.2, 1) + path('edge white', `M${x - 27} ${y - 5.2}H${x - 10.4}Q${x - 8.6} ${y - 5.2} ${x - 8.6} ${y - 3.4}V${y + 3.4}Q${x - 8.6} ${y + 5.2} ${x - 10.4} ${y + 5.2}H${x - 27}Q${x - 30} ${y + 5.2} ${x - 30} ${y + 2.2}V${y - 2.2}Q${x - 30} ${y - 5.2} ${x - 27} ${y - 5.2}Z`)
  + path('thin', `M${x - 24} ${y - 3}v6M${x - 21.5} ${y - 3}v6M${x - 19} ${y - 3}v6`);
// the cable from one plug to the other: a black line, and a white one in it
const wire = (d) => `<path d="${d}" style="stroke-width: 2.7"/><path d="${d}" style="stroke-width: 2.25; stroke: #fff"/>`;
const computer = (x, y) => box('edge white', x, y, 46, 30, 1.6) + box('line', x + 2, y + 2, 42, 25.6, 0.4) + path('edge white', `M${x - 6} ${y + 35}L${x} ${y + 30.4}H${x + 46}L${x + 52} ${y + 35}V${y + 37}H${x - 6}Z`)
  + path('line', `M${x - 6} ${y + 35}H${x + 52}`) + box('line', x + 5, y + 5, 21, 12.6, 0.4) + box('thin', x + 28, y + 5, 13, 5.4, 0.3) + box('thin', x + 28, y + 12.2, 13, 5.4, 0.3) + box('thin', x + 5, y + 19.6, 36, 5.4, 0.3) + ring('thin', x + 12, y + 11.3, 4.6);

// the left lower part of the board alone: the two sockets, the switch
const R = 0.87;
const cut = 'M-6 13V76H80C78 66 82 58 78 50S82 34 76 26S79 17 75 13Z';
const cable = figure([-112, 8, 86, 82], R, `<clipPath id="part"><path d="${cut}"/></clipPath><g clip-path="url(#part)">${board()}</g>${path('thin', 'M80 76C78 66 82 58 78 50S82 34 76 26S79 17 75 13')}${path('thin', 'M0 13H75')}`
  + computer(-106, 20) + wire('M-31 22.2C-46 22.2-30 55.6-46 55.6') + box('line white', -54, 53.400, 5, 4.4, 0.5) + box('line white', -50.6, 52.8, 6.4, 5.6, 1) + plug(-1.2, 22.2)
  + mark('A', 69, 81, 'middle', 69, 77.6, 69, 73.6) + mark('B', -18, 11.6, 'middle', -18, 13, -18, 17) + mark('C', -83, 15, 'middle', -83, 16.4, -83, 20));

const one = title('The front and the back, millimetres') + both + list([
  ['GLASS', 'Works by touch, one finger is enough.'],
  ['SCREEN', '800 by 480 points, 7 inches from corner to corner.'],
  ['THREADS, M3', 'Four of them, for a case or a stand.'],
  ['BOARD', 'The computer behind the glass. All of its sockets are on the next page.'],
  ['TOUCH RIBBON', 'Thin and soft. Hold the radar by the edges of the glass, not by this.'],
], 3) + next('The first cable') + `<div class="two">${cable}<ol class="steps">${[
  ['A', 'THE SWITCH AT UART1', 'It is at the lower edge, beside BOOT. At UART2 the site gets no answer.'],
  ['B', 'THE CABLE IN THE UPPER SOCKET', 'The one marked UART1, not the one marked USB. The cable has to carry data: one that only charges will not do.'],
  ['C', 'THE COMPUTER, WITH CHROME OR EDGE', 'Open fly.owlos.sk there. The site writes the firmware, then you give it your WiFi and your home.'],
  ['', 'AFTER THAT', 'The radar lives by itself: any USB charger feeds it, and it goes for its planes over WiFi. The cable to the computer is for the settings and the live twin.'],
].map(([n, name, text]) => `<li><i>${n}</i><div><b>${name}</b><br>${text}</div></li>`).join('')}</ol></div>`;

/* --- sheet two: every socket and button --- */

const K = 1.22;
const [X, Y] = [106, 73];
const L = (n, y, x1, y1 = y) => mark(n, -13, y + 1, 'end', -12, y, ...(y1 === y ? [] : [-8, y]), x1, y1);
const Q = (n, y, x1, y1 = y) => mark(n, X + 13, y + 1, 'start', X + 12, y, ...(y1 === y ? [] : [X + 8, y]), x1, y1);
const D = (n, x, y1, x1 = x) => mark(n, x, Y + 11.500, 'middle', x, Y + 7.8, x1, y1);
const U = (n, x, y1, x1 = x) => mark(n, x, -8, 'middle', x, -7, x1, y1);
const large = figure([-22, -12, X + 22, Y + 13], K, board()
  + L(1, 22.2, -1.2) + L(2, 37.33, -1.2) + L(3, 57, 2.2) + D(4, 48.4, 74.1) + D(5, 59.4, 74.1) + D(6, 69, 74)
  + D(7, 87.8, 72.8) + mark('', 0, 0, 'middle', 87.8, Y + 5, 99.400, Y + 5, 99.4, 72.8) + Q(8, 57.4, 104.8, 54.8) + Q(9, 45, 104.6) + Q(10, 35.8, 107.3) + Q(11, 27.7, 107.3) + Q(12, 19.7, 107.3) + Q(13, 11.8, 107.3)
  + U(14, 71.2, 9.4) + U(15, 57.3, 5.6) + U(16, 90.57, 1.4) + U(17, 21, 0.5) + L(18, 8.3, -0.6) + D(19, 40, 60, 47)
  + D(20, 54, 52.2));
const two = title('The board from behind') + large + list([
  ['UART1', 'USB-C, the one for the site: firmware, settings, the live twin. It feeds the board too.'],
  ['USB', 'The chip\'s own USB-C. It feeds the board, but the radar does not listen to the site here.'],
  ['CHIP', 'ESP32-S3: the computer and the WiFi. Its end at the edge of the board is the aerial: keep metal away from there.'],
  ['RESET', 'Starts the radar again. All settings stay.'],
  ['BOOT', 'Held while RESET is pressed, the board waits for new firmware. The site does that by itself: this is for the day it cannot.'],
  ['UART SWITCH', 'Leave it at UART1.'],
  ['120R', 'A resistor for the end of a long RS-485 or CAN line. The radar uses neither.'],
  ['LIGHTS', 'POWER: it is fed. CHARGE: the battery fills. DONE: it is full.'],
  ['BATTERY', 'One lithium cell of 3.7 V, plug PH2.0. The board charges it. Look first which wire is plus.'],
  ['RS-485', 'For other machines. The radar leaves it alone.'],
  ['I2C', 'The bus the touch is on. The radar reads nothing else there.'],
  ['CAN', 'The bus of cars. Not used.'],
  ['SENSOR', 'Its pin AD is GPIO 6: from here goes the wire for those who dim the light itself (DIMS BY on the dashboard).'],
  ['I2C LEVEL', '3.3 or 5 volts for what hangs on I2C.'],
  ['TOUCH RIBBON', 'From the glass.'],
  ['SCREWS', 'Four, they hold the board on the screen.'],
  ['CARD', 'For a microSD card, it goes in from above. The radar needs none.'],
  ['UART2', 'The same line as UART1, on a plug of four pins.'],
  ['VCOM', 'Set at the factory for this very screen. Leave it.'],
  ['SCREEN RIBBON', 'Do not pull it.'],
], 4);

module.exports = {
  name: 'THE BOARD',
  sheets: [one, two],
  more: '.two .fig { margin: 0; } .steps { width: 74mm; margin-top: 6mm; } .steps li { margin-bottom: 2.2mm; }',
};
