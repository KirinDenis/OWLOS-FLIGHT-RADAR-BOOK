// The six windows. Two pictures on a sheet, each with something else on it, the numbers going on from one to the other
const { list, title, names } = require('../sheet.js');
const leaves = require('./leaves.js');

const { leaf, U, D, L, R } = leaves(0.28);
const pair = (one, two) => `<div class="beside pair">${one}${two}</div>`;
const words = (all, size = 10) => `<div class="cards" style="font-size: ${size}pt">${all.map(([a, ...b]) => names(a, b)).join('')}</div>`;
const more = '.pair .fig { margin: 0; }\n';

const radar = {
  name: 'RADAR',
  large: true,
  more,
  sheets: [
    title('The planes round your home. At the right one of them is picked')
    + pair(leaf('radar', D(1, 190, 192) + U(2, 100, 96, 112, 116) + L(3, 176, 8) + U(4, 154, 78, 174, 94, 148, 145) + U(5, 240, 2) + U(6, 330, 36, 319, 36) + R(7, 93, 345) + R(8, 222, 392) + D(9, 40, 299)),
      leaf('radar-picked', L(10, 199, 50) + R(11, 105, 371) + L(12, 173, 19) + R(13, 280, 392)))
    + list([
      ['A PLANE', 'Beside it its name and how high it flies. At most eight have their names, the nearest first.'],
      ['ITS SHADOW', 'As far off as the plane is high. No shadow: it is on the ground.'],
      ['WHERE IT FLIES', 'The line ahead of it: long is fast. The dots behind it are where it has been.'],
      ['HOME', 'The two rings in the middle.'],
      ['HOW MANY', 'and in what range: that is the ring. The dashed one is half of it.'],
      ['HIGH OR LOW', 'On the ground, under 10,000 feet, under 25,000, and over it.'],
      ['THE NEAREST', 'Nine of them: name, height, how far.'],
      ['THE STRIP', 'What each key does just now.'],
      ['WHO SENT IT', 'And how many seconds ago.'],
      ['PICKED', 'White on black, and a ring round the plane.'],
      ['IN THE LIST', 'The same. Press the dial again: the next nearest.'],
      ['JUST OUTSIDE', 'A plane past the ring, on that side.'],
      ['LET GO', 'EXIT, and nobody is picked.'],
    ], 4, 1, 10)
    + words([
      ['THE RANGE', ['', 'Turn the dial: 5, 10, 25, 50, 100 or 200 kilometres, or miles, as you choose under UNITS on the site.']],
      ['SIGNS ON THE PICTURE', ['HOLLOW', 'a plane nobody has heard for some seconds: it is a guess where it is.'], ['A FRAME ROUND A NAME', 'you wait for this one.'], ['7500, 7600, 7700', 'an emergency.']],
      ['THE MAP UNDER IT', ['', 'Quite faint, so that the planes stand out: water in light grey, towns hatched, roads as lines. MAP on the site leaves it out.']],
    ]),
  ],
};

const map = {
  name: 'MAP',
  large: true,
  more,
  sheets: [
    title('The same planes on a printed map. At the right one is picked, and its card is there')
    + pair(leaf('map', U(1, 60, 4) + U(2, 283, 60) + U(3, 344, 41) + L(4, 127, 71) + L(5, 171, 3) + D(6, 243, 281) + D(7, 310, 299)),
      leaf('map-picked', U(8, 217, 119) + D(9, 100, 280) + R(10, 280, 392)))
    + list([
      ['WHERE', 'Your town, and how many planes there are. Without WiFi it says so here.'],
      ['THE RINGS', 'How far it is from home.'],
      ['ROADS, RIVERS', 'From OpenStreetMap: motorways black, water and main roads dark grey, woods with little trees, towns hatched.'],
      ['THE DOTS', 'Where the plane has been.'],
      ['JUST OUTSIDE', 'A plane past the edge, on that side.'],
      ['A PLANE', 'Name and height. No shadows here, the map would hide them.'],
      ['WHOSE MAP IT IS', 'Drawn by people everywhere, free for all.'],
      ['PICKED', 'Press the dial: the nearest one. Again: the next.'],
      ['ITS CARD', 'Name and type. Height, speed, how far. Under it its registration.'],
      ['LET GO', 'EXIT, and the card is gone.'],
    ], 4, 1, 10)
    + words([
      ['NEARER AND FARTHER', ['', 'Turn the dial. The range is the same as on RADAR. North is always at the top.']],
      ['IT TAKES A MOMENT', ['', 'A new range needs other pieces of the map. The radar waits for them up to eight seconds and prints once. Till then the old page stays.']],
      ['NO MAP YET', ['', 'MAP COMING: the pieces are on their way over the WiFi. What has come once is there at once the next time, even without WiFi.']],
    ]),
  ],
};

