// The desk: what is on it, and where to tap
const { figure, mark, list, title, next, names } = require('../sheet.js');
const { desk28 } = require('./glass.js');
const screen = require('./screen.js');

const K = 0.146;                                       // the 320 by 240 one in points of a third
const U = (n, x, y) => mark(n, x, -26, 'middle', x, -20, x, y);
const Q = (n, y, x) => mark(n, 990, y + 9, 'start', 984, y, x, y);
const D = (n, x, y, ...p) => mark(n, x, 776, 'middle', x, 740, x, y, ...p);
const large = figure([-10, -54, 1010, 782], K, `<rect class="line" x="-4" y="-4" width="968" height="728" rx="6"/><svg x="0" y="0" width="960" height="720" viewBox="0 0 960 720">${desk28(1 / K)}</svg>`
  + U(1, 60, 12) + U(2, 200, 12) + U(3, 435, 12) + U(4, 756, 12) + U(5, 848, 8) + U(6, 921, 8) + Q(7, 210, 905) + D(8, 400, 520, 432, 474) + D(9, 556, 696, 530, 688));

const S = 0.24;
const small = (b, name, k, marks) => figure([-6, -5, screen.SIZE[b][0] + 6, screen.SIZE[b][1] + (b === 1 ? 24 : 32)], k, screen(b, name, 1 / k) + marks);
const d1 = (n, x, y, ...p) => mark(n, x, 260, 'middle', x, 248, x, y, ...p);
const d2 = (n, x, y, ...p) => mark(n, x, 351, 'middle', x, 334, x, y, ...p);

module.exports = {
  name: 'THE DESK',
  large: true,
  sheets: [
    title('The desk: tap a thing to open it. On the 3.5\u2033 it is the same, only larger') + `<div class="beside">${large}${list([
      ['THE VERSION', 'What the radar runs. On the 3.5\u2033 the board stands beside it.'],
      ['UP', 'How long it has been running, in hours and minutes.'],
      ['IN, OUT', 'What came over the WiFi since then, and what went.'],
      ['TIME', 'Your home\'s own, once the weather has come. UTC before that.'],
      ['WIFI', 'How well the radar hears it.'],
      ['THE GEAR', 'All the settings.'],
      ['SIX WINDOWS', 'Tap one, and it takes the whole screen. Its key with the little house brings you back here. Under the name stands who is asked, and what came back.'],
      ['THE OWL', 'Tap it: the card of this board.'],
      ['ALL OK', 'Everybody has answered. If not, it says here who has not.'],
    ], 1, 1, 10.2)}</div>`
    + `<div class="cards" style="font-size: 10pt">${[
      ['THE PICTURES IN THIS BOOK', [['', 'The 2.8\u2033 and the 3.2\u2033 have a screen of 320 by 240 points, the 3.5\u2033 one of 480 by 320. The windows are the same. The 3.5\u2033 has larger letters and longer lists, and where it shows more, this book says so.']]],
      ['WHITE FOR DARK', [['', 'On the glass the ground is dark and the lines are bright. On paper it is the other way round, to spare your printer.']]],
      ['OWL AND A NUMBER', [['', 'The planes, ships and networks in the pictures are made up, so all of them are called OWL. Yours have names of their own.']]],
    ].map(([a, b]) => names(a, b)).join('')}</div>`,
    title('Before it has a home, without WiFi, and the owl\'s card')
    + `<div class="beside row3">${small(1, 'desk-home', S, d1(10, 160, 236))}${small(1, 'desk-nowifi', S, d1(11, 160, 236) + d1(12, 260, 214))}${small(2, 'desk-owl', S * 0.75, d2(13, 46, 246, 55, 240) + d2(14, 170, 258) + d2(15, 440, 300))}</div>`
    + list([
      ['SET HOME', 'On the 3.5\u2033 SET YOUR HOME. Till it has one the radar looks at the harbour of New York. Tap the words and type yours.'],
      ['NO WIFI', 'The gear, DATA, WIFI. The radar tries again by itself, every few seconds.'],
      ['WHAT EACH ONE SAYS', 'A plate with a small sign has had no answer.'],
      ['THIS BOARD', 'Its version, how long it has been running, how loud the WiFi is, and whether our site answers.'],
      ['FIVE COLOURS', 'For the whole radar: ARCTIC blue, EMERALD green, AMBER, CRIMSON red, SYNTH violet. Tap one.'],
      ['BESIDE THE CARD', 'A tap there closes it.'],
    ], 3, 10, 10)
    + `<div class="cards" style="font-size: 10pt">${[
      ['WORDS ON THE PLATES', [['ADSB.LOL, OPEN-METEO', 'who is asked.'], ['12 PLANES, \u22122\u00b0', 'the answer in short.'], ['ASKING', 'the question is on its way.'], ['ON DEMAND', 'asked only while its window is open.'], ['NO ANSWER', 'the WiFi is weak, or the server is down. The radar goes on asking.'], ['OFF TILL OPENED', 'WIFI SCAN listens only while you look at it.']]],
      ['TAP THESE TOO', [['THE SUN, THE MOON', 'on the owl\'s ring. They stand where they are in the sky now. A tap says when they rise and set.'], ['THE LONG SPIRAL', 'that winds out of the owl grows as long as the radar runs. A tap says how long that is, and how much has come and gone.']]],
      ['WHAT IS THE SAME IN ALL WINDOWS', [['THE HOUSE', 'at the top right: back to the desk.'], ['THREE DOTS', 'at the right edge: the panel comes in.'], ['A TAP ON THE PANEL', 'shows a cross beside the house for a few seconds. Tap the cross, and the panel goes away.'], ['BOOT, AT THE BACK', 'held: back to the desk from anywhere.']]],
    ].map(([a, b]) => names(a, b)).join('')}</div>`,
  ],
};
