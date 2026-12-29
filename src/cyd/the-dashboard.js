// The dashboard on the site: what is always there, and how a hand works it
const { figure, mark, list, title } = require('../sheet.js');
const drawing = require('../drawing.js');
const { box } = require('./board.js');
const live = require('./live.js');
const NEAR = require('./near.js');
const hands = require('../the-hands.js');

const S = 0.522;
const pic = (name, x, y, w, h) => drawing(__dirname, `pics/${name}.svg`, x - 1, y - 1, w + 2, h + 2);
const keys = [56, 90, 124, 158, 192];
const all = figure([-15, -15, 476, 208], S, pic('says', 0, 0, 88, 165) + live(1 / S) + pic('hands', 373, 0, 88, 165) + pic('pick', 0, 165, 461, 25.7)
  + box('line', 306, 171.3, 112, 13, 1.5) + `<text class="glass" x="310" y="179.500" font-size="4.6">Find a setting</text>`
  + mark(1, -9, 25.6, 'end', -7.5, 23, 23.5, 23) + mark(2, -9, 54, 'end', -7.5, 51.5, 5.5, 51.5) + mark(3, -9, 84.6, 'end', -7.5, 82, 6.2, 82) + mark(4, -9, 132, 'end', -7.5, 129.5, 14.5, 129.5)
  + mark(5, 230.5, -6.5, 'middle', 230.5, -5, 230.5, 10)
  + mark(6, 467.5, 38.6, 'start', 466.5, 36, 436, 36, 429, 40)
  + mark(7, 370.8, -6.5, 'middle', 370.8, -5, 370.8, 123.5, 389, 123.5) + mark(8, 467.5, 124, 'start', 466.5, 121.4, 437.4, 121.4) + mark(9, 467.5, 152.2, 'start', 466.5, 149.6, 436, 149.6)
  + mark(10, 22, 206, 'middle', 22, 199.5, 22, 188)
  + `<polyline class="lead" points="${keys[0]} 189.500 ${keys[0]} 194 ${keys[4]} 194 ${keys[4]} 189.5"/>` + mark(11, 124, 206, 'middle', 124, 199.5, 124, 194)
  + mark(12, 263, 206, 'middle', 263, 199.5, 263, 187) + mark(13, 362, 206, 'middle', 362, 199.5, 362, 184.3) + mark(14, 440, 206, 'middle', 440, 199.5, 440, 188));
const one = title('The live screen and what is always round it') + all + list([
  ['MASTER CAUTION', 'Blinks when any of the alerts under it lights up. Press it to say: I have seen it.'],
  ['ALERTS', 'SOS 7700: a plane round home sends 7500, 7600 or 7700. NO DATA: no WiFi or no answer. STORM: gusts from 75 km/h, or thunder. PRESSURE: 6 hPa in 12 hours. AIR: poor or worse. RADIATION: stays dark, nobody sends it.'],
  ['LAMPS', 'A plane you watch comes in range, takes off, lands. NEAR: any plane in the air close to home.'],
  ['WIFI', 'How well the board hears the network. The further right, the better.'],
  ['SCREEN', 'The board\'s own screen, live. A click here is a finger there.'],
  ['WINDOW', 'What the screen shows. Turn it, and the board goes there; touch the board, and the knob goes along. SCAN is WIFI SCAN.'],
  ['BACKLIGHT', 'How bright the screen is.'],
  ['NIGHT', 'The same from dusk till dawn at home, never brighter than BACKLIGHT. OFF: as by day.'],
  ['THE TWO LAMPS', 'The one is lit whose slider holds now: by day that of BACKLIGHT, after dusk that of NIGHT.'],
  ['THE WINDOW\'S KEY', 'Bears the name of the window on the screen and brings its settings back.'],
  ['THE BOARD\'S KEYS', 'What is one for all the windows: SCREEN, UNITS, ALARM, DATA, BOARD.'],
  ['PICKED', 'The plane or the ship you clicked, and the key to its instruments. Nobody is picked? The key takes the nearest.'],
  ['FIND A SETTING', 'Type a word: the panel that has it comes out, and it is framed there.'],
  ['CLOSE', 'The settings go away, the board stays.'],
], 4);

module.exports = {
  name: 'THE DASHBOARD',
  sheets: [one, hands(__dirname, NEAR, '2.8" CYD')],
  more: hands.more,
};