const ships = {
  name: 'SHIPS',
  large: true,
  more,
  sheets: [
    title('The ships round your home, or round any port. At the right one is picked')
    + pair(leaf('ships', U(1, 50, 4) + U(2, 240, 2) + U(3, 330, 36, 316, 36) + D(4, 153, 228, 149, 213) + D(5, 170, 214, 160, 199) + R(6, 95, 363) + D(7, 50, 299)),
      leaf('ships-picked', D(8, 198, 167) + R(9, 97, 371, 366, 85) + R(10, 280, 392)))
    + list([
      ['WHERE', 'The port you look at, or home.'],
      ['HOW MANY', 'Ships in the picture now.'],
      ['TWO MARKS', 'Which way she points, she goes.'],
      ['UNDER WAY', 'Filled. In the list stands her speed in knots.'],
      ['STOPPED', 'Hollow. In the list: MOORED or ANCHOR.'],
      ['THE NEAREST', 'Name, how fast, how far. A long name is cut to fit.'],
      ['WHO TELLS IT', 'Open Waters: receivers on the shore hear the ships and send it on.'],
      ['PICKED', 'Press the dial: the nearest. Again: the next.'],
      ['IN THE LIST', 'The same one, white on black.'],
      ['LET GO', 'EXIT.'],
    ], 4, 1, 10)
    + words([
      ['NO SEA AT YOUR DOOR', ['', 'On the site, on the panel [DATA], type a port into SHIPS AT, say Rotterdam. Your home stays where it is.']],
      ['MORE ABOUT HER', ['', 'How long she is, how deep she lies, which way her bow points: pick her, and look at the dashboard on the site.']],
      ['NOT FOR NAVIGATION', ['', 'A ship that nobody hears is not there, and what is there may be some minutes old.']],
    ]),
  ],
};

const W = leaves(0.398);
const weather = {
  name: 'WEATHER',
  large: true,
  more: `${more}.day > div { flex: none; } .day .cards { columns: 2; width: 169mm; margin-top: 3mm; } .day ol { margin-top: 1mm; }\n`,
  sheets: [
    title('The next 24 hours as a clock, and what the day is like')
    + `<div class="beside day"><div>${W.leaf('weather', W.U(1, 149, 55, 163, 74) + W.L(2, 90, 42) + W.L(3, 192, 64) + W.L(4, 128, 82) + W.D(5, 153, 252, 143, 239) + W.U(6, 268, 6) + W.R(7, 97, 361) + W.R(8, 187, 367) + W.R(9, 215, 354) + W.R(10, 274, 369) + W.L(11, 281, 3) + W.D(12, 60, 299))}${words([
      ['THREE PAGES', ['', 'Turn the dial: 24 HOURS, PRESSURE, TEMPERATURE. The strip names the one before and the one after.']],
      ['IN YOUR OWN UNITS', ['', 'They go by the country of your home. To change one: the panel [UNITS] on the site.']],
    ])}</div>${list([
      ['NOW', 'The hand goes round once in a day. 12 is noon and stands at the top, 00 is midnight.'],
      ['THE SKY', 'Hour by hour: the more cloud, the larger the puffs. On your paper the hours of the night are grey.'],
      ['RAIN OR SNOW', 'Strokes are rain, dots are snow. The longer, the more. The figure is the wettest hour.'],
      ['WARM OR COLD', 'The loop. Farther from the middle is warmer, the figures say how warm.'],
      ['THE WIND', 'The little arrows, one every three hours: the way it blows.'],
      ['TIME AND DAY', 'Your home\'s own.'],
      ['THE PRESSURE', 'The needle is now, the thin one a day ago, the triangle where it goes: here four less by 8 in the morning.'],
      ['IN FIGURES', 'The air, the next sunset or sunrise, how damp it is.'],
      ['THE NEXT DAYS', 'The sky, the warmest, the coldest.'],
      ['THE WIND NOW', 'The arrow flies the way it blows. 14, and 27 in the gusts.'],
      ['YESTERDAY', 'The dashed loop: how warm it was at the same hour.'],
      ['WHO SENT IT', 'And when.'],
    ], 1, 1, 10.2)}</div>`,
    title('Turn the dial down: the pressure. Down again: the temperature')
    + pair(leaf('weather-2', L(1, 68, 6) + U(2, 240, 66) + L(3, 101, 5) + L(4, 128, 37) + D(5, 276, 236) + D(6, 184, 264, 166, 264)),
      leaf('weather-3', L(7, 76, 6) + U(8, 190, 60, 212, 60) + L(9, 101, 5) + D(10, 283, 210) + D(11, 312, 276, 303, 276)))
    + list([
      ['NOW', 'And beside it what it is measured in.'],
      ['WHERE IT GOES', 'STEADY, RISING or FALLING.'],
      ['THEN AND LATER', 'What it was twelve hours ago, and what it will be twelve hours from now.'],
      ['THE SKY', 'Every three hours.'],
      ['THE LINE', 'A day and a half. Falling fast, the weather turns. The darker parts are the nights.'],
      ['THIS MINUTE', 'What is at its left has been. At its right is what comes, a day.'],
      ['NOW', 'How warm it is.'],
      ['THE DAY', 'The warmest and the coldest of the 24 hours.'],
      ['SNOW, GUSTS', 'From when till when it falls, and the strongest gust.'],
      ['THE LINE', 'How warm it will be, with the figure on it.'],
      ['RAIN OR SNOW', 'A bar for each hour it falls. The figure is the wettest hour.'],
    ], 4, 1, 10)
    + words([
      ['A WARNING', ['', 'STORM, THUNDER, PRESSURE or AIR: when one comes up, a small card says so for some seconds in the middle of RADAR and MAP. The paper has no lamp for it. More about them in the next chapter.']],
      ['BY TURNS WITH THE RADAR', ['', 'On the site, on the panel [SCREEN]: the weather for a minute, the radar for five, and so on by itself. Each change is a whole print.']],
      ['WHEN IT IS PRINTED', ['', 'The page is printed anew when a forecast comes, every half hour, and when a new hour begins.']],
    ]),
  ],
};

