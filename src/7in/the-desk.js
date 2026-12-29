// The desk: what is on it, and where to tap
const { figure, mark, list, title, next } = require('../sheet.js');
const { desk } = require('./glass.js');
const { card, edge } = require('./windows.js');

const K = 0.205;
const U = (n, x, y) => mark(n, x, -24, 'middle', x, -20, x, y);
const D = (n, x, y) => mark(n, x, 516, 'middle', x, 496, x, y);
const large = figure([-46, -44, 846, 520], K, desk(1 / K) + edge() + U(1, 60, 8) + U(2, 400, 2) + U(3, 702, 5) + U(4, 737, 17) + U(5, 774, 5)
  + mark(6, -28, 158, 'end', -24, 150, 6, 150) + D(7, 326, 456) + D(8, 474, 456) + D(9, 526, 420));

const C = 0.2;
const small = figure([196, 130, 604, 350], C, card(1 / C) + mark(10, 224, 210, 'end', 228, 203, 250, 203) + mark(11, 224, 318, 'end', 228, 312, 252, 312) + mark(12, 576, 318, 'start', 572, 312, 546, 312));

module.exports = {
  name: 'THE DESK',
  large: true,
  sheets: [
    title('The desk: tap a thing to open it') + `<div class="beside">${large}${list([
      ['HOME', 'The place the radar looks from. Till it has one it says SET YOUR HOME: tap it and type.'],
      ['THE OWL', 'Tap: the card of this board, Figure 6.'],
      ['TIME', 'Home\'s own, once the weather has come. UTC before that.'],
      ['WIFI', 'How well the radar hears it.'],
      ['THE GEAR', 'All the settings.'],
      ['FOUR WINDOWS', 'RADAR, WEATHER, SKY, SHIPS. They live here too. Tap one and it takes the whole screen.'],
      ['MAP', 'The planes on a map.'],
      ['WIFI SCAN', 'The networks round you.'],
      ['THE MAP', 'What flies over it is real. Tap the map and the windows go away, tap again and they are back.'],
    ], 1)}</div>` + next('The owl\'s card') + `<div class="beside">${small}${list([
      ['THIS BOARD', 'Which one, its version, how loud the WiFi is, how long the radar has been running.'],
      ['COLOURS', 'Three for the whole radar: SCI-FI, EMERALD, AMBER. Tap one.'],
      ['HIDE PANELS', 'The map alone. The same key brings the windows back. A tap beside the card closes it.'],
    ], 1, 10)}</div>`,
  ],
};
