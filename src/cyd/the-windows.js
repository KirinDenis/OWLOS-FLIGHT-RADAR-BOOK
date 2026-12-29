// The six windows. Two pictures on a sheet, as high as each other: at the left the 320 by 240 screen, at the right the 480 by
// 320 one, each with something else on it, the numbers going on from one to the other
const { figure, mark, list, title, names } = require('../sheet.js');
const screen = require('./screen.js');

const A = 0.343;                                       // the small screen: millimetres to a point
const B = A * 240 / 320;
const pair = (one, two) => `<div class="beside pair">${one}${two}</div>`;
const left = (name, marks) => figure([-16, -17, 336, 258], A, screen(1, name, 1 / A) + marks);
const right = (name, marks) => figure([-20, -22.7, 500, 344], B, screen(2, name, 1 / B) + marks);
// numbers over, under, at the left and at the right of the one, and of the other; more points: a leader with a bend
const u1 = (n, x, y, ...p) => mark(n, x, -10, 'middle', x, -8, x, y, ...p);
const d1 = (n, x, y, ...p) => mark(n, x, 257, 'middle', x, 246, x, y, ...p);
const l1 = (n, y, x, ...p) => mark(n, -8, y + 4, 'end', -6, y, x, y, ...p);
const r1 = (n, y, x, ...p) => mark(n, 328, y + 4, 'start', 326, y, x, y, ...p);
const u2 = (n, x, y, ...p) => mark(n, x, -13, 'middle', x, -11, x, y, ...p);
const d2 = (n, x, y, ...p) => mark(n, x, 342, 'middle', x, 328, x, y, ...p);
const l2 = (n, y, x, ...p) => mark(n, -10, y + 5, 'end', -8, y, x, y, ...p);
const r2 = (n, y, x, ...p) => mark(n, 490, y + 5, 'start', 488, y, x, y, ...p);
const words = (all) => `<div class="cards" style="font-size: 10pt">${all.map(([a, ...b]) => names(a, b)).join('')}</div>`;
const more = '.pair .fig { margin: 0; }\n';

const radar = {
  name: 'RADAR',
  large: true,
  more,
  sheets: [
    title('The planes round your home. At the left the 2.8\u2033 and the 3.2\u2033, at the right the 3.5\u2033 with a plane picked')
    + pair(left('radar', u1(1, 95, 44) + u1(2, 150, 51, 152, 64) + l1(3, 110, 25) + l1(4, 224, 12) + d1(5, 178, 192) + d1(6, 207, 232) + r1(7, 40, 299) + u1(8, 306, 6) + r1(9, 107, 316) + d1(10, 258, 233) + d1(11, 306, 233)),
      right('radar-picked', d2(12, 194, 186) + r2(13, 46, 396) + r2(14, 78, 387) + r2(15, 168, 416) + d2(16, 338, 312) + d2(17, 395, 312) + d2(18, 452, 312)))
    + list([
      ['A PLANE', 'Tap it, and its card comes. Beside it its name and how high it flies.'],
      ['THE BEAM', 'Goes round like that of an old radar.'],
      ['THE RIM', 'Drag it round, to turn the picture to the way you sit. Near north it snaps to north.'],
      ['COLOUR IS HEIGHT', 'On the ground, under 10,000 feet, under 25,000, and over it.'],
      ['THE RINGS', 'How far it is from home. The figure stands on each.'],
      ['THE RANGE', 'From the middle to the rim. Drag inside the circle, outwards or inwards, to change it.'],
      ['HOW MANY', 'Planes in the picture now.'],
      ['THE HOUSE', 'Back to the desk.'],
      ['NEAREST', 'Tap a row to pick that plane. On the 3.5\u2033 with its height.'],
      ['LIST', 'All of them, on the next page.'],
      ['THE GEAR', 'What this picture shows and hides: SETTINGS, the tab RADAR.'],
      ['PICKED', 'A frame of dashes round it, and a line where it will be in a minute.'],
      ['WHO IT IS', 'Name, type, registration.'],
      ['HOW HIGH', 'In feet, or in metres if you like.'],
      ['ITS CARD', 'Each line is told in ABOUT PLANES.'],
      ['NEXT', 'The next nearest one.'],
      ['WATCH', 'Put it on the list of planes to wait for. Once more: off it.'],
      ['X', 'Let it go.'],
    ], 4, 1, 10.2),
    title('The list, and the picture on the 3.5\u2033 with nothing picked')
    + pair(left('radar-list', l1(1, 30, 22) + l1(2, 70, 5) + u1(3, 280, 6) + d1(4, 78, 235) + d1(5, 232, 235)),
      right('radar', u2(6, 158, 6) + d2(7, 70, 308) + r2(8, 38, 400) + r2(9, 108, 474)))
    + words([
      ['THE LIST', ['1  THE HEADS', 'Name, type, height, speed, how far and which way.'], ['2  A ROW', 'Tap it: that plane is picked on the radar. Drag up and down to see them all.'], ['3  HOW MANY', 'and in what range.'], ['4  ZOOM', 'Farther with each tap, and from the farthest to the nearest.'], ['5  BACK', 'To the radar.']],
      ['THE LARGER ONE', ['6  THE MARK', 'at the top is where you look when you have turned the picture.'], ['7  THE COLOURS', 'of the heights, in small.'], ['8  12 AIRCRAFT', 'in the circle.'], ['9  THE LIST', 'has nine rows here, with the height.']],
      ['ONLY THE PICTURE', ['', 'Tap the panel. A cross comes beside the house for a few seconds: tap it, and the panel goes away. Three dots at the right edge bring it back.']],
      ['SIGNS ON THE PICTURE', ['A SMALL TRIANGLE', 'past the ring: a plane just outside the range. A tap picks it too.'], ['BLINKING RED', 'an emergency.'], ['GND', 'on the ground.']],
      ['THE RANGE', ['', '5, 10, 25, 50, 100 or 200 kilometres, or miles, as you choose under UNITS. Drag inside the circle, or press BOOT at the back for a moment: the next one.']],
    ]),
  ],
};

