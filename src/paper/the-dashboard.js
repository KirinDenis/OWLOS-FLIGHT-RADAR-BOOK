// The dashboard on the site: what is always there, how a hand works it, and the printer and the keys at the sides of the sheet
const { figure, mark, list, names, cards, title } = require('../sheet.js');
const drawing = require('../drawing.js');
const { box } = require('../parts.js');
const live = require('./live.js');
const NEAR = require('./near.js');
const hands = require('../the-hands.js');

const S = 0.522;
const pic = (name, x, y, w, h) => drawing(__dirname, `pics/${name}.svg`, x - 1, y - 1, w + 2, h + 2);
const keys = [56, 192];
const all = figure([-15, -15, 476, 208], S, pic('says', 0, 0, 88, 165) + pic('print', 88, 0, 32.6, 165) + pic('own', 340.4, 0, 32.6, 165) + live(1 / S) + pic('hands', 373, 0, 88, 165) + pic('pick', 0, 165, 461, 25.7)
  + box('line', 306, 171.3, 112, 13, 1.5) + `<text class="glass" x="310" y="179.500" font-size="4.6">Find a setting</text>`
  + mark(1, -9, 25.6, 'end', -7.5, 23, 23.5, 23) + mark(2, -9, 54, 'end', -7.5, 51.5, 5.5, 51.5) + mark(3, -9, 84.6, 'end', -7.5, 82, 10.6, 82) + mark(4, -9, 132, 'end', -7.5, 129.5, 14.5, 129.5)
  + mark(5, 104.3, -6.5, 'middle', 104.3, -5, 104.3, 5.4) + mark(6, 214, -6.5, 'middle', 214, -5, 214, 5) + mark(7, 356.7, -6.5, 'middle', 356.7, -5, 356.7, 14)
  + mark(8, 467.5, 58.6, 'start', 466.5, 56, 436, 56, 429, 51) + mark(9, 467.5, 132.1, 'start', 466.5, 129.5, 446.5, 129.5)
  + mark(10, 22, 206, 'middle', 22, 199.5, 22, 188)
  + `<polyline class="lead" points="${keys[0]} 189.500 ${keys[0]} 194 ${keys[1]} 194 ${keys[1]} 189.5"/>` + mark(11, 124, 206, 'middle', 124, 199.5, 124, 194)
  + mark(12, 263, 206, 'middle', 263, 199.5, 263, 187) + mark(13, 362, 206, 'middle', 362, 199.5, 362, 184.3) + mark(14, 440, 206, 'middle', 440, 199.5, 440, 188));
const one = title('The live sheet and what is always round it') + all + list([
  ['MASTER CAUTION', 'Blinks when any of the alerts under it lights up. Press it to say: I have seen it.'],
  ['ALERTS', 'SOS 7700: a plane round home sends 7500, 7600 or 7700. NO DATA: no WiFi or no answer. STORM: gusts from 75 km/h, or thunder. PRESSURE: 6 hPa in 12 hours. AIR: poor or worse. RADIATION: stays dark, nobody sends it.'],
  ['LAMPS', 'A plane you watch comes in range, takes off, lands.'],
  ['WIFI', 'How well the board hears the network. The further right, the better.'],
  ['PAPER', 'What the printer is doing. The sheet THE PRINTER AND THE KEYS tells more.'],
  ['THE SHEET', 'The board\'s own paper, live. It has no touch: a click on it does nothing, as on the board.'],
  ['THE KEYS', 'The three at the edge of the board.'],
  ['WINDOW', 'What is on the paper. Turn it, and the board goes there; go there on the board, and the knob goes along. SCAN is WIFI SCAN.'],
  ['MINUTES', 'How long till the whole sheet is printed anew.'],
  ['THE WINDOW\'S KEY', 'Bears the name of the window on the paper and brings its settings back.'],
  ['THE BOARD\'S KEYS', 'What is one for all the windows: SCREEN, UNITS, ALARM, DATA, BOARD.'],
  ['PICKED', 'The plane or the ship you picked with the dial, and the key to its instruments. Nobody is picked? The key takes the nearest.'],
  ['FIND A SETTING', 'Type a word: the panel that has it comes out, and it is framed there.'],
  ['CLOSE', 'The settings go away, the board stays.'],
], 4);

// the two narrow plates either side of the sheet, and the dial of the minutes, larger
const B = 0.6;
const [OX, HX] = [252.4, 306];                         // where the keys and the last plate stand here
const L = (n, y, x) => mark(n, -7, y + 2.2, 'end', -5.6, y, x, y);
const K = (n, y, x) => mark(n, 293.5, y + 2.2, 'start', 292.3, y, OX + x, y);
const sides = figure([-14, -3, 406, 168], B, pic('print', 0, 0, 32.6, 165) + `<g transform="translate(-88 0)">${live(1 / B)}</g>` + pic('own', OX, 0, 32.6, 165) + pic('hands', HX, 0, 88, 165)
  + L(1, 25, 2.6) + L(2, 40, 2.6) + L(3, 101, 11.6) + K(4, 27.5, 24.4) + K(5, 80.5, 28) + K(6, 137.5, 24.4) + mark(7, 399, 131.7, 'start', 397.8, 129.5, HX + 73.4, 129.5));
const say = (head, text) => names(head, [['', text]]);
const beside = {
  name: 'THE PRINTER AND THE KEYS',
  large: true,
  sheets: [title('At the left what the printer is doing, at the right the three keys of the board')
    + sides + list([
      ['PRINTING', 'Lit while the paper is being printed. The keys wait as long.'],
      ['KEYS WAIT', 'You have turned or pressed something. The board waits till you have finished, then it prints once.'],
      ['SECONDS', 'Falls from 5 to 0. At 0 the board looks whether anything has moved, and prints only that.'],
      ['MENU', 'Back to the desk. Held: ABOUT, with the version and the way to the site.'],
      ['DIAL', 'Turned: the range, the page, or the next one in the list. Pressed: picks. Held: waits for this plane from now on.'],
      ['EXIT', 'Lets go of what is picked, then back to the desk.'],
      ['MINUTES', 'To the next whole sheet. It comes every ten, with a flash, and wipes away what old prints have left.'],
    ], 4, 1, 9.9)
    + cards([
      say('WHAT A KEY DOES NOW', 'The strip at the right edge of the sheet says it, beside each key. Nothing written there: the key does nothing here.'),
      say('TURN IT WITH THE MOUSE', 'Take the dial and pull it round, or turn the wheel over it. The strip counts along, and two seconds after the last click the sheet is printed.'),
      say('A PICKED PLANE', 'Its instruments come out below by themselves, and go when you let go of it.'),
    ], 10.2)],
};

module.exports = [{
  name: 'THE DASHBOARD',
  sheets: [one, hands(__dirname, NEAR, '4.2" paper')],
  more: hands.more,
}, beside];
