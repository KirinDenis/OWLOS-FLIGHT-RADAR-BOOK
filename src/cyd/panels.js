// The panels under the dashboard's keys: each window's own, the whole board's, and those of a plane and a ship. A number
// stands over the name of each group of controls
const { figure, mark, list, names, cards, title } = require('../sheet.js');
const drawing = require('../drawing.js');
const typed = require('../typed.js');
const { ring } = require('./board.js');
const SEVEN = require('../7in/panels.js');

const [W, H] = [461, 109];
const at = (n, x) => mark(n, x, -7.500, 'middle', x, -5.6, x, 8.6);

// a panel and what is on it: groups [where its name begins, name, text]
const fig = (name, groups, over = '') => figure([-12, -16, W + 12, H + 2], 0.545, drawing(__dirname, `pics/bay-${name}.svg`, -1, -1, W + 2, H + 2) + over
  + groups.map(([x], i) => (Array.isArray(x) ? mark(i + 1, -4.5, x[1] + 2.3, 'end', -3.5, x[1], x[0], x[1]) : at(i + 1, x + 4))).join(''));
const panel = (name, words, groups, more, { cols = 3, size = 10.6, over } = {}) => title(words) + fig(name, groups, over) + list(groups.map(([, head, text]) => [head, text]), cols, 1, size) + cards(more, size);
const say = (head, ...lines) => names(head, lines.map((t) => ['', t]));

// a panel that is the same as the 7" board's. says: [what stands there, what it is here]
const seven = (name, ...says) => {
  const c = SEVEN.find((s) => s.name === name);
  const sheets = c.sheets.map((s) => says.reduce((t, [was, is]) => {
    if (!t.includes(was)) {
      throw new Error(`${name}: not in the text: ${was}`);
    }
    return t.replace(was, () => is);
  }, s));
  return { ...c, sheets };
};

// what stands at the same place on several panels says the same on each
const RANGE = 'How far the radar sees. The little window beside the word is the unit: a click, and it is the next one, KM, NM, MI.';
const UP = 'What is at the top of the picture, 15 degrees a step. Turn the knob or the ring itself. Press the knob: north.';
const NAMED = '[LABELS] in: every one has its name beside it, out: only the one you picked. [CARDS] is the ground under the names: SOLID, easy to read, or CLEAR, and the map is seen through it.';
const TOWNS = '[NAMES] are the towns: SOFT, THIN or BOLD.';
const NEAREST = 'The planes in the air, the nearest first: who it is, what type, how high, how far from home. The letters fall over, as on an old airport\'s board.';
const COLOURS = 'One of five for the whole screen. The lamp of the one it has is lit. PHOSPHOR is what the board calls EMERALD.';
const FRAMES = 'The corners of the keys on the screen: GLOW or PLAIN.';
const DRESS = [[325, 'COLOURS', COLOURS], [421, 'FRAMES', FRAMES]];