const map = {
  name: 'MAP',
  large: true,
  sheets: [
    title('The same planes on a map. At the right one is picked, and its card comes by itself')
    + pair(left('map', u1(1, 211, 74) + u1(2, 235, 6) + u1(3, 265, 6) + u1(4, 305, 6) + d1(5, 141, 222, 132, 206) + l1(6, 113, 153) + r1(7, 118, 319) + d1(8, 290, 219)),
      right('map-picked', l2(9, 184, 20) + d2(10, 205, 262, 216, 254) + r2(11, 184, 434) + d2(12, 338, 312)))
    + list([
      ['TOWNS, ROADS, RIVERS', 'From OpenStreetMap. The pieces come over the WiFi one by one, and the radar keeps them.'],
      ['SHIPS OR PLANES', 'What moves on the map. The key shows the other one.'],
      ['DARK OR LIGHT', 'The dark map, or the light one in the colours of OpenStreetMap.'],
      ['THE HOUSE', 'Back to the desk.'],
      ['THE GRID', 'Degrees and minutes, named at the edges. They are what a home is made of.'],
      ['HOME', 'The pin. North is always at the top.'],
      ['THREE DOTS', 'The panel: how many, the nearest ones, [LIST].'],
      ['THE SCALE', 'So long is this on the ground.'],
      ['THE ONE PICKED', 'Tap a plane. The map moves aside to make room.'],
      ['ANOTHER PLANE', 'Tap it, and the card is its own.'],
      ['ITS CARD', 'The same as on RADAR.'],
      ['NEXT, WATCH, X', 'The next one, wait for it, let it go.'],
    ], 4, 1, 10)
    + words([
      ['NEARER AND FARTHER', ['', 'Drag anywhere on the map: away from home nearer, towards home farther. Or press BOOT for a moment. The range is the same as on RADAR.']],
      ['THE NAMES OF TOWNS', ['', 'Too bright, too faint? The gear on the desk, VIEW, MAP NAMES: SOFT, THIN or BOLD.']],
      ['HOLES IN THE MAP', ['', 'A piece has not come yet. With a weak WiFi it takes a while. What has come once is there at once the next time, even without WiFi.']],
    ]),
  ],
};

