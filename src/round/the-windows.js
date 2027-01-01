// The four windows of the round glass
const { list, title, names } = require('../sheet.js');
const discs = require('./discs.js');

const S = discs(0.305);                                // three on a sheet
const M = discs(0.35);                                 // two
const B = discs(0.44);                                 // one
const three = (...all) => `<div class="beside row3">${all.join('')}</div>`;
const words = (all, pt = 10) => `<div class="cards" style="font-size: ${pt}pt">${all.map(([a, ...b]) => names(a, b)).join('')}</div>`;
const more = `.row3 { gap: 0; } .two { justify-content: space-evenly; } .side { flex: 1; } .side .cards { columns: 2; }
`;

const radar = {
  name: 'RADAR',
  large: true,
  more,
  sheets: [
    title('The planes round your home: as it is, with the row of keys, with a plane picked')
    + three(S.disc('radar', S.R(1, 131, 191) + S.L(2, 88, 29) + S.U(3, 88, 48) + S.U(4, 160, 20) + S.L(5, 150, 61) + S.D(6, 100, 195)),
      S.disc('radar-row', S.D(7, 48, 182) + S.D(8, 96, 182) + S.D(9, 144, 182) + S.D(10, 192, 182)),
      S.disc('radar-picked', S.L(11, 108, 104, 114, 124) + S.L(12, 151, 48) + S.L(13, 176, 48) + S.D(14, 90, 193) + S.R(15, 151, 194) + S.R(16, 176, 196)))
    + list([
      ['A PLANE', 'Tap it or its name, and its card comes. The nearest ones have their name beside them, four at most.'],
      ['ITS NAME', 'and how high it flies.'],
      ['THE BEAM', 'Goes round like that of an old radar.'],
      ['THE RIM', 'Drag it round, to turn the picture to the way you sit.'],
      ['THE RINGS', 'How far it is from home. The figure stands on each.'],
      ['HOME', 'Where it is, how many planes there are and in what range, who told it and how many seconds ago.'],
      ['THE HOUSE', 'Back to the desk.'],
      ['THE LOOK', 'It says which one this is. Tap it for the next: RADAR, MAP, CLASSIC, which is the light map, and WEATHER.'],
      ['LIST', 'All of them, on the next page.'],
      ['SET', 'The settings.'],
      ['PICKED', 'A ring of dashes round it, and a line where it will be in a minute.'],
      ['WHO IT IS', 'Its name, under it its type and its registration.'],
      ['HOW HIGH', 'In feet, or in metres if you like.'],
      ['HOW FAST', 'And how far, and which way to look.'],
      ['ITS KIND', 'A jet, a propeller plane, a helicopter.'],
      ['THE CARD', 'Tap it for the next nearest plane.'],
    ], 4, 1, 10.8),
    title('LIST: all the planes in the range')
    + `<div class="beside">${B.disc('radar-list', B.R(17, 31, 146) + B.L(18, 92, 50) + B.R(19, 50, 199) + B.D(20, 86, 223) + B.D(21, 120.6, 200, 127, 188) + B.D(22, 155, 223))}<div class="side">${words([
      ['THE LIST', ['17  HOW MANY', 'and in what range.'], ['18  A ROW', 'Tap it: that plane is picked on the radar. Drag up and down to see them all.'], ['19  HOW FAR', 'it is. The nearest stands first.'], ['20  ZOOM', 'Farther with each tap, and from the farthest to the nearest.'], ['21  HOW HIGH', 'it flies. FL340 is 34,000 feet, GND on the ground.'], ['22  BACK', 'To the radar.']],
      ['LETTING IT GO', ['', 'Tap an empty spot, and the card goes. Once more, and the row of keys comes.']],
      ['SIGNS ON THE PICTURE', ['A SMALL TRIANGLE', 'past the ring: a plane just outside the range. A tap picks it too.'], ['BLINKING RED', 'an emergency.']],
      ['COLOUR IS HEIGHT', ['', 'Grey on the ground, warm under 10,000 feet, the colour of the radar to 25,000, white over that.']],
    ], 10.4)}</div></div>`
    + words([
      ['THE RANGE', ['', '5, 10, 25, 50, 100 or 200 kilometres, or miles, as you choose under DISTANCE. Drag inside the circle, or press BOOT at the back for a moment: the next one.']],
      ['TO NORTH AGAIN', ['', 'Drag the N to the top: near it, it snaps in place. The small mark at the top is where you look.']],
      ['TWO PLANES CLOSE TOGETHER', ['', 'Your finger covers both. Go nearer first, or pick it in the LIST.']],
    ], 10.4),
  ],
};

