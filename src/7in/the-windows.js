// The windows: what is alike in all of them, then each
const { figure, mark, list, row, title, next } = require('../sheet.js');
const { radar } = require('./glass.js');
const W = require('./windows.js');

/* --- a window, on RADAR --- */

const K = 0.19;
const U = (n, x, y, ...more) => mark(n, x, -24, 'middle', x, -20, x, y, ...more);
const D = (n, x, y) => mark(n, x, 516, 'middle', x, 496, x, y);
const L = (n, y, x) => mark(n, -28, y + 7, 'end', -24, y, x, y);
const Q = (n, y, x) => mark(n, 828, y + 7, 'start', 824, y, x, y);
const one = figure([-50, -44, 850, 520], K, radar(1 / K) + W.edge()
  + U(1, 334, 104) + U(2, 400, 66, 356, 96) + L(3, 80, 202) + L(4, 156, 171) + L(5, 210, 26) + L(6, 303, 34)
  + U(7, 566, 16) + U(8, 674, 24) + U(9, 760, 16) + Q(10, 137, 794) + Q(11, 326, 794) + D(12, 503, 278) + D(13, 550, 464) + D(14, 656, 464) + D(15, 762, 464));

const A = 0.165;
const alone = (name, what, k = A) => figure([507, -6, 805, 478], k, W.alone(name, 1 / k, what));

const window = {
  name: 'A WINDOW: RADAR',
  large: true,
  sheets: [
    title('The window RADAR. The keys at the right are the same in every window') + one + list([
      ['A PLANE', 'Tap it: it is picked, and its card stays. Under its name the height in hundreds of feet and the speed in tens of knots.'],
      ['THE LINE', 'Where it is going.'],
      ['THE RINGS', 'How far it is from home.'],
      ['THE BEAM', 'Goes round and finds the planes one by one.'],
      ['THE RIM', 'Drag it round to turn the picture to the way you sit. Near north it snaps to north.'],
      ['A DART', 'A plane just outside the ring. It can be picked too.'],
      ['TIME AND HOME', 'An alarm lights up here, with its word.'],
      ['HOW MANY', 'Planes in the picture now.'],
      ['HOME', 'Back to the desk.'],
      ['THE CARD', 'The plane the beam found, or the one you picked. Tap the card to hold it, tap again to let it go.'],
      ['NEAREST', 'Tap a row to pick that plane.'],
      ['THREE DOTS', 'The right side away, the picture alone. The same dots bring it back.'],
      ['PAGE', 'The next page of the right side. There are five.'],
      ['− AND +', 'Farther and nearer.'],
      ['SET', 'What this window can change. [DONE] closes it.'],
    ], 3),
    title('PAGE on RADAR: five pages of the right side') + row([
      [alone('radar-picked', { page: 1 }), '1. THE PLANE', 'Its name, type and registration, height, speed, how far. Under it the three nearest to home.'],
      [alone('radar-2', { page: 2 }), '2. THE INSTRUMENTS', 'As in its cockpit: speed, horizon, height, warnings, compass, climb. They show the plane of the card.'],
      [alone('radar-3', { page: 3 }), '3. HEIGHTS', 'All of them from the side, west at the left, east at the right. Tap one to pick it.'],
      [alone('radar-4', { page: 4 }), '4. SUN AND MOON', 'How long till sunset or sunrise, and the day as a line: the sun is the dot.'],
      [alone('radar-5', { page: 5 }), '5. THE WEATHER NOW', 'And the day ahead. The arrow shows where the wind blows.'],
    ], 49, 10.4) + list([
      ['PICKED', 'Tap a plane, a dart, or a row of NEAREST. The card says YOU PICKED, and a plane that flies past the rim takes the picture with it.'],
      ['LET GO', 'Tap an empty place of the picture, or the card. The beam finds planes again.'],
      ['ANOTHER WINDOW', 'RADAR, MAP and SHIPS turn to the same page. WEATHER, SKY and WIFI SCAN keep a page each of their own.'],
    ], 3, 1, 10.4).replaceAll(/<i>\d<\/i>/g, ''),
    title('SET on RADAR: PAGE goes through its four pages') + row([
      [alone('radar-set-1', { page: 1, of: 4, asks: [3, 3, 3, 3], done: true }), '1. THE PICTURE', 'LOOK is how the glass glows. SHOW: names, lines ahead, rings, each on or off. BEAM: a turn in 8, 4 or 2 seconds. SHIPS BEHIND THEM: the ships in the same picture.'],
      [alone('radar-set-2', { page: 2, of: 4, asks: [3, 2, 3, 1, 1], done: true }), '2. UNITS AND HEIGHTS', 'Kilometres, nautical miles or miles, feet or metres, knots, km/h or mph. LOWEST and HIGHEST: planes under and over them are not shown.'],
      [alone('radar-set-3', { page: 3, of: 4, asks: [2, -1], done: true }), '3. GROUND AND WATCH', 'Planes parked or taxiing, shown or hidden. WATCH: up to eight planes to wait for, by callsign or registration.'],
      [alone('radar-set-4', { page: 4, of: 4, asks: [2, 3, 1, 2, 3], done: true }), '4. THE ALARMS', 'What lights the lamp beside the time: an emergency code, a watched plane, any plane near, no data. And how long the lamp stays.'],
    ], 58, 10.4) + list([
      ['LIT', 'The line under a word says it is on.'],
      ['AT ONCE', 'A key works when the finger comes down, and the radar remembers it.'],
      ['THE SAME EVERYWHERE', 'Units and alarms are for the whole radar. You find them behind the gear on the desk too.'],
    ], 3, 1, 10.4).replaceAll(/<i>\d<\/i>/g, ''),
  ],
};