const ships = {
  name: 'SHIPS',
  large: true,
  sheets: [
    title('The ships round your home, or round any port. At the right one is picked')
    + pair(left('ships', u1(1, 130, 78) + d1(2, 104, 185) + l1(3, 224, 12) + u1(4, 25, 8) + u1(5, 259, 22) + r1(6, 107, 316) + d1(7, 262, 222)),
      right('ships-picked', d2(8, 181, 172, 173, 163) + r2(9, 44, 414) + r2(10, 60, 450) + r2(11, 88, 377) + r2(12, 150, 442) + d2(13, 350, 312) + d2(14, 428, 312)))
    + list([
      ['A HOLLOW ONE', 'lies still. Under its name MOORED or ANCHOR.'],
      ['A FILLED ONE', 'is under way, its bow where she points. Under the name her speed in knots.'],
      ['COLOUR IS KIND', 'MISC, TANKer, CARGO, PASsenger. MISC are tugs, pilots, yachts, fishing boats.'],
      ['WHERE', 'The port you look at, or home.'],
      ['HOW MANY', 'Ships in the picture now.'],
      ['NEAREST', 'Tap a row to pick that ship.'],
      ['WHO TELLS IT', 'Open Waters: receivers on the shore hear the ships and send it on.'],
      ['PICKED', 'Tap a ship, and her card comes.'],
      ['WHO SHE IS', 'Name, flag, and the number of her radio.'],
      ['WHERE BOUND', 'As her crew typed it in.'],
      ['HOW FAST', 'Or, when she stands, what she is doing instead.'],
      ['HER CARD', 'Each line is told in ABOUT SHIPS.'],
      ['NEXT', 'The next nearest one.'],
      ['X', 'Let her go.'],
    ], 4, 1, 10)
    + words([
      ['NO SEA AT YOUR DOOR', ['', 'The gear, DATA, SHIPS AT, [CHANGE]: type a port, say Rotterdam, and [FIND]. Your home stays where it is. The key [HOME] under the letters brings the ships back to it.']],
      ['THE SAME HANDS AS ON RADAR', ['', 'Drag the rim to turn the picture, drag inside it for the range. The three dots bring the panel, a tap on it and the cross take it away.']],
      ['NOT FOR NAVIGATION', ['', 'A ship that nobody hears is not there, and what is there may be some minutes old.']],
    ]),
  ],
};

const weather = {
  name: 'WEATHER',
  large: true,
  sheets: [
    title('The next 24 hours as a clock. At the left without the panel, at the right with it')
    + pair(left('weather', u1(1, 194, 27) + u1(2, 150, 27) + l1(3, 129, 85) + d1(4, 205, 161) + d1(5, 174, 152, 164, 134) + l1(6, 48, 14) + l1(7, 162, 14) + d1(8, 140, 241, 146, 236) + r1(9, 135, 319)),
      right('weather-panel', u2(10, 370, 4) + r2(11, 65, 474) + d2(12, 330, 190, 357, 190) + r2(13, 142, 466) + r2(14, 222, 474) + d2(15, 392, 312)))
    + list([
      ['NOW', 'The hand goes round once in a day. 12 is noon and stands at the top, 00 is midnight. At its tip is the sun, at night the moon.'],
      ['THE SKY', 'Hour by hour: the more cloud, the larger the puffs. The shaded part is the night.'],
      ['RAIN OR SNOW', 'A stroke for each hour it falls. The longer, the more.'],
      ['WARM OR COLD', 'The loop. Farther from the middle is warmer, the figures say how warm. The arrows on it are the wind.'],
      ['AT THIS MINUTE', 'The sky, and how warm it is.'],
      ['AT THE EDGES', 'The figures of now. ABOUT THE WEATHER tells each.'],
      ['WHEN IT BEGINS', 'Rain or snow, and its hour.'],
      ['THREE PAGES', 'Tap the dial for the next one.'],
      ['THREE DOTS', 'The panel, as at the right.'],
      ['TIME AND DAY', 'Your home\'s own.'],
      ['IN FIGURES', 'The same as at the edges, one under another.'],
      ['THE PRESSURE', 'On a scale, and where it goes: here four less by 8 in the morning.'],
      ['THE WIND', 'The arrow flies the way it blows. 14, and 27 in the gusts.'],
      ['THE NEXT DAYS', 'On the 3.5\u2033 only: the sky, the warmest, the coldest.'],
      ['LIST', 'The planes in a list, as on RADAR.'],
    ], 4, 1, 10.4),
    title('Tap the dial: the pressure. Tap again: the temperature. Once more, and the dial is back')
    + pair(left('weather-2', u1(1, 280, 26) + l1(2, 121, 64) + u1(3, 139, 113) + l1(4, 212, 8) + d1(5, 262, 224)),
      right('weather-3', u2(6, 370, 26) + u2(7, 245, 82) + d2(8, 346, 264) + l2(9, 288, 8) + d2(10, 246, 317)))
    + list([
      ['NOW', 'And where it goes: STEADY, RISING or FALLING.'],
      ['THE LINE', 'A day and a half of pressure. Falling fast, the weather turns. The small pictures are the sky.'],
      ['THIS MINUTE', 'What is at its left has been, 14 hours of it. At its right is what comes, a day.'],
      ['THEN AND NOW', 'Twelve hours ago, now, and later.'],
      ['WHEN IT IS DONE', 'The hour when the change is over, or half a day ahead.'],
      ['THE DAY', 'The warmest and the coldest of the 24 hours.'],
      ['THE LINE', 'How warm it will be, with the figure on it.'],
      ['RAIN OR SNOW', 'A bar for each hour, as much as falls.'],
      ['IN WORDS', 'From when till when, how much in all, and the strongest gust.'],
      ['WHICH PAGE', 'The third of three. BOOT turns them too.'],
    ], 4, 1, 10)
    + words([
      ['A WARNING', ['', 'STORM, THUNDER, PRESSURE or AIR stands in a small box under the name of the town, on RADAR and MAP too. Tap it, and WEATHER opens.']],
      ['BY TURNS WITH THE RADAR', ['', 'The gear on the desk, VIEW: WEATHER FOR 1 MIN, LOOK FOR 5 MIN. Then the radar shows the weather for a minute in every six, by itself.']],
      ['IN YOUR OWN UNITS', ['', 'They go by the country of your home. To change one: the gear on the desk, UNITS.']],
    ]),
  ],
};