const map = {
  name: 'MAP',
  large: true,
  more,
  sheets: [
    title('The same planes on a map. At the right one of them is picked')
    + `<div class="beside two">${M.disc('map', M.R(1, 74, 184) + M.L(2, 141, 96) + M.U(3, 96, 42) + M.R(4, 110, 128) + M.U(5, 176, 40) + M.L(6, 104, 31) + M.D(7, 110, 194))}${M.disc('map-picked', M.L(8, 151, 48) + M.R(9, 176, 196))}</div>`
    + list([
      ['ROADS, RIVERS', 'From OpenStreetMap. The pieces come over the WiFi one by one, and the radar keeps them.'],
      ['TOWNS', 'By their name. Too bright, too faint? The gear, VIEW, MAP NAMES: SOFT, THIN or BOLD.'],
      ['THE GRID', 'Degrees and minutes. They are what a home is made of.'],
      ['HOME', 'The pin.'],
      ['A SMALL TRIANGLE', 'A plane past the edge of the map, on that side. Tap it.'],
      ['THE RIM', 'Drag it round, and the map turns.'],
      ['3 IN 10 KM', 'So many planes in so many kilometres.'],
      ['WHO IT IS', 'The same card as on RADAR. The plane is under it? Drag the rim, and it comes out.'],
      ['THE CARD', 'Tap it for the next nearest one.'],
    ], 4, 1, 10)
    + words([
      ['NEARER AND FARTHER', ['', 'Drag inside the map: away from home nearer, towards home farther. Or press BOOT for a moment. The range is the same as on RADAR.']],
      ['THE LIGHT MAP', ['', 'Tap an empty spot, then the key that says MAP. It says CLASSIC now: the map in the colours of OpenStreetMap, good by day.']],
      ['HOLES IN THE MAP', ['', 'A piece has not come yet. With a weak WiFi it takes a while. What has come once is there at once the next time, even without WiFi.']],
    ]),
  ],
};

const weather = {
  name: 'WEATHER',
  large: true,
  more,
  sheets: [
    title('The next 24 hours as a clock. Tap the glass: the pressure. Tap again: the temperature')
    + three(S.disc('weather', S.U(1, 160, 23) + S.L(2, 52, 64) + S.L(3, 162, 59) + S.R(4, 104, 182) + S.R(5, 150, 165, 143, 137) + S.D(6, 110, 237)),
      S.disc('weather-2', S.R(7, 51, 168) + S.R(8, 148, 198) + S.R(9, 92, 124, 115, 118) + S.L(10, 192, 64)),
      S.disc('weather-3', S.R(11, 51, 171) + S.R(12, 107, 201) + S.R(13, 154, 178, 174, 161) + S.L(14, 192, 64)))
    + list([
      ['NOW', 'The hand goes round once in a day. 12 is noon and stands at the top, 00 is midnight. At its tip is the sun, at night the moon.'],
      ['THE SKY', 'Hour by hour: the more cloud, the larger the puffs. The shaded part is the night.'],
      ['RAIN OR SNOW', 'A stroke for each hour it falls. The longer, the more.'],
      ['WARM OR COLD', 'The loop. Farther from the middle is warmer. The arrows on it are the wind.'],
      ['AT THIS MINUTE', 'The sky, how warm it is, and the time at your home.'],
      ['WHICH PAGE', 'The first of three. BOOT turns them too.'],
      ['THE PRESSURE', 'And where it goes: STEADY, RISING or FALLING.'],
      ['THE LINE', 'A day and a half of it. Falling fast, the weather turns. The small pictures are the sky.'],
      ['THIS MINUTE', 'What is at its left has been, 14 hours of it. At its right is what comes, a day.'],
      ['IN WORDS', 'How much it changes, and in how many hours.'],
      ['THE DAY', 'The warmest and the coldest of the 24 hours.'],
      ['THE LINE', 'How warm it will be, with the figure on it.'],
      ['RAIN OR SNOW', 'A bar for each hour, as much as falls.'],
      ['IN WORDS', 'When it begins, and how much in all. Nothing falls? Then the strongest gust.'],
    ], 4, 1, 9.8)
    + words([
      ['A TAP BRINGS THE KEYS TOO', ['', 'The page turns, says its name for a moment, and the row comes with the little house. It goes by itself after five seconds.']],
      ['A WARNING', ['', 'STORM, THUNDER, PRESSURE or AIR stands in a small box under home, on RADAR and MAP too. Tap it, and WEATHER opens.']],
      ['MORE FIGURES', ['', 'How it feels, the humidity, the wind in figures and the air are on the site, on the dashboard beside the picture of your board.']],
    ], 9.8),
  ],
};

