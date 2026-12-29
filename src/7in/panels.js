// The panels under the dashboard's keys: each window's own, the whole board's, and those of a plane and a ship. A number
// stands over the name of each group of controls
const { esc, figure, mark, list, names, cards, title } = require('../sheet.js');
const drawing = require('../drawing.js');
const { box, path, ring } = require('./board.js');

const [W, H] = [461, 109];
const pic = (name) => drawing(__dirname, `pics/bay-${name}.svg`, -1, -1, W + 2, H + 2);
const at = (n, x) => mark(n, x, -7.500, 'middle', x, -5.6, x, 8.6);

// a panel and what is on it: groups [where its name begins, name, text]. first: its first number
const fig = (name, groups, { scale = 0.545, first = 1, over = '' } = {}) => figure([-12, -16, W + 12, H + 2], scale, pic(name) + over
  + groups.map(([x], i) => (Array.isArray(x) ? mark(i + first, -4.5, x[1] + 2.3, 'end', -3.5, x[1], x[0], x[1]) : at(i + first, x + 4))).join(''));
const told = (groups, cols, size, first = 1) => list(groups.map(([, name, text]) => [name, text]), cols, first, size);
const panel = (name, words, groups, cols = 3, size = 10.6) => title(words) + fig(name, groups) + told(groups, cols, size);
// the left end of a panel, that has nothing more on it
const part = (name, w, groups, first, scale = 0.545) => figure([-3, -16, w, H + 2], scale, `<svg x="-3" y="-16" width="${w + 3 - 0.5}" height="${H + 18}" viewBox="-3 -16 ${w + 2.5} ${H + 18}">${pic(name)}</svg>`
  + path('line', `M${w - 2} 0l-3 18 5 18-6 19 6 18-4 18 2 18`) + groups.map(([x], i) => at(i + first, x + 4)).join(''));

const PICTURE = 'How the glass glows: CLASSIC, DIGITAL or SOFT.';
const SIDE = '[SIDE] OUT: the instruments stand at the right. AWAY: the picture goes all the way across.';
const RANGE = 'How far the radar sees. The little window beside the word is the unit: a click, and it is the next one, KM, NM, MI.';
const UP = 'What is at the top of the picture, 15 degrees a step. Turn the knob or the ring itself. Press the knob: north.';