const sky = {
  name: 'SKY',
  large: true,
  more,
  sheets: [
    title('The stars and planets over your home, now. At the right a planet is picked')
    + pair(leaf('sky', U(1, 128, 40, 144, 148) + L(2, 210, 45) + L(3, 141, 44) + L(4, 9, 9) + U(5, 312, 20) + R(6, 98, 366) + R(7, 113, 396)),
      leaf('sky-picked', D(8, 221, 197) + U(9, 330, 22) + R(10, 66, 338) + R(11, 95, 362) + R(12, 280, 392)))
    + list([
      ['OVER YOUR HEAD', 'The middle. The rim is the horizon all round you.'],
      ['THE STARS', 'The larger the dot, the brighter. Thin lines make the figures, their names are Latin.'],
      ['A PLANET', 'Its name stands beside it.'],
      ['NORTH UP', 'Hold the board so that the side you look to is at the bottom.'],
      ['DAY OR NIGHT', 'And how long till the sun comes or goes.'],
      ['UP NOW', 'The brightest that are up. Behind each how high, in degrees.'],
      ['TURN, OR PRESS', 'Turned: SUN and MOON. Pressed: picks what stands highest.'],
      ['PICKED', 'A ring round it.'],
      ['WHAT IT IS', 'For a star in which constellation, for all of them how bright. Less is brighter.'],
      ['HOW HIGH', '0 is the horizon, 90 straight over you.'],
      ['WHICH WAY', 'Turn to the south-west. How long it will be up. For a planet how far it is.'],
      ['LET GO', 'EXIT. The dial goes to the one before and the next.'],
    ], 4, 1, 10)
    + words([
      ['EAST IS AT THE LEFT', ['', 'As on every map of the sky: you look up at it, not down. Hold the board over your head, and east and west are right.']],
      ['A GOOD MAP FOR OUTSIDE', ['', 'The paper gives no light, so your eyes stay used to the dark. A small red lamp is enough to read it. Take a power bank along.']],
      ['WHEN IT IS PRINTED', ['', 'Whole, with its greys, every five minutes and after a key. The sky moves slowly: in five minutes hardly more than a degree.']],
    ]),
    title('Turn the dial down: SUN. Down again: MOON')
    + pair(leaf('sky-sun', R(1, 21, 362) + R(2, 54, 346, 340, 57) + R(3, 66, 354) + R(4, 97, 350) + D(5, 330, 128)), leaf('sky-moon', R(6, 26, 340) + R(7, 47, 336) + R(8, 101, 352) + D(9, 330, 216)))
    + list([
      ['ITS DAY', 'When it rises and sets, at your home.'],
      ['HOW LONG', 'And how much longer or shorter than the day before.'],
      ['NOON', 'When it is highest, and how high. Not when the clock says 12.'],
      ['DAWN, DUSK, DARK', 'Told below.'],
      ['FROM MIDNIGHT TO MIDNIGHT', 'The part with the lines is the day, the rest is the night. The thick line is now.'],
      ['THE MOON NOW', 'WAXING, it grows. WANING, it gets less.'],
      ['HOW MUCH', 'of it is lit. AGE is the days since it was new.'],
      ['FULL AND NEW', 'The days of the next ones.'],
      ['HOW IT LOOKS', 'over your home tonight. At a home south of the equator it is turned round.'],
    ], 4, 1, 10)
    + words([
      ['IT ASKS NOBODY', ['', 'The radar works the sky out by itself, from the time and your home. So it is there without WiFi too, as long as the radar knows the time.']],
      ['DAWN, DUSK, DARK', ['', 'Between DAWN and DUSK one can read outside. DARK is when the last light of the sun is gone: from then on you see the faint stars.']],
      ['ON THE DESK TOO', ['', 'The sun and the moon stand on the owl\'s ring, where they are in the sky.']],
    ]),
  ],
};

