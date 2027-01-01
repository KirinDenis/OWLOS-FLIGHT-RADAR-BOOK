// The desk: what is on it, and how the dial goes round it
const { list, title, names } = require('../sheet.js');
const leaves = require('./leaves.js');

const { leaf, U, D, L, R } = leaves(0.408);
const large = leaf('desk', U(1, 34, 7) + U(2, 164, 7) + U(3, 326, 7) + U(4, 359, 7) + L(5, 58, 18) + L(6, 84, 24) + L(7, 150, 10) + D(8, 151, 214, 170, 182) + D(9, 187, 292) + D(10, 223, 226, 209, 218) + R(11, 171, 392));
const two = leaves(0.3);

module.exports = {
  name: 'THE DESK',
  large: true,
  sheets: [
    title('The desk: six cards round the owl, each of them a window') + `<div class="beside">${large}${list([
      ['THE VERSION', 'What the radar runs, and on which board.'],
      ['IN, OUT', 'What came over the WiFi since it was switched on, and what went.'],
      ['TIME', 'Your home\'s own once the weather has come. UTC before that.'],
      ['WIFI', 'How well the radar hears it.'],
      ['THE CARD THE DIAL IS ON', 'Its frame is thick, its line to the owl is black, and the owl looks at it. Press the dial, and it opens.'],
      ['WHAT CAME', 'Over it who was asked, here the answer in short.'],
      ['200', 'The word of the map\'s server: this is how all of the internet says \u201chere you are\u201d. Behind it how long it took.'],
      ['THE OWL', 'Round it the sun and the moon, where they are in the sky now.'],
      ['ALL OK', 'Everybody has answered. If not, it says here what is wrong.'],
      ['THE LONG LINE', 'winds out of the owl. It grows black as long as the radar runs: a minute, an hour, a day.'],
      ['THE STRIP', 'Turned up SHIPS is next, turned down MAP.'],
    ], 1, 1, 10.2)}</div>`
    + `<div class="cards" style="font-size: 10pt">${[
      ['FROM CARD TO CARD', [['', 'Turn the dial. Only two cards change, so it is printed on top, without a flash, in a second or two.']]],
      ['BACK TO THE DESK', [['', 'In any window press MENU. Or EXIT, once nothing is picked.']]],
      ['OWL AND A NUMBER', [['', 'The planes, ships and networks in the pictures are made up, so all of them are called OWL. Yours have names of their own.']]],
    ].map(([a, b]) => names(a, b)).join('')}</div>`,
    title('The dial has gone down two steps, and before the radar has a home')
    + `<div class="beside row3">${two.leaf('desk-scan', two.L(12, 250, 24) + two.R(13, 170, 390))}${two.leaf('desk-home', two.D(14, 187, 292) + two.L(15, 74, 60))}</div>`
    + list([
      ['WIFI SCAN', 'has the thick frame now.'],
      ['THE STRIP', 'has changed too: before it is MAP, after it WEATHER.'],
      ['SET HOME', 'Till it has one the radar looks at the harbour of New York. Your home is sent from the site: THE FIRST START.'],
      ['WHO IS ASKED', 'The words under it are told below.'],
    ], 4, 12, 10)
    + `<div class="cards" style="font-size: 10pt">${[
      ['WORDS ON THE CARDS', [['ASKING', 'the question is on its way.'], ['ON DEMAND', 'asked only while its window is open.'], ['OFF', 'WIFI SCAN listens only while you look at it.']]],
      ['WHEN SOMETHING FAILS', [['NO WIFI', 'the radar tries again by itself, every few seconds, all the networks it knows.'], ['NO ANSWER', 'the WiFi is weak, or the server is down. The radar goes on asking.'], ['429 RETRY', 'too many questions: it waits a little longer.']]],
      ['AS A CLOCK ON THE SHELF', [['', 'Leave the desk open: it has the time, how warm it is, the planes, the moon. The clock is printed anew every minute, without a flash.']]],
    ].map(([a, b]) => names(a, b)).join('')}</div>`,
  ],
  more: '.row3 { gap: 0; }\n',
};