const sky = {
  name: 'SKY',
  large: true,
  sheets: [
    title('The stars and planets over your home, now. At the right a star is picked')
    + pair(left('sky', l1(1, 127, 111, 114, 121) + l1(2, 200, 47) + l1(3, 112, 38) + u1(4, 30, 9) + u1(5, 250, 20) + r1(6, 90, 318) + d1(7, 246, 233) + d1(8, 275, 233) + d1(9, 304, 233)),
      right('sky-picked', d2(10, 97, 245) + u2(11, 340, 18) + r2(12, 74, 366) + r2(13, 100, 420) + d2(14, 350, 312) + d2(15, 428, 312)))
    + list([
      ['OVER YOUR HEAD', 'The middle. The rim is the horizon all round you.'],
      ['THE SKY', 'Drag it round. Put the side you look to at the bottom.'],
      ['A PLANET', 'Its name in another colour. Tap it, or a star.'],
      ['NORTH UP', 'Which side is at the top now.'],
      ['DAY OR NIGHT', 'And how long till the sun comes or goes.'],
      ['UP NOW', 'The brightest that are up. Behind each how high, in degrees. Tap a row to pick it.'],
      ['NOW', 'This page.'],
      ['SUN', 'Its day: the next page.'],
      ['MOON', 'Its month: the next page.'],
      ['PICKED', 'A ring round it.'],
      ['WHAT IT IS', 'And in which constellation.'],
      ['HOW HIGH', '0 is the horizon, 90 straight over you.'],
      ['WHICH WAY', 'Turn to the south-east. And how long it will be up.'],
      ['NEXT', 'The next one that is up.'],
      ['X', 'Let it go.'],
    ], 4, 1, 10.4)
    + words([
      ['EAST IS AT THE LEFT', ['', 'As on every map of the sky: you look up at it, not down. Hold the radar over your head, and east and west are right.']],
      ['A LARGE DOT, A SMALL DOT', ['', 'The larger, the brighter. MAG says it in figures, and there less is more: Sirius has \u22121.5, the faintest star you can see in a dark place about 6.']],
      ['THE DASHED LINE', ['', 'The way of the sun, the moon and the planets. They are always on it or near it.']],
    ]),
    title('SUN at the left, MOON at the right')
    + pair(left('sky-sun', r1(1, 39, 286) + r1(2, 52, 314) + r1(3, 65, 308) + r1(4, 121, 316)), right('sky-moon', u2(5, 350, 19) + r2(6, 48, 381) + r2(7, 122, 454) + r2(8, 219, 430)))
    + list([
      ['ITS DAY', 'When it rises and sets, at your home.'],
      ['HOW LONG', 'And how much longer or shorter than the day before.'],
      ['NOON', 'When it is highest, and how high. Not when the clock says 12.'],
      ['FROM MIDNIGHT TO MIDNIGHT', 'The part with the lines is the day, the rest is the night. The thick line is now.'],
      ['THE MOON NOW', 'WAXING, it grows. WANING, it gets less.'],
      ['HOW MUCH', 'of it is lit. AGE is the days since it was new.'],
      ['FULL AND NEW', 'The days of the next ones.'],
      ['HOW IT LOOKS', 'over your home tonight. At a home south of the equator it is turned round.'],
    ], 4, 1, 10.4)
    + words([
      ['IT ASKS NOBODY', ['', 'The radar works the sky out by itself, from the time and your home. So it is there without WiFi too, as long as the radar knows the time.']],
      ['DAWN, DUSK, DARK', ['', 'Between DAWN and DUSK one can read outside. DARK is when the last light of the sun is gone: from then on you see the faint stars.']],
      ['ON THE DESK TOO', ['', 'The sun and the moon stand on the owl\'s ring, where they are in the sky. Tap one for its card.']],
    ]),
  ],
};