const windows = [{
  name: 'RADAR',
  large: true,
  sheets: [panel('radar', 'The panel that is out while RADAR is on the screen', [
    [8, 'THE PICTURE', `[LOOK] ${PICTURE} ${SIDE}`],
    [90, 'RANGE', RANGE],
    [156, 'MAP UP', UP],
    [214, 'SHOWN', '[MAP] the land under the planes. [LABELS] their names. [LINES] where each will be. [RINGS] how far. [ON GROUND] planes parked or taxiing.'],
    [294, 'SHIPS BEHIND', 'The ships in the same picture, clear, faint or none.'],
    [346, 'BEAM', 'How fast it goes round: once in 8, in 4 or in 2 seconds.'],
    [402, 'HEIGHTS', 'Planes over HIGHEST and under LOWEST are not shown. ALL: every one is. The figures are hundreds of feet: 050 is 5000 feet.'],
  ]) + cards([
    names('ONE FOR ALL', [['', 'RANGE is one for RADAR, MAP, SHIPS and the desk. LOOK is one for all the windows that have it.']]),
    names('EACH ITS OWN', [['', 'SIDE is remembered for every window apart.']]),
    names('ON THE BOARD TOO', [['', 'The same is behind [SET] and the gear on the board. Change it there, and the switch here goes along.']]),
  ], 10.6)],
}, {
  name: 'MAP AND SHIPS',
  large: true,
  sheets: [panel('map', 'The panel of MAP', [
    [8, 'THE PICTURE', `[MAP IS] DARK for the night, LIGHT in the map's own colours. ${SIDE}`],
    [90, 'RANGE', RANGE],
    [156, 'MAP UP', UP],
    [214, 'SHOWN', 'As on RADAR. [MAP] off leaves the planes alone on the glass.'],
    [294, 'THE OTHERS', 'The ships behind the planes, or the planes behind the ships.'],
    [346, 'WHAT IS ON IT', 'The planes, or the ships.'],
  ]) + cards([
    names('THE PANEL OF SHIPS', [['', 'The same as the panel of RADAR, without HEIGHTS and without ON GROUND. In place of SHIPS BEHIND it has [PLANES BEHIND].']]),
    names('NO SEA NEAR?', [['', 'Press [DATA], and at SHIPS AT type a port.']]),
    names('THE MAP COMES SLOWLY', [['', 'The board fetches it over its own WiFi, piece by piece, and keeps it.']]),
  ], 10.6)],
}, {
  name: 'WEATHER',
  large: true,
  sheets: [panel('meteo', 'The panel of WEATHER: the instruments show the weather at your home', [
    [8, 'THE PICTURE', `[LOOK] ${PICTURE} ${SIDE}`],
    [90, 'TEMPERATURE', 'The thick needle: how warm it is. The thin one: how it feels.'],
    [146, 'PRESSURE', 'The needle is now, the mark at the edge is 12 hours ago.'],
    [202, 'WIND', 'The arrow flies with the wind. In the middle: how fast.'],
    [258, 'RAIN', 'The tube fills with the rain of this hour.'],
    [314, 'HUMIDITY', 'How damp the air is, percent.'],
    [366, 'THE AIR', '[AIR] how clean it is. [UV] how strong the sun is. Low is good. [GAMMA] has no source of data: its level is not a measurement.'],
    [424, 'SHOW', 'What the board shows: [DIAL] the clock of the day, [PRESS] the graphs.'],
  ]) + cards([
    names('THE SMALL KNOBS', [['', 'The unit of the dial over them, on the board too. AUTO goes by the country of your home.']]),
    names('WHERE FROM', [['', 'The forecast is Open-Meteo\'s, for the place of your home.']]),
    names('A WARNING', [['', 'Storm, pressure and air light up at the left, under MASTER CAUTION. Which of them may, says [ALARM].']]),
  ], 10.6)],
}, {
  name: 'SKY',
  large: true,
  sheets: [title('The panel of SKY') + fig('sky', [[8], [90], [156], [236], [298], [360], [428]], {
    over: `<circle class="paper" cx="326" cy="62" r="19.5"/><g transform="translate(652 0) scale(-1 1)">${ring('line white', 326, 59, 12.5)}<path class="solid" d="M326 46.500A12.5 12.5 0 0 1 326 71.500A3.75 12.5 0 0 0 326 46.500Z"/></g><text class="glass" x="326" y="78" font-size="4" text-anchor="middle">WAXING 65%</text>`,
  }) + told([
    [0, 'THE PICTURE', `[LOOK] ${PICTURE} ${SIDE}`],
    [0, 'YOU FACE', 'Turn the ring to the side you look at. What is before you stands at the bottom of the picture. Press the knob: north.'],
    [0, 'SHOWN', '[NAMES] of the stars and planets. [FIGURES] the lines of the constellations. [RINGS] how high over the horizon.'],
    [0, 'THE SUN', 'How high it stands. Under 0 it has set, under −18 the night is quite dark.'],
    [0, 'THE MOON', 'As it looks tonight: how much of it is lit, and from which side.'],
    [0, 'UP AND DOWN', 'When the sun and the moon rise and set, by the clock at home.'],
    [0, 'CLOUDS', 'How much of the sky they cover. Low: a night for stars.'],
  ], 3, 10.6)],
}, {
  name: 'WIFI SCAN AND THE DESK',
  large: true,
  sheets: [`<div class="three"><div>${title('WIFI SCAN')}${part('scan', 94, [[8]], 1)}</div><div>${title('The desk')}${part('desk', 160, [[8], [90]], 2)}</div><div>${title('The desk with a 3D map')}${part('desk3d', 160, [[8]], 4)}</div></div>`
    + list([
      ['WIFI SCAN', `[LOOK] ${PICTURE} [SIDE] as on RADAR. Which of its four pictures is out you choose on the screen itself, with the key in the middle.`],
      ['THE LIGHT ON THE MAP', '[AUTO] goes by the sun over your home. [DAY], [DUSK], [NIGHT] stay so. [WINDOWS] AWAY: the map alone.'],
      ['RANGE', 'How far the desk\'s map reaches. The same RANGE as on RADAR.'],
      ['3D MAP IS ON IT', 'This lamp is lit when the desk has a picture sent from the site. It brings its own light, so the four keys are not needed.'],
    ], 2, 1, 10.6)
    + cards([
      names('A 3D MAP FOR THE DESK', [['', 'At the foot of the big map on the site press [3D MAP TO BOARD], drag the map as you like it, then [SEND TO THE BOARD].']]),
      names('OPEN A WINDOW', [['', 'Turn the knob WINDOW, or click the little window on the live screen.']]),
      names('BACK TO THE DESK', [['', 'WINDOW at DESK, or the key [HOME] on the live screen.']]),
    ], 10.6)],
}];

/* --- the whole board's --- */