const windows = [{
  name: 'RADAR',
  large: true,
  sheets: [panel('radar', 'The panel that is out while RADAR is on the screen', [
    [8, 'RANGE', RANGE],
    [73, 'MAP UP', UP],
    [128, 'THE MAP', `[MAP] the land under the planes. ${NAMED} ${TOWNS}`],
    [221, 'THE PLANES', '[ON GROUND] those parked or taxiing too. [DATA BLOCK] up or down, and the speed in tens: 37 is 370. [VECTORS] a line ahead of each: the longer, the faster. [AUTOPILOT] the height the pilot has set. [SAY] the type or the height under the name.'],
    [297, 'THE SCOPE', '[SWEEP] the beam: FULL, DIM or OFF. [CLOCK] the time, UTC. [STEPS] a plane moves only when the beam goes over it, as on a real old one. [CONFLICT] two that come very close blink red. [LOST] one with no word for 12 seconds goes dim.'],
    [402, 'HEIGHTS', 'Planes over HIGHEST and under LOWEST are not shown. ALL: every one is. The figures are hundreds of feet: 050 is 5000 feet.'],
  ], [
    say('ONE BRINGS THE OTHER', 'NAMES and CARDS belong to the map: turn one of them, and MAP goes in by itself. STEPS needs the beam: put it in, and SWEEP comes on.'),
    say('CONFLICT IS A TOY', 'The radar works it out from data that is seconds old. Nothing to act on.'),
    say('ON THE BOARD TOO', 'The same is behind the gear on the desk, under RADAR and VIEW. Change it there, and the switch here goes along.'),
  ], { size: 10.3 })],
}, {
  name: 'MAP',
  large: true,
  sheets: [panel('map', 'The panel of MAP', [
    [8, 'RANGE', RANGE],
    [73, 'MAP IS', 'DARK, for the night, or LIGHT, in the map\'s own colours.'],
    [128, 'THE MAP', `[MAP] off leaves the planes alone on the glass. ${NAMED} ${TOWNS}`],
    [221, 'THE PLANES', 'As on RADAR.'],
    [297, 'THE NEAREST', NEAREST],
  ], [
    say('THE LIGHT MAP', 'Its towns are printed on it. So at LIGHT the switch NAMES is not there.'),
    say('NORTH IS UP', 'This map does not turn, as a printed one. RADAR and SHIPS do.'),
    say('SHIPS ON IT', 'With the key of the little ship on the screen, on the live one as well.'),
    say('THE MAP COMES SLOWLY', 'The board fetches it over its own WiFi, piece by piece. The one on the live screen is loaded by your computer.'),
    say('WHAT IS SAID TWICE', 'RANGE, THE MAP and THE PLANES are one setting each, wherever you turn them.'),
  ])],
}, {
  name: 'SHIPS',
  large: true,
  sheets: [panel('ships', 'The panel of SHIPS', [
    [8, 'RANGE', RANGE],
    [73, 'MAP UP', UP],
    [128, 'THE MAP', `[MAP] the coast under the ships. ${NAMED} ${TOWNS}`],
    [221, 'IN SIGHT', 'How many ships the board has now, how many of them go, how many lie still.'],
    [297, 'THE SCOPE', 'The beam and the clock, as on RADAR.'],
    [365, 'THE NEAREST', 'The ships, the nearest first: the name, how many knots it makes, how far away.'],
  ], [
    say('NO SEA NEAR?', 'Press [DATA], and at SHIPS AT type a port, say Rotterdam. The radar looks there for ships, and at home for planes.'),
    say('A LONG NAME', 'There is room for nine letters. The whole name is on the ship\'s card on the screen.'),
    say('STOPPED', 'At anchor, moored, or aground. The wind may swing it round, it is still the same place.'),
  ])],
}, {
  name: 'WEATHER',
  large: true,
  sheets: [panel('meteo', 'The panel of WEATHER: the instruments show the weather at your home', [
    [8, 'TEMPERATURE', 'The thick needle: how warm it is. The thin one: how it feels.'],
    [92, 'PRESSURE', 'The needle is now, the mark at the edge is 12 hours ago.'],
    [184, 'WIND', 'The arrow flies with the wind. In the middle: how fast.'],
    [276, 'HUMIDITY', 'How damp the air is, percent.'],
    [330, 'RAIN', 'The tube fills with the rain of this hour.'],
    [378, 'THE AIR', '[AIR] how clean it is. [UV] how strong the sun is. Low is good. [GAMMA] has no source of data: its level is not a measurement.'],
    [429, 'PAGE', 'What the board shows: [DIAL] the clock of the day, [PRESS] and [TEMP] the graphs.'],
  ], [
    say('SCALE AND SPEED IN', 'The unit of the dial beside them, on the board too. AUTO goes by the country of your home.'),
    say('WHERE FROM', 'The forecast is Open-Meteo\'s, for the place of your home.'),
    say('A WARNING', 'Storm, pressure and air light up at the left, under MASTER CAUTION. Which of them may, says [ALARM].'),
  ])],
}, {
  name: 'SKY',
  large: true,
  sheets: [panel('sky', 'The panel of SKY: is it worth going out tonight', [
    [8, 'THE SUN', 'How high it stands. Under 0 it has set, under \u221218 the night is quite dark.'],
    [70, 'THE MOON', 'As it looks tonight: how much of it is lit, and from which side.'],
    [132, 'UP AND DOWN', 'When the sun and the moon rise and set, by the clock at home.'],
    [200, 'CLOUDS', 'How much of the sky they cover, percent. Low: a night for stars.'],
    [233, 'A NIGHT FOR STARS', '[DARK] the sun is 12 degrees down or more. [CLEAR] less than a third of the sky is covered. [NO MOON] it is down, or too thin to matter.'],
    ...DRESS,
  ], [
    say('ALL THREE LIT', 'Then put a coat on. If one is dark, you see why it is not worth it yet.'),
    say('TURN THE SKY', 'With a finger on the board, or with the mouse on the live screen: drag it till the side you look to is at the bottom.'),
    say('NO INTERNET NEEDED', 'Sun, moon and stars are worked out on the board itself. Only the clouds come from the forecast.'),
  ], {
    over: `<circle class="paper" cx="98" cy="62" r="19.5"/><rect class="paper" x="86" y="74" width="24" height="7.4"/><g transform="translate(196 0) scale(-1 1)">${ring('line white', 98, 59, 12.5)}<path class="solid" d="M98 46.500A12.5 12.5 0 0 1 98 71.500A3.75 12.5 0 0 0 98 46.500Z"/></g><text class="glass" x="98" y="78" font-size="4" text-anchor="middle">WAXING 65%</text>`,
  })],
}, {
  name: 'WIFI SCAN',
  large: true,
  sheets: [panel('scan', 'The panel of WIFI SCAN', [
    [8, 'HOW BUSY EACH CHANNEL IS', 'WiFi at 2.4 GHz has 13 channels, as a road has lanes. Each tube fills with how much of the time somebody talks there. Low is good.'],
    [226, 'WHAT IT HEARS', '[NETWORKS] how many are round the board. [ITS CHANNEL] the one your own network is on. [THE QUIETEST] the one with the most room.'],
    ...DRESS,
  ], [
    say('CHANGE THE CHANNEL', 'That is done in your router, not here. Take 1, 6 or 11: the ones between them disturb both neighbours.'),
    say('GIVE IT A MINUTE', 'The board listens to one channel after another. After a minute the tubes stand where they belong.'),
    say('ITS FOUR PICTURES', 'BUSY, WAVES, LIST and FIND you choose on the screen itself, here or there.'),
  ])],
}, {
  name: 'THE DESK',
  large: true,
  sheets: [panel('desk', 'The panel of the desk', [
    [8, 'OPEN', 'A key for every window: the same as a finger on its plate on the desk. The panel of that window comes with it.'],
    [110, 'THE NEAREST', NEAREST],
    [274, 'TIME, UTC', 'The board\'s own clock. UTC is the time of all pilots, the same everywhere.'],
    ...DRESS,
  ], [
    say('BACK TO THE DESK', 'Turn the knob WINDOW to DESK, or press the little house on the live screen.'),
    say('THE OWL IN THE MIDDLE', 'Tap it: a card comes with the colours, the version and how much came and went.'),
    say('WATCH THE PLATES', 'Under the name of each window stands who sends its data, and how it answered the last time.'),
  ])],
}];

