// The desk: what is on it, and where to tap
const { list, title, names } = require('../sheet.js');
const discs = require('./discs.js');

const { disc: whole, U, L, R } = discs(0.47);
const s = discs(0.292);
const large = whole('desk', U(1, 104, 21) + L(2, 65, 34) + R(3, 55, 194) + L(4, 104, 17) + L(5, 138, 32) + R(6, 104, 222) + R(7, 138, 206) + R(8, 179, 135) + R(9, 217, 132) + L(10, 178, 60, 98, 142));

module.exports = {
  name: 'THE DESK',
  large: true,
  sheets: [
    title('The desk: a face with four dials round the owl. Tap a dial, and its window opens') + `<div class="beside">${large}${list([
      ['SKY', 'The stars over your home. In its dial the time: your home\'s own once the weather has come, UTC before that.'],
      ['ALL OK', 'Everybody has answered. If not, it says here what is wrong. The little columns over it: how well the radar hears the WiFi.'],
      ['THE GEAR', 'All the settings.'],
      ['RADAR', 'The planes round your home.'],
      ['HOW MANY', 'planes there are now.'],
      ['WEATHER', 'The next 24 hours.'],
      ['HOW WARM', 'it is at your home now.'],
      ['MAP', 'The same planes on a map.'],
      ['200', 'The word of the map\'s server. 200 is how all of the internet says “here you are”.'],
      ['THE OWL', 'Tap it: the card of this board.'],
    ], 1, 1, 11)}</div>`
    + `<div class="cards" style="font-size: 10pt">${[
      ['BACK TO THE DESK', [['', 'In a window tap an empty spot: a row of keys comes, and the first of them is a little house. Or hold BOOT at the back for a second.']]],
      ['WHITE FOR DARK', [['', 'On the glass the ground is dark and the lines are bright. On paper it is the other way round, to spare your printer.']]],
      ['OWL AND A NUMBER', [['', 'The planes in the pictures are made up, so all of them are called OWL. Yours have names of their own.']]],
    ].map(([a, b]) => names(a, b)).join('')}</div>`,
    title('Before it has a home, without WiFi, and the owl\'s card')
    + `<div class="beside row3">${s.disc('desk-home', s.L(11, 65, 28))}${s.disc('desk-nowifi', s.L(12, 65, 32) + s.L(13, 138, 17))}${s.disc('desk-owl', s.R(14, 112, 201) + s.D(15, 151, 198))}</div>`
    + list([
      ['SET HOME', 'Till it has one the radar looks at the harbour of New York. Your home is sent from the site: THE FIRST START.'],
      ['NO WIFI', 'The radar tries again by itself, every few seconds, all the networks it knows.'],
      ['IN A DIAL', 'What came back when it asked. The words are told below.'],
      ['THIS BOARD', 'Its version, how long it has been running, how loud the WiFi is, and whether our site answers. A tap beside the colours closes the card.'],
      ['FIVE COLOURS', 'For the whole radar: ARCTIC blue, EMERALD green, AMBER, CRIMSON red, SYNTH violet. Tap one.'],
    ], 3, 11, 10)
    + `<div class="cards" style="font-size: 10pt">${[
      ['WORDS IN THE DIALS', [['ASKING', 'the question is on its way.'], ['ON DEMAND', 'asked only while its window is open.'], ['NO ANSWER', 'the WiFi is weak, or the server is down. The radar goes on asking.'], ['429 RETRY', 'too many questions: it waits a little longer.']]],
      ['TAP THESE TOO', [['THE SUN, THE MOON', 'on the owl\'s ring. They stand where they are in the sky now. A tap says when they rise and set.'], ['THE LONG SPIRAL', 'that winds out of the owl grows as long as the radar runs. A tap says how long that is, and how much has come and gone.']]],
      ['NOT ON THIS GLASS', [['', 'SHIPS and WIFI SCAN need more room, and so does a keyboard. The larger boards have them. What is here is the same radar with the same data.']]],
    ].map(([a, b]) => names(a, b)).join('')}</div>`,
  ],
  more: '.row3 { gap: 0; }\n',
};