// what is typed in DATA, on the dark glass: real fields of the page, not of the panel's drawing
const typed = (() => {
  const say = (x, y, text, size = 4.6) => `<text class="glass" x="${x}" y="${y}" font-size="${size}">${esc(text)}</text>`;
  const rows = [['WIFI', 'OWL NEST'], ['PASSWORD', '••••••••••'], ['HOME', 'Trencin'], ['SHIPS AT', 'Rotterdam'], ['WATCH', 'OWL77H, OWL412, OW-HVY']];
  return rows.map(([name, v], i) => say(20, 31.7 + 12.83 * i, name, 4) + box('line', 47.9, 26 + 12.83 * i, 92.1, 8.2, 0.8) + say(50.5, 31.7 + 12.83 * i, v)).join('')
    + box('line', 20, 90.2, 20.9, 7.8, 0.8) + say(25, 95.5, 'SEND', 4.4) + box('line', 44.1, 90.2, 26.3, 7.8, 0.8) + say(49.4, 95.5, 'FORGET', 4.4);
})();
const DATA = [
  [8, 'TYPE HERE', 'Click a line, type, press [SEND]. [WIFI] and [PASSWORD]: a network to join. [HOME]: a town, a postcode or two numbers. [SHIPS AT]: a port. [WATCH]: planes to follow, up to eight, commas between them. [FORGET] takes the network in the line WIFI off the board.'],
  [162, 'PLANES FROM', '[SOURCE] FREE needs nothing. FR24 is Flightradar24, for a board that has a key of yours: the link Previous page on the site leads to where it is sent. [SERVER]: which of the free ones is asked first, the other stands by.'],
  [242, 'ANSWER', 'How long the two servers take. The thick needle is ADSB.LOL, the thin one ADSB.FI.'],
  [316, 'ASKING', 'A striped shutter falls while the board waits for an answer.'],
  [362, 'TRAFFIC', '[IN] and [OUT]: what came and went since it was switched on. [SEEN]: planes in range now.'],
  [428, 'MAP', '[COUNT ME] adds your country and your board to the map on the site. No home, no address.'],
];
const board = [{
  name: 'SCREEN',
  large: true,
  sheets: [panel('screen', 'Its colour, what takes turns on it, which way it hangs', [
    [8, 'COLOUR', 'One of the board\'s three. The lamp of the one it has is lit.'],
    [130, 'WINDOW AND WEATHER IN TURN', 'The weather comes by itself. The big ring: for how many minutes. The small knob: how long your window is there before it. The two little windows say it in words. Ring at OFF: the weather does not come.'],
    [342, 'MOUNTED', 'FLIPPED, if the board hangs upside down.'],
  ]) + cards([
    names('AN EXAMPLE', [['', 'Big ring at 1, small knob at 5: five minutes of RADAR, one minute of the weather, and so on, round and round.']]),
    names('WHICH WINDOWS', [['', 'RADAR, MAP and SHIPS take turns with the weather. SKY, WIFI SCAN and the desk stay as they are.']]),
    names('THE LAMPS OVER THE WORDS', [['', 'Lit: this one is on the screen now.']]),
  ], 10.6)],
}, {
  name: 'UNITS',
  large: true,
  sheets: [panel('units', 'What everything is measured in', [
    [8, 'DISTANCE', 'Kilometres, nautical miles or miles.'],
    [72, 'ALTITUDE', 'Of the planes: feet or metres.'],
    [136, 'SPEED', 'Of the planes: knots, km/h or mph.'],
    [200, 'TEMPERATURE', 'AUTO goes by the country of your home, here and in the next three.'],
    [264, 'PRESSURE', 'Hectopascals, millimetres or inches of mercury.'],
    [328, 'WIND', 'Km/h, metres a second, mph or knots.'],
    [392, 'RAIN', 'Millimetres or inches.'],
  ]) + cards([
    names('AT ONCE, EVERYWHERE', [['', 'The board, the live screen and the dials of the dashboard change together.']]),
    names('THE SAME UNIT ELSEWHERE', [['', 'DISTANCE is also the little window at RANGE. TEMPERATURE, PRESSURE, WIND and RAIN are also under their dials on the panel of WEATHER.']]),
    names('AS PILOTS HAVE IT', [['', 'NM, FEET and KNOTS.']]),
  ], 10.6)],
}, {
  name: 'ALARM',
  large: true,
  sheets: [panel('alarm', 'What lights up, when, and for how long', [
    [8, 'LIGHT UP FOR', 'Press a breaker in and that alert may light: at the left of the dashboard, and as the lamp beside the time on the board. Its colour is the colour of the lamp over it.'],
    [[8, 60.5], 'WEATHER WARNS OF', 'Which warnings belong to WEATHER. STORM: gusts from 75 km/h, or thunder. PRESSURE: 6 hPa in 12 hours. AIR: poor or worse. RADIATION has no source of data: it never lights.'],
    [226, 'NEAR IS', 'How close a plane must be for NEAR. In the unit of RANGE.'],
    [286, 'THE LAMP', 'It stays lit till you touch the screen, for 10 seconds, or till the thing itself ends.'],
    [338, 'TEST', 'Hold it: every lamp of the dashboard lights. A dead one is seen at once.'],
    [370, 'WATCHED', 'The planes you follow, and where each is now. Click it to type them.'],
  ]) + cards([
    names('RED', [['', 'SOS: a plane round your home sends 7500, 7600 or 7700.']]),
    names('A WATCHED PLANE', [['', 'IN RANGE green, TAKE-OFF blue, LANDING cyan.']]),
    names('THE OTHERS', [['', 'NEAR white, NO DATA amber, WEATHER yellow.']]),
  ], 10.6)],
}, {
  name: 'DATA',
  large: true,
  sheets: [title('What needs a keyboard, and where all of it comes from') + fig('data', DATA, { over: typed }) + told(DATA, 3, 10.6) + cards([
    names('A PLACE', [['', 'It is looked up when you press [SEND]. Under the lines stands what came of it.']]),
    names('THE PASSWORD', [['', 'It goes to the board over the cable, and nowhere else.']]),
    names('IT TOOK IT', [['', 'The board joins the new network by itself. The needle of WIFI at the left rises when it is there.']]),
  ], 10.6)],
}, {
  name: 'BOARD',
  large: true,
  sheets: [panel('board', 'The board itself', [
    [8, 'THIS BOARD', 'Its name, its version, and how many hours it ran the last time, before it was started again.'],
    [74, 'MEMORY', 'At the left the chip\'s own, small and fast. At the right the big one beside it, for maps and pictures. How much of each is free.'],
    [198, 'FRAMES', 'How many pictures a second it draws.'],
    [262, 'TIME, UTC', 'The board\'s own clock, from the network.'],
    [340, 'FIRMWARE', '[VERSION] which one is written, when there are two. [FLASH] writes it again: click the cover, then throw the switch under it. WiFi, home and settings stay. [FORGET]: this page forgets the board, the board forgets nothing.'],
  ]) + cards([
    names('ANOTHER NAME', [['', 'In the line over the dashboard press [RENAME], type, Enter.']]),
    names('NOT YOUR BOARD?', [['', 'The same line says which firmware is on it. [CHANGE IT] writes the one for the board you really have.']]),
    names('LEAVE THE CABLE ALONE', [['', 'While it is being flashed the bar at the top counts the percent. Then the board starts by itself.']]),
  ], 10.6)],
}];