/* --- the whole board's --- */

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
  sheets: [panel('screen', 'What takes turns on it, which way it hangs, its colour', [
    [8, 'WINDOW AND WEATHER IN TURN', 'The weather comes by itself. The big ring: for how many minutes. The small knob: how long your window is there before it. The two little windows say it in words. Ring at OFF: the weather does not come.'],
    [216, 'THE GLASS', '[MOUNTED] FLIPPED, if the board hangs upside down. [KIND] which screen it has. [ALIGN] the five crosses once more, if the finger hits beside the key.'],
    ...DRESS,
  ], [
    say('AN EXAMPLE', 'Big ring at 1, small knob at 5: five minutes of RADAR, one minute of the weather, and so on, round and round.'),
    say('WHICH WINDOWS', 'RADAR, MAP and SHIPS take turns with the weather. SKY, WIFI SCAN and the desk stay as they are. A touch starts the count again.'),
    say('KIND', 'The 2.8\u2033 is sold with three screens. Is the picture a mirror, or like a negative? Try the next one here. On the 3.2\u2033 the switch is dark: there the button BOOT does it, in the first eight seconds. The 3.5\u2033 has one screen, and no such switch.'),
    say('ALIGN', 'Now the crosses are on the board: press each of them there, with a nail or a pen that is not sharp.'),
  ])],
}, seven('UNITS', ['under their dials', 'beside their dials']), {
  name: 'ALARM',
  large: true,
  sheets: [panel('alarm', 'What lights up, when, and for how long', [
    [8, 'LIGHT UP FOR', 'Press a breaker in and that alert may light: at the left of the dashboard, and the light on the board itself. Its colour is the colour of the lamp over it.'],
    [[8, 60.5], 'WEATHER WARNS OF', 'Which warnings belong to WEATHER. STORM: gusts from 75 km/h, or thunder. PRESSURE: 6 hPa in 12 hours. AIR: poor or worse. RADIATION has no source of data: it never lights.'],
    [198, 'NEAR IS', 'How close a plane must be for NEAR, in the unit of RANGE. Turn it, and NEAR goes in by itself.'],
    [260, 'THE LIGHT', '[HOW LONG] till you touch the screen, for 10 seconds, or while it lasts. [BRIGHT] LOW is for the bedroom. [ON SCREEN] the key with the house lights up too. [RED ON] the pin the red one is at.'],
    [410, 'TEST', 'Hold it: red, green and blue on the board, and every lamp of the dashboard. A dead one is seen at once.'],
  ], [
    say('NO RED IN THE TEST?', 'Throw RED ON the other way. On some boards the red one is at GPIO 4, on others at 22, and the radar cannot tell.'),
    names('THE COLOURS', [['', 'SOS red. IN RANGE green, TAKE-OFF blue, LANDING cyan: the planes you watch. NEAR white, NO DATA amber, WEATHER yellow.']]),
    say('WHOM IT WATCHES', 'Press [DATA] and type them at WATCH: a callsign or a registration, commas between them.'),
  ], { size: 10.3 })],
}, {
  name: 'DATA',
  large: true,
  sheets: [panel('data', 'What needs a keyboard, and where all of it comes from', DATA, [
    say('A PLACE', 'It is looked up when you press [SEND]. Under the lines stands what came of it.'),
    say('THE PASSWORD', 'It goes to the board over the cable, and nowhere else.'),
    say('IT TOOK IT', 'The board joins the new network by itself. The needle of WIFI at the left rises when it is there.'),
  ], { over: typed() })],
}, {
  name: 'BOARD',
  large: true,
  sheets: [panel('board', 'The board itself', [
    [8, 'THIS BOARD', 'Its name, its version, and how many hours it ran the last time, before it was started again.'],
    [82, 'MEMORY', 'How much of the chip\'s memory is free, in kilobytes. These boards have only this one.'],
    [160, 'FRAMES', 'How many pictures a second it draws.'],
    [238, 'TIME, UTC', 'The board\'s own clock, from the network.'],
    [316, 'FIRMWARE', '[VERSION] which one is written, when there are two. [FLASH] writes it again: click the cover, then throw the switch under it. WiFi, home and settings stay. [FORGET]: this page forgets the board, the board forgets nothing.'],
  ], [
    say('ANOTHER NAME', 'In the line over the dashboard press [RENAME], type, Enter.'),
    say('NOT YOUR BOARD?', 'The same line says which firmware is on it. [CHANGE IT] writes the one for the board you really have.'),
    say('LEAVE THE CABLE ALONE', 'While it is being flashed the bar at the top counts the percent. Then the board starts by itself. It does not begin? Hold BOOT while you plug the cable in, and once more.'),
  ])],
}];

module.exports = [...windows, ...board, seven('A PLANE', ['Click an empty place of the picture.', 'Press the cross on its card, on the live screen or on the board.']), seven('A SHIP')];
