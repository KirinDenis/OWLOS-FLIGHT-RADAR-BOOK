// The dashboard on the site: what is always there, and how a hand works it
const { figure, mark, list, title } = require('../sheet.js');
const drawing = require('../drawing.js');
const { box } = require('./board.js');
const { radar } = require('./glass.js');
const NEAR = require('./near.js');
const hands = require('../the-hands.js');

const S = 0.522;
const pic = (name, x, y, w, h) => drawing(__dirname, `pics/${name}.svg`, x - 1, y - 1, w + 2, h + 2);
const screen = box('line', 96.5, 2, 268, 161, 1.5) + box('edge', 92.5, 0, 276, 164.5, 5) + `<svg x="97" y="2.500" width="267" height="160" viewBox="0 0 800 480">${radar(800 / 267 / S)}</svg>`;
const keys = [56, 90, 124, 158, 192];
const all = figure([-15, -15, 476, 208], S, pic('says', 0, 0, 88, 165) + screen + pic('hands', 373, 0, 88, 165) + pic('pick', 0, 165, 461, 25.7)
  + box('line', 306, 171.3, 112, 13, 1.5) + `<text class="glass" x="310" y="179.500" font-size="4.6">Find a setting</text>`
  + mark(1, -9, 25.6, 'end', -7.5, 23, 23.5, 23) + mark(2, -9, 54, 'end', -7.5, 51.5, 5.5, 51.5) + mark(3, -9, 84.6, 'end', -7.5, 82, 6.2, 82) + mark(4, -9, 132, 'end', -7.5, 129.5, 14.5, 129.5)
  + mark(5, 230.5, -6.5, 'middle', 230.5, -5, 230.5, 10)
  + mark(6, 467.5, 38.6, 'start', 466.5, 36, 436, 36, 429, 40)
  + mark(7, 370.8, -6.5, 'middle', 370.8, -5, 370.8, 122, 380.4, 122) + mark(8, 467.5, 93.5, 'start', 466.5, 90.9, 432, 90.9, 419.8, 97) + mark(9, 467.5, 114.6, 'start', 466.5, 112, 456, 112) + mark(10, 467.5, 149.6, 'start', 466.5, 147, 457, 147)
  + mark(11, 22, 206, 'middle', 22, 199.5, 22, 188)
  + `<polyline class="lead" points="${keys[0]} 189.500 ${keys[0]} 194 ${keys[4]} 194 ${keys[4]} 189.5"/>` + mark(12, 124, 206, 'middle', 124, 199.5, 124, 194)
  + mark(13, 263, 206, 'middle', 263, 199.5, 263, 187) + mark(14, 362, 206, 'middle', 362, 199.5, 362, 184.3) + mark(15, 440, 206, 'middle', 440, 199.5, 440, 188));
const one = title('The live screen and what is always round it') + all + list([
  ['MASTER CAUTION', 'Blinks when any of the alerts under it lights up. Press it to say: I have seen it.'],
  ['ALERTS', 'SOS 7700: a plane round home sends 7500, 7600 or 7700. NO DATA: no WiFi or no answer. STORM: gusts from 75 km/h, or thunder. PRESSURE: 6 hPa in 12 hours. AIR: poor or worse. RADIATION: stays dark, nobody sends it.'],
  ['LAMPS', 'A plane you watch comes in range, takes off, lands. NEAR: any plane in the air close to home.'],
  ['WIFI', 'How well the board hears the network. The further right, the better.'],
  ['SCREEN', 'The board\'s own screen, live. A click here is a finger there.'],
  ['WINDOW', 'What the screen shows. Turn it, and the board goes there; touch the board, and the knob goes along.'],
  ['BACKLIGHT', 'How bright the screen is. Of the two lamps the one is lit that counts now.'],
  ['NIGHT', 'The same from dusk till dawn at home, never brighter than BACKLIGHT. OFF: as by day.'],
  ['DIMS BY', 'PICTURE darkens what is drawn: it works on any board. GPIO 6 turns down the light itself, for boards with a wire soldered there.'],
  ['CHECK GPIO 6', 'Lights up while the light is turned down by GPIO 6. Nothing changes on the board? There is no wire: put DIMS BY at PICTURE.'],
  ['THE WINDOW\'S KEY', 'Bears the name of the window on the screen and brings its settings back.'],
  ['THE BOARD\'S KEYS', 'What is one for all the windows: SCREEN, UNITS, ALARM, DATA, BOARD.'],
  ['PICKED', 'The plane or the ship you clicked, and the key to its instruments.'],
  ['FIND A SETTING', 'Type a word: the panel that has it comes out, and it is framed there.'],
  ['CLOSE', 'The settings go away, the board stays.'],
], 4);

module.exports = {
  name: 'THE DASHBOARD',
  sheets: [one, hands(__dirname, NEAR, '7" Waveshare Touch-LCD-7')],
  more: hands.more,
};