/* --- what is picked --- */

const picked = [{
  name: 'A PLANE',
  large: true,
  sheets: [panel('flight', 'Click a plane on the live screen: its instruments come out by themselves', [
    [8, 'SPEED', 'As the pilot sees it. The scale: knots, km/h, mph.'],
    [119, 'HORIZON', 'Nose up or down, and how it banks in a turn.'],
    [197, 'ALTITUDE', 'As a clock: the long hand hundreds, the short one thousands, the mark at the edge tens of thousands.'],
    [298, 'HEADING', 'Where it flies. The mark at the edge: which way it is turning.'],
    [378, 'CLIMB', 'How fast it goes up or down.'],
  ]) + cards([
    names('THERE AND BACK', [['', 'The key with the window\'s name brings the settings, [PICKED] brings the instruments again.']]),
    names('LET IT GO', [['', 'Click an empty place of the picture.']]),
    names('READ THE HEIGHT', [['', 'On this drawing: the mark past 2, the short hand between 3 and 4, the long one between 5 and 6. It is 23,550 feet.']]),
  ], 10.6)],
}, {
  name: 'A SHIP',
  large: true,
  sheets: [panel('ship', 'WINDOW at SHIPS, and click a ship', [
    [8, 'SPEED', 'Over the ground, in knots.'],
    [86, 'HEADING', 'Where the bow points. The mark: where the ship really goes.'],
    [164, 'FROM HOME', 'The arrow points at the ship from your home. In the middle: how far.'],
    [242, 'DRAUGHT', 'How deep the ship sits in the water, metres.'],
    [288, 'SIZE', 'How long, how wide, how deep.'],
    [354, 'SHE IS', 'Under way, at anchor, moored at a quay, fishing, sailing, or aground. One of them is lit.'],
  ]) + cards([
    names('A SHIP THAT STANDS', [['', 'Its bow still points somewhere: the wind and the tide turn it.']]),
    names('NOTHING AT DRAUGHT OR SIZE?', [['', 'The crew types these by hand. Some do not.']]),
    names('NOT FOR NAVIGATION', [['', 'A ship nobody hears is not there.']]),
  ], 10.6)],
}];

module.exports = [...windows, ...board, ...picked];