/* --- SHIPS and MAP --- */

const S = 0.146;
const half = (inside, marks) => figure([-34, -40, 850, 524], S, inside + W.edge() + marks);
const q = (n, y, x = 795) => mark(n, 828, y + 9, 'start', 824, y, x, y);
const l = (n, y, x) => mark(n, -14, y + 9, 'end', -11, y, x, y);
const u = (n, x, y) => mark(n, x, -24, 'middle', x, -20, x, y);
const d = (n, x, y) => mark(n, x, 526, 'middle', x, 500, x, y);
const P = 0.137;                                       // SHIPS and MAP: a little smaller, their pages go under them
const pair = (inside, marks) => figure([-34, -40, 850, 524], P, inside + W.edge() + marks);
const ships = {
  name: 'SHIPS AND THE MAP',
  large: true,
  sheets: [
    title('SHIPS at the left, MAP at the right') + `<div class="beside">${pair(W.ships(1 / P, W.side('ships-1')), mark(1, 322, -24, 'middle', 322, -20, 322, 92, 298, 110) + q(2, 125) + q(3, 330) + d(4, 656, 464))}${pair(W.map(1 / P, W.side('radar-picked')), u(5, 186, 30) + d(6, 200, 466) + q(7, 125) + d(8, 762, 464))}</div>` + list([
      ['A SHIP', 'Tap it and it is picked, as a plane is. The line shows where it goes. No line: it stands.'],
      ['ITS CARD', 'Kind, where it is bound, length, speed, how far.'],
      ['NEAREST', 'Tap a row to pick that ship.'],
      ['− AND +', 'Farther and nearer, for the ships and the planes alike.'],
      ['A PLANE ON THE MAP', 'Tap it. Height and speed stand under its name.'],
      ['THE MAP', 'From OpenStreetMap. It is fetched over WiFi piece by piece, then the radar keeps it.'],
      ['THE CARD', 'The same plane as on RADAR.'],
      ['SET ON THE MAP', 'LOOK: [MAP] is dark, [CLASSIC] is light. ON THE MAP: [PLANES] or [SHIPS].'],
    ], 4) + next('PAGE on SHIPS') + `<div class="beside">${row([
      [alone('ships-2', { page: 2 }, 0.12), '', ''], [alone('ships-3', { page: 3 }, 0.12), '', ''],
    ], 36).replace('class="sides"', 'class="sides" style="gap: 6mm"')}${list([
      ['THE INSTRUMENTS', 'Page 2: speed, the wheel, how deep the ship lies in the water, what it says of itself, its bow on the compass, its size.'],
      ['SIZES', 'Page 3: the biggest ships side by side, in metres. Tap a row to pick one.'],
      ['PAGES 4 AND 5', 'Sun and moon, and the weather, as on RADAR.'],
      ['FAR FROM THE SEA', 'The gear, DATA, SHIPS AT: type a port, and the ships there are shown.'],
      ['WHO TELLS IT', 'The ships tell their places by radio and people\'s receivers on the shore hear them. A ship nobody hears is not there. Not for navigation.'],
    ], 1, 9)}</div>`,
  ],
};

