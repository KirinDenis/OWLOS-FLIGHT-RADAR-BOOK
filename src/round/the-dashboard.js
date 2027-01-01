// The dashboard on the site: what is always there, how a hand works it, and the instruments round the glass
const { figure, mark, list, names, cards, title } = require('../sheet.js');
const drawing = require('../drawing.js');
const { box } = require('../parts.js');
const live = require('./live.js');
const NEAR = require('./near.js');
const hands = require('../the-hands.js');

const S = 0.522;
const pic = (name, x, y, w, h) => drawing(__dirname, `pics/${name}.svg`, x - 1, y - 1, w + 2, h + 2);
const keys = [90, 274];
const all = figure([-15, -15, 476, 208], S, pic('says', 0, 0, 88, 165) + pic('left', 88, 0, 92, 165) + pic('right', 281, 0, 92, 165) + live(1 / S) + pic('hands', 373, 0, 88, 165) + pic('pick', 0, 165, 461, 25.7)
  + box('line', 306, 171.3, 112, 13, 1.5) + `<text class="glass" x="310" y="179.500" font-size="4.6">Find a setting</text>`
  + mark(1, -9, 25.6, 'end', -7.5, 23, 23.5, 23) + mark(2, -9, 54, 'end', -7.5, 51.5, 5.5, 51.5) + mark(3, -9, 84.6, 'end', -7.5, 82, 6.2, 82) + mark(4, -9, 132, 'end', -7.5, 129.5, 14.5, 129.5)
  + mark(5, 114, -6.5, 'middle', 114, -5, 114, 4.6) + mark(6, 230.5, -6.5, 'middle', 230.5, -5, 230.5, 5) + mark(7, 346, -6.5, 'middle', 346, -5, 346, 4.6)
  + mark(8, 467.5, 61.6, 'start', 466.5, 59, 434, 59, 427.5, 54) + mark(9, 467.5, 84.6, 'start', 466.5, 82, 457, 82)
  + mark(10, 44, 206, 'middle', 44, 199.5, 44, 188)
  + `<polyline class="lead" points="${keys[0]} 189.500 ${keys[0]} 194 ${keys[1]} 194 ${keys[1]} 189.5"/>` + mark(11, 182, 206, 'middle', 182, 199.5, 182, 194)
  + mark(12, 362, 206, 'middle', 362, 199.5, 362, 184.3) + mark(13, 440, 206, 'middle', 440, 199.5, 440, 188));
const one = title('The live glass and what is always round it') + all + list([
  ['MASTER CAUTION', 'Blinks when any of the alerts under it lights up. Press it to say: I have seen it.'],
  ['ALERTS', 'SOS 7700: a plane round home sends 7500, 7600 or 7700. NO DATA: no WiFi or no answer. STORM: gusts from 75 km/h, or thunder. PRESSURE: 6 hPa in 12 hours. AIR: poor or worse. RADIATION: stays dark, nobody sends it.'],
  ['LAMPS', 'A plane you watch comes in range, takes off, lands. NEAR: any plane in the air close to home.'],
  ['WIFI', 'How well the board hears the network. The further right, the better.'],
  ['HOW IT FLIES', 'The name of a plane, and its instruments. It is the one you picked, or else the nearest in the air.'],
  ['THE GLASS', 'The board\'s own glass, live. A click here is a finger there.'],
  ['WHERE IT GOES', 'The other half of the same plane.'],
  ['WINDOW', 'What the glass shows. Turn it, and the board goes there; touch the board, and the knob goes along.'],
  ['MEASURED IN', 'The units of the planes, on the board and on the instruments here. Those of the weather are under [UNITS].'],
  ['THE WINDOW\'S KEY', 'Bears the name of the window on the glass and brings its settings back.'],
  ['THE BOARD\'S KEYS', 'What is one for all the windows: SCREEN, UNITS, ALARM, DATA, BOARD.'],
  ['FIND A SETTING', 'Type a word: the panel that has it comes out, and it is framed there.'],
  ['CLOSE', 'The settings go away, the board stays.'],
], 4);

// the two plates either side of the glass, larger
const B = 0.57;
const L = (n, y, x) => mark(n, -7, y + 2.2, 'end', -5.6, y, x, y);
const R = (n, y, x) => mark(n, 292, y + 2.2, 'start', 290.6, y, x, y);
const plates = figure([-14, -13, 299, 177], B, pic('left', 0, 0, 92, 165) + pic('right', 193, 0, 92, 165) + `<g transform="translate(-88 0)">${live(1 / B)}</g>`
  + L(2, 32, 5.5) + L(3, 83, 5.5) + L(4, 134, 5.5) + R(7, 32, 279.5) + R(8, 83, 279.5) + R(9, 134, 279.5)
  + mark(1, 68, -5.5, 'middle', 68, -4, 68, 4.8) + mark(5, 68, 175.5, 'middle', 68, 169.3, 68, 160.4) + mark(6, 217, -5.5, 'middle', 217, -4, 217, 4.8) + mark(10, 217, 175.5, 'middle', 217, 169.3, 217, 160.4));
const six = {
  name: 'THE PLANE ROUND THE GLASS',
  large: true,
  sheets: [title('The two plates at the sides of the glass: whose they are, how it flies, where it goes')
    + plates + list([
      ['FLIGHT', 'Its name.'],
      ['SPEED', 'As the pilot sees it, through the air.'],
      ['HORIZON', 'Nose up or down, and how it banks in a turn.'],
      ['ALTITUDE', 'As a clock: the long hand hundreds, the short one thousands, the mark at the edge tens of thousands.'],
      ['SQUAWK', 'The four figures its pilot has set. 7500, 7600 and 7700 are a call for help.'],
      ['TYPE', 'What it is: B738 is a Boeing 737-800.'],
      ['HEADING', 'Where it flies.'],
      ['FROM HOME', 'The arrow points to where you have to look for it. In the middle: how far, in the unit of RANGE.'],
      ['CLIMB', 'How fast it goes up or down.'],
      ['REGISTRATION', 'The number on its tail.'],
    ], 4, 1, 9.9)
    + cards([
      names('WHOSE THEY ARE', [['', 'Click a plane on the live glass: they are its own from then on. Nobody is picked? Then they show the nearest one in the air.']]),
      names('READ THE HEIGHT', [['', 'On this drawing: the mark past 2, the short hand between 3 and 4, the long one between 5 and 6. It is 23,550 feet.']]),
      names('LET IT GO', [['', 'Click an empty place of the picture, here or on the board.']]),
    ], 10.2)],
};

module.exports = [{
  name: 'THE DASHBOARD',
  sheets: [one, hands(__dirname, NEAR, '1.28" round')],
  more: hands.more,
}, six];