const sky = {
  name: 'SKY',
  large: true,
  more,
  sheets: [
    title('The stars and planets over your home, now: as it is, with the row of keys, with a planet picked')
    + three(S.disc('sky', S.R(1, 129.5, 165, 123, 121.5) + S.U(2, 70, 50) + S.L(3, 98, 30)),
      S.disc('sky-row', S.D(4, 48, 182) + S.D(5, 96, 182) + S.D(6, 144, 182) + S.D(7, 192, 182)),
      S.disc('sky-picked', S.L(8, 106, 41) + S.L(9, 151, 48) + S.R(10, 164, 104) + S.L(11, 177, 48) + S.D(12, 80, 193) + S.R(13, 190, 196)))
    + list([
      ['OVER YOUR HEAD', 'The middle. The rim is the horizon all round you.'],
      ['THE SKY', 'Drag it round, but not by its very middle. Put the side you look to at the bottom.'],
      ['A PLANET', 'Its name in another colour. Tap it, or a star.'],
      ['THE HOUSE', 'Back to the desk.'],
      ['NOW', 'Day or night, and what is up: the next page.'],
      ['SUN', 'Its day.'],
      ['MOON', 'Its month.'],
      ['PICKED', 'A ring round it.'],
      ['WHAT IT IS', 'Its name. For a star the line under it says in which constellation it is.'],
      ['HOW BRIGHT', 'Less is brighter.'],
      ['HOW HIGH', '0 is the horizon, 90 straight over you. Behind it which way to turn: 085 is the east.'],
      ['HOW LONG', 'it will be up yet.'],
      ['HOW FAR', 'it is now, in AU. One AU is the way from the Earth to the sun.'],
    ], 4, 1, 10)
    + words([
      ['EAST IS AT THE LEFT', ['', 'As on every map of the sky: you look up at it, not down. Hold the radar over your head, and east and west are right.']],
      ['TAPS', ['ON THE CARD', 'the next one that is up.'], ['ON THE SAME STAR', 'let it go.'], ['ON NOTHING', 'the card goes. Once more: the row of keys.']],
      ['A LARGE DOT, A SMALL DOT', ['', 'The larger, the brighter. MAG says it in figures: Sirius has \u22121.5, the faintest star you can see in a dark place about 6.']],
      ['THE DASHED LINE', ['', 'The way of the sun, the moon and the planets. They are always on it or near it.']],
    ]),
    title('NOW, SUN and MOON. A tap on the card goes from one to the next')
    + three(S.disc('sky-now', S.L(1, 151, 48) + S.R(2, 151, 197) + S.R(3, 177, 142) + S.D(4, 80, 193)),
      S.disc('sky-sun', S.R(5, 151, 197) + S.L(6, 164, 48) + S.L(7, 177, 48) + S.R(8, 177, 197) + S.D(9, 80, 194)),
      S.disc('sky-moon', S.L(10, 151, 48) + S.L(11, 177, 48) + S.R(12, 164, 196) + S.D(13, 80, 193)))
    + list([
      ['DAY OR NIGHT', 'And under it how long till the sun comes or goes.'],
      ['THE TIME', 'at your home.'],
      ['THE MOON', 'How much of it is lit, and whether it grows.'],
      ['UP', 'The bright planets that are over your horizon now.'],
      ['TODAY', 'All the hours on this card are of this day.'],
      ['RISE AND SET', 'At your home.'],
      ['HOW LONG', 'the day is, and how much longer or shorter than the one before.'],
      ['NOON', 'When the sun is highest. Not when the clock says 12.'],
      ['FROM MIDNIGHT TO MIDNIGHT', 'The part with the lines is the day, the rest is the night. The thick line is now.'],
      ['THE MOON NOW', 'WAXING, it grows. WANING, it gets less. Under it how much is lit, and how many days it is since it was new.'],
      ['NEW OR FULL', 'Which of the two comes next, and when.'],
      ['HOW IT LOOKS', 'over your home tonight. At a home south of the equator it is turned round.'],
      ['RISE AND SET', 'Of the moon. It comes about 50 minutes later every day.'],
    ], 4, 1, 10.4)
    + words([
      ['IT ASKS NOBODY', ['', 'The radar works the sky out by itself, from the time and your home. So it is there without WiFi too, as long as the radar knows the time.']],
      ['TO FIND A PLANET', ['', 'Tap [NOW], read what is up. A tap on nothing puts the card away. Tap the planet: its card says how high, and which way.']],
      ['ON THE DESK TOO', ['', 'The sun and the moon stand on the owl\'s ring, where they are in the sky. Tap one for its card.']],
    ], 10.4),
  ],
};

module.exports = { radar, map, weather, sky };