/* --- WEATHER --- */

const weather = {
  name: 'WEATHER',
  large: true,
  sheets: [
    title('The dial at the left, the graphs at the right. Tap the picture to change one for the other') + `<div class="beside">${half(W.dial(1 / S, W.side('weather-1', { mid: [1, 2] })), u(1, 319, 36) + l(2, 150, 46) + l(3, 104, 226) + d(4, 184, 412) + d(5, 272, 291) + d(6, 656, 464))}${half(W.graphs(1 / S, W.side('weather-3', { page: 3, mid: [2, 2] })), u(7, 300, 136) + d(8, 213.2, 409) + d(9, 278, 322) + q(10, 214))}</div>` + list([
      ['NOW', 'The hand goes round once in 24 hours, like an hour hand. 12 is noon and stands at the top.'],
      ['THE SKY', 'Hour by hour, cloud or sun. The shaded part is the night.'],
      ['WARM OR COLD', 'The loop: farther from the middle is warmer. The figures say how warm.'],
      ['RAIN OR SNOW', 'A stroke for each hour it falls.'],
      ['IN THE MIDDLE', 'The weather at this minute.'],
      ['‹ DIAL ›', 'Dial, graphs, dial: the same as a tap on the picture.'],
      ['PRESSURE', 'A day and a half of it. Falling fast, the weather turns.'],
      ['NOW', 'The upright line. What is at its left has been.'],
      ['TEMPERATURE', 'With the sky over it, and rain or snow at the foot.'],
      ['NEXT DAYS', 'Page 3: the coldest and the warmest of each day.'],
    ], 4, 1, 10.4),
    title('PAGE and SET on WEATHER') + row([
      [alone('weather-1', { page: 1, mid: [1, 2] }, A), '1. NOW', 'How warm it feels, how damp, how much cloud, how clean the air is. When rain or snow starts, and the sunset.'],
      [alone('weather-2', { page: 2, mid: [1, 2] }, A), '2. INSTRUMENTS', 'Warmth, pressure, damp, wind, where it blows, and the lamps of the warnings.'],
      [alone('weather-3', { page: 3, mid: [1, 2] }, A), '3. NEXT DAYS', 'From the coldest to the warmest of each day. Page 4 is the sun and the moon, page 5 the day ahead.'],
      [alone('weather-set-1', { page: 1, of: 2, asks: [3, 2, 3, 4], done: true, mid: [1, 2] }, A), 'SET, 1', 'The units. BY COUNTRY: as your country counts. Press the lit key again to go back to that.'],
      [alone('weather-set-2', { page: 2, of: 2, asks: [2, 2, 2, 2, 2], done: true, mid: [1, 2] }, A), 'SET, 2', 'RAIN in millimetres or inches, and which warnings may light the lamp.'],
    ], 49, 10.4),
  ],
};

/* --- SKY --- */