const scan = {
  name: 'WIFI SCAN',
  large: true,
  more,
  sheets: [
    title('The networks round you, heard by the radar\'s own radio: BUSY at the left, WAVES at the right')
    + pair(leaf('scan', U(1, 235, 8) + L(2, 200, 17) + D(3, 144, 279) + U(4, 330, 28) + R(5, 96, 370) + R(6, 111, 396)),
      leaf('scan-waves', U(7, 155, 62, 143, 72) + L(8, 84, 10) + D(9, 126, 274) + R(10, 96, 372)))
    + list([
      ['HEARD, ROUTERS', 'The black column is what the radar hears itself, the clear one what the routers say.'],
      ['HOW BUSY', 'How much of the time each channel is taken, in percent. The rounds before stand behind.'],
      ['THE CHANNELS', '1 to 13. The black one is yours.'],
      ['THE BEST ONE', 'The quietest of 1, 6 and 11, and whether you are on it.'],
      ['WHO TALKS', 'Which networks take most of the time.'],
      ['TURN', 'BUSY, WAVES, LIST: three pages.'],
      ['A WAVE', 'A network on its channel. The higher, the louder.'],
      ['HOW LOUD', 'In dBm. \u221240 is very loud, \u221290 hardly there.'],
      ['ITS CHANNEL', 'Where the wave is highest. It reaches two channels to each side.'],
      ['THE LOUDEST', 'The list goes by loudness here.'],
    ], 4, 1, 10)
    + words([
      ['WHAT IT IS FOR', ['', 'To see which channel is free, where a router stands, and where in the house the WiFi is good. Nothing else: it sends nothing to the others and never reads what people send.']],
      ['GIVE IT A MINUTE', ['', 'The radar stays on your WiFi and listens in between, one channel after another. While the window is open the planes come a little more slowly.']],
      ['HOW IT IS PRINTED', ['', 'In black only, so that it can move without a flash: anew every five seconds.']],
    ]),
    title('LIST at the left. At the right a network is picked, and its card is there')
    + pair(leaf('scan-list', L(1, 32, 12) + U(2, 255, 24) + L(3, 44, 17) + R(4, 96, 366)),
      leaf('scan-picked', U(5, 330, 24) + R(6, 104, 366, 350, 88) + D(7, 287.5, 124, 305, 118) + R(8, 189, 366, 356, 178) + R(9, 280, 392)))
    + list([
      ['A NETWORK', 'The loudest stands first. A black bar: it is yours.'],
      ['HOW LOUD', 'In dBm. Nearer to zero is louder.'],
      ['ITS CHANNEL', 'Its lock, its kind, and how many devices are on it.'],
      ['IN ALL', 'How many are open, have an old lock, or hide their name.'],
      ['PICKED', 'Press the dial: the loudest. Then turn it, up and down the list.'],
      ['HOW LOUD NOW', 'And round it the last minute, as on a clock: the longer the bar, the louder it was then.'],
      ['THE HAND', 'Goes round once a minute.'],
      ['ITS CARD', 'Each line is told in ABOUT WIFI. FAR is only a guess.'],
      ['LET GO', 'EXIT.'],
    ], 5, 1, 9.8)
    + words([
      ['WHERE IS THE WIFI GOOD', ['', 'Pick your own network, take the board and a power bank, and go through the house. Stand still for ten seconds in each room and read the figure. \u221250 is very good, \u221270 will do, under \u221280 it breaks off.']],
      ['OPEN OR WITH AN OLD LOCK', ['', 'Is that your own network? Change it in the router today.']],
      ['ONLY 2.4 GHZ', ['', 'The chip of this board does not hear 5 GHz. Networks there are not shown. And the names it hears are sent to nobody.']],
    ]),
  ],
};

module.exports = { radar, map, ships, weather, sky, scan };