const scan = {
  name: 'WIFI SCAN',
  large: true,
  sheets: [
    title('The networks round you, heard by the radar\'s own radio: BUSY at the left, WAVES at the right')
    + pair(left('scan', u1(1, 146, 19) + l1(2, 170, 14) + d1(3, 104, 212) + u1(4, 262, 24) + r1(5, 100, 316) + d1(6, 246, 233) + d1(7, 275, 233) + d1(8, 304, 233)),
      right('scan-waves', u2(9, 174, 78, 169, 88) + l2(10, 76, 14) + d2(11, 172, 298) + r2(12, 140, 474)))
    + list([
      ['HEARD, ROUTERS SAY', 'The full column is what the radar hears itself, the pale one what the routers say.'],
      ['HOW BUSY', 'How much of the time each channel is taken, in percent. The rounds before stand behind.'],
      ['THE CHANNELS', '1 to 13.'],
      ['THE BEST ONE', 'The quietest of 1, 6 and 11, and whether you are on it.'],
      ['WHO TALKS', 'Which networks take most of the time.'],
      ['BUSY', 'This picture.'],
      ['WAVES', 'The one at the right.'],
      ['LIST', 'All of them by name.'],
      ['A WAVE', 'A network on its channel. The higher, the louder. Tap it to pick it.'],
      ['HOW LOUD', 'In dBm. \u221240 is very loud, \u221290 hardly there.'],
      ['TAP A CHANNEL', 'and the network on it is picked.'],
      ['LOUDEST', 'Tap a row to pick that network.'],
    ], 4, 1, 10)
    + words([
      ['WHAT IT IS FOR', ['', 'To see which channel is free, where a router stands, and where in the house the WiFi is good. Nothing else: it sends nothing to the others and never reads what people send.']],
      ['GIVE IT A MINUTE', ['', 'The radar stays on your WiFi and listens in between, one channel after another. While the window is open the planes come a little more slowly.']],
      ['ONLY 2.4 GHZ', ['', 'The chip of these boards does not hear 5 GHz. Networks there are not shown.']],
    ]),
    title('LIST at the left. At the right a network is picked and [FIND] is pressed: walk'.replace('[FIND]', 'FIND'))
    + pair(left('scan-list', l1(1, 34, 11) + u1(2, 185, 27) + l1(3, 46, 19) + r1(4, 100, 316)),
      right('scan-find', l2(5, 34, 8) + u2(6, 275, 17) + d2(7, 148, 292, 156, 283) + u2(8, 233, 112, 217, 125) + r2(9, 112, 456) + r2(10, 221, 434) + d2(11, 338, 312) + d2(12, 395, 312) + d2(13, 452, 312)))
    + list([
      ['A NETWORK', 'Tap it to pick it. The loudest stands first.'],
      ['HOW LOUD', 'In dBm. Nearer to zero is louder.'],
      ['ITS CHANNEL', 'Its lock, its kind, and how many devices are on it.'],
      ['IN ALL', 'How many are open, have an old lock, or hide their name.'],
      ['NOW', 'How loud it is where you stand.'],
      ['WARMER, COLDER', 'Louder or fainter than a few steps ago. STEADY: no change. Under it a guess how far.'],
      ['THE LAST MINUTE', 'The large column is now. The others wind in to the network.'],
      ['THE NETWORK', 'A light that grows as you come nearer.'],
      ['ITS MINUTE', 'A petal for each second.'],
      ['ITS CARD', 'Each line is told in ABOUT WIFI.'],
      ['FIND', 'This picture, or back to the one before.'],
      ['NEXT', 'The next network.'],
      ['X', 'Let it go.'],
    ], 5, 1, 9.8)
    + words([
      ['HOW TO WALK', ['', 'The radar does not know the way, it only hears. Take it and a power bank, go a few steps, stand still for five seconds, look. WARMER, go on. COLDER, turn round.']],
      ['OPEN OR WITH AN OLD LOCK', ['', 'Such a network has another colour in the list. If it is your own, change that in the router today.']],
      ['NAMES', ['', 'The radar sends the names to nobody. They are shown to you, and forgotten.']],
    ]),
  ],
};

module.exports = { radar, map, ships, weather, sky, scan };