const sky = {
  name: 'SKY',
  large: true,
  sheets: [
    title('The sky over your home, now') + `<div class="beside">${figure([-50, -40, 850, 520], 0.19, W.taken('sky', 1 / 0.19, W.side('sky-1', { mid: [1, 4] })) + W.edge() + u(1, 312, 25) + mark(2, -14, 199, 'end', -11, 192, 26, 192) + mark(3, -14, 377, 'end', -11, 370, 64, 370) + q(4, 330) + q(5, 125) + d(6, 656, 464))}${list([
      ['THE HORIZON', 'The rim. The middle of the picture is straight over your head. East is at the left: you look up, not down.'],
      ['A PLANET, A STAR', 'Tap it: how high, which way, when it sets or rises.'],
      ['THE WAY YOU FACE', 'Drag the sky round till that side is at the bottom. Now it is what you see out of the window.'],
      ['THEN', 'What else is up. Tap a row to pick it.'],
      ['THE CARD', 'The highest one, or the one you picked. Tap the card to hold it or let it go.'],
      ['‹ PICK ›', 'The next one down, the next one up.'],
    ], 1, 1, 10.4)}</div>`,
    title('PAGE and SET on SKY') + row([
      [alone('sky-2', { page: 2, mid: [1, 4] }, A), '2. INSTRUMENTS', 'Sun and moon time, how high it stands, which way, and what kind of night it is.'],
      [alone('sky-3', { page: 3, mid: [1, 4] }, A), '3. TONIGHT', 'The planets and the moon: the bar is the time each is up. DARK says when the night is quite black.'],
      [alone('sky-4', { page: 4, mid: [1, 4] }, A), '4. THE SUN', 'How long till it rises or sets, how long the day is, and whether tomorrow is longer.'],
      [alone('sky-5', { page: 5, mid: [1, 4] }, A), '5. THE MOON', 'How much of it is lit, when it rises and sets, and its next four phases.'],
      [alone('sky-set', { page: 1, of: 1, asks: [3, 3, 4], done: true, mid: [1, 4] }, A), 'SET', 'Names, figures of the stars, rings, and the way you face.'],
    ], 49, 10.4),
  ],
};

/* --- WIFI SCAN --- */

const Z = 0.141;
const left = (inside) => figure([-8, -8, 502, 488], Z, `<g style="--mm: ${1 / Z}px"><rect class="thin" x="-6" y="-4" width="500" height="480" rx="9"/></g>${inside}`);
const scan = {
  name: 'WIFI SCAN',
  large: true,
  sheets: [
    title('Four pictures of the WiFi round you. The key in the middle, ‹ BUSY ›, goes through them') + row([
      [figure([-8, -8, 808, 490], Z, W.busy(1 / Z, W.side('scan-1', { mid: [1, 4] })) + W.edge()), 'BUSY', 'How much of the time each of the 13 channels is taken. A low column is a good channel. Lined: what the radar hears itself. Clear: what the routers say of their own channel. Behind: the rounds before. Tap a column to pick the channel.'],
      [figure([-8, -8, 808, 490], Z, W.find(1 / Z, W.side('scan-find-side', { mid: [4, 4] })) + W.edge()), 'FIND', 'For walking up to a router. The figure is how loud it is: nearer to zero is louder. The columns are the last minute and wind in to the network. Take a few steps and read: WARMER, STEADY or COLDER. The metres are a rough guess.'],
    ], 121) + '<div style="height: 3mm"></div>' + row([
      [left(W.whole(W.waves(), '', 1 / Z)), 'WAVES', 'Each network on its channel, as high as it is loud. Tap one to pick it.'],
      [left(W.whole(W.image('pics/scan-list.svg', 0, 0, 492, 480) + W.levels(), '', 1 / Z)), 'LIST', 'All of them. Drag to scroll, tap to pick.'],
      [alone('scan-3', { page: 3, mid: [1, 4] }, Z), 'PAGE 3', 'The quietest of 1, 6 and 11: the one to give your router.'],
      [alone('scan-4', { page: 4, mid: [1, 4] }, Z), 'PAGE 4', 'Who talks the most.'],
    ], 74).replace(/width: 74mm(?=">(?:(?!width: 74mm).)*PAGE [34])/gs, 'width: 45mm'),
  ],
};

module.exports = { window, ships, weather, sky, scan };
