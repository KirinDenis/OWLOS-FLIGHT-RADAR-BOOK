// The panels under the dashboard's keys: each window's own and the whole board's. A number stands over the name of each group
const { names } = require('../sheet.js');
const plates = require('../plates.js');
const typed = require('../typed.js');
const { ring } = require('../parts.js');

const { panel, say } = plates(__dirname);
const { RANGE, UP, NAMED, TOWNS, NEAREST, COLOURS } = plates.WORDS;
const FRAMES = 'The corners of the keys on the glass: GLOW or PLAIN.';
const DRESS = [[325, 'COLOURS', COLOURS.replace('screen', 'glass')], [421, 'FRAMES', FRAMES]];

const windows = [{
  name: 'RADAR',
  large: true,
  sheets: [panel('radar', 'The panel that is out while RADAR is on the glass', [
    [8, 'RANGE', RANGE],
    [73, 'MAP UP', UP],
    [128, 'THE MAP', `[MAP] the land under the planes. ${NAMED.replace('every one has its', 'the nearest have their').replace('beside it', 'beside them')} ${TOWNS}`],
    [221, 'THE PLANES', '[ON GROUND] those parked or taxiing too. [DATA BLOCK] up or down, and the speed in tens: 37 is 370. [VECTORS] a line ahead of each: the longer, the faster. [AUTOPILOT] the height the pilot has set. [SAY] the type or the height under the name.'],
    [297, 'THE SCOPE', '[SWEEP] the beam: FULL, DIM or OFF. [CLOCK] the time, UTC. [STEPS] a plane moves only when the beam goes over it, as on a real old one. [CONFLICT] two that come very close blink red. [LOST] one with no word for 12 seconds goes dim.'],
    [402, 'HEIGHTS', 'Planes over HIGHEST and under LOWEST are not shown. ALL: every one is. The figures are hundreds of feet: 050 is 5000 feet.'],
  ], [
    say('ONE BRINGS THE OTHER', 'NAMES and CARDS belong to the map: turn one of them, and MAP goes in by itself. STEPS needs the beam: put it in, and SWEEP comes on.'),
    say('CONFLICT IS A TOY', 'The radar works it out from data that is seconds old. Nothing to act on.'),
    say('ON THE BOARD TOO', 'The same is behind the gear on the desk, in one long list. Change it there, and the switch here goes along.'),
  ], { size: 10.3 })],
}, {
  name: 'MAP',
  large: true,
  sheets: [panel('map', 'The panel of MAP', [
    [8, 'RANGE', RANGE],
    [73, 'MAP UP', 'As on RADAR: the whole map turns.'],
    [128, 'THE MAP', `[MAP] off leaves the planes alone on the glass. [LABELS], [CARDS] and [NAMES] as on RADAR.`],
    [221, 'THE PLANES', 'As on RADAR.'],
    [297, 'MAP IS', 'DARK, for the night, or LIGHT, in the map\'s own colours. The board calls the light one CLASSIC.'],
    [352, 'THE NEAREST', 'The planes in the air, the nearest first: who it is, how high, how far from home. The letters fall over, as on an old airport\'s board.'],
  ], [
    say('THE LIGHT MAP', 'Its towns are printed on it. So at LIGHT the switch NAMES is not there.'),
    say('THE MAP COMES SLOWLY', 'The board fetches it over its own WiFi, piece by piece, and keeps it. The one on the live glass is loaded by your computer.'),
    say('WHAT IS SAID TWICE', 'RANGE, MAP UP, THE MAP and THE PLANES are one setting each, wherever you turn them.'),
  ])],
}, {
  name: 'WEATHER',
  large: true,
  sheets: [panel('meteo', 'The panel of WEATHER: more than the glass has room for, the weather at your home', [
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
    say('TURN THE SKY', 'With a finger on the board, or with the mouse on the live glass: drag it till the side you look to is at the bottom. Not by its very middle, there a finger only taps.'),
    say('NO INTERNET NEEDED', 'Sun, moon and stars are worked out on the board itself. Only the clouds come from the forecast.'),
  ], {
    over: `<circle class="paper" cx="98" cy="62" r="19.5"/><rect class="paper" x="86" y="74" width="24" height="7.4"/><g transform="translate(196 0) scale(-1 1)">${ring('line white', 98, 59, 12.5)}<path class="solid" d="M98 46.500A12.5 12.5 0 0 1 98 71.500A3.75 12.5 0 0 0 98 46.500Z"/></g><text class="glass" x="98" y="78" font-size="4" text-anchor="middle">WAXING 65%</text>`,
  })],
}, {
  name: 'THE DESK',
  large: true,
  sheets: [panel('desk', 'The panel of the desk', [
    [8, 'OPEN', 'A key for every window: the same as a finger on its circle on the desk. The panel of that window comes with it.'],
    [110, 'THE NEAREST', NEAREST],
    [274, 'TIME, UTC', 'The board\'s own clock. UTC is the time of all pilots, the same everywhere.'],
    ...DRESS,
  ], [
    say('BACK TO THE DESK', 'Turn the knob WINDOW to DESK, or press the little house on the live glass.'),
    say('THE OWL IN THE MIDDLE', 'Tap it: a card comes with the five colours and the version.'),
    say('WHAT IS NOT ON THIS GLASS', 'SHIPS and WIFI SCAN need a larger screen. The round boards do not have them.'),
  ])],
}];

/* --- the whole board's --- */

const LINES = [['WIFI', 'OWL NEST'], ['PASSWORD', '\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022'], ['HOME', 'Trencin'], ['WATCH', 'OWL77H, OWL412, OW-HVY']];
const board = [{
  name: 'SCREEN',
  large: true,
  sheets: [panel('screen', 'What takes turns on it, which way it is mounted, its colour', [
    [8, 'WINDOW AND WEATHER IN TURN', 'The weather comes by itself. The big ring: for how many minutes. The small knob: how long RADAR or MAP is there before it. The two little windows say it in words. Ring at OFF: the weather does not come.'],
    [216, 'THE GLASS', '[MOUNTED] FLIPPED, if the board stands on its head. [ALIGN] the five crosses once more, if the finger hits beside the key.'],
    ...DRESS,
  ], [
    say('AN EXAMPLE', 'Big ring at 1, small knob at 5: five minutes of RADAR, one minute of the weather, and so on, round and round.'),
    say('WHICH WINDOWS', 'RADAR and MAP take turns with the weather. SKY and the desk stay as they are. A touch starts the count again.'),
    say('ALIGN', 'Now the crosses are on the board: press each of them there and hold it for a second.'),
    say('THE LIGHT BEHIND THE GLASS', 'That of the CrowPanel is on or off, so there is no slider for it. On the other two boards it dims: the gear on the desk, VIEW, the rows BACKLIGHT and NIGHT.'),
  ])],
}, plates.borrowed(require('../7in/panels.js'), 'UNITS', ['the live screen', 'the live glass'], ['under their dials', 'beside their dials'], ['DISTANCE is also the little window at RANGE.', 'DISTANCE, ALTITUDE and SPEED are also at the right of the glass, under MEASURED IN.']), {
  name: 'ALARM',
  large: true,
  sheets: [panel('alarm', 'What lights up, when, and for how long', [
    [8, 'LIGHT UP FOR', 'Press a breaker in and that alert may light: at the left of the dashboard, and round the rim of the glass. Its colour is the colour of the lamp over it.'],
    [[8, 60.5], 'WEATHER WARNS OF', 'Which warnings belong to WEATHER. STORM: gusts from 75 km/h, or thunder. PRESSURE: 6 hPa in 12 hours. AIR: poor or worse. RADIATION has no source of data: it never lights.'],
    [202, 'NEAR IS', 'How close a plane must be for NEAR, in the unit of RANGE. Turn it, and NEAR goes in by itself.'],
    [274, 'ON THE GLASS', '[THE RIM] OFF: the glass never lights, only the lamps here. [HOW LONG] till you touch it, for 10 seconds, or while it lasts.'],
    [396, 'TEST', 'Hold it: every lamp of the dashboard is lit. A dead one is seen at once. The board itself does nothing.'],
  ], [
    names('THE COLOURS', [['', 'SOS red. IN RANGE green, TAKE-OFF blue, LANDING cyan: the planes you watch. NEAR white, NO DATA amber, WEATHER yellow.']]),
    say('WHOM IT WATCHES', 'Press [DATA] and type them at WATCH: a callsign or a registration, commas between them.'),
    say('TILL TOUCHED', 'A minute at most, then the rim is dark again even if nobody came.'),
  ], { size: 10.3 })],
}, {
  name: 'DATA',
  large: true,
  sheets: [panel('data', 'What needs a keyboard, and where all of it comes from', [
    [8, 'TYPE HERE', 'Click a line, type, press [SEND]. [WIFI] and [PASSWORD]: a network to join. [HOME]: a town, a postcode or two numbers. [WATCH]: planes to follow, up to eight, commas between them. [FORGET] takes the network in the line WIFI off the board.'],
    [162, 'PLANES FROM', '[SOURCE] FREE needs nothing. FR24 is Flightradar24, for a board that has a key of yours: the link Previous page on the site leads to where it is sent. [SERVER]: which of the free ones is asked first, the other stands by.'],
    [242, 'ANSWER', 'How long the two servers take. The thick needle is ADSB.LOL, the thin one ADSB.FI.'],
    [316, 'ASKING', 'A striped shutter falls while the board waits for an answer.'],
    [362, 'TRAFFIC', '[IN] and [OUT]: what came and went since it was switched on. [SEEN]: planes in range now.'],
    [428, 'MAP', '[COUNT ME] adds your country and your board to the map on the site. No home, no address.'],
  ], [
    say('THE ONLY KEYBOARD', 'There is none on a glass so small. WiFi, home and the planes you wait for are typed here and nowhere else.'),
    say('THE PASSWORD', 'It goes to the board over the cable, and nowhere else.'),
    say('IT TOOK IT', 'The board joins the new network by itself. The needle of WIFI at the left rises when it is there.'),
  ], { over: typed(LINES, 34, 12.05, 82.2) })],
}, {
  name: 'BOARD',
  large: true,
  sheets: [panel('board', 'The board itself', [
    [8, 'THIS BOARD', 'Its name, its version, and how many hours it ran the last time, before it was started again.'],
    [82, 'MEMORY', 'How much of the chip\'s memory is free, in kilobytes. The CrowPanel has only this one.'],
    [160, 'FRAMES', 'How many pictures a second it draws.'],
    [238, 'TIME, UTC', 'The board\'s own clock, from the network.'],
    [316, 'FIRMWARE', '[VERSION] which one is written, when there are two. [FLASH] writes it again: click the cover, then throw the switch under it. WiFi, home and settings stay. [FORGET]: this page forgets the board, the board forgets nothing.'],
  ], [
    say('ANOTHER NAME', 'In the line over the dashboard press [RENAME], type, Enter.'),
    say('NOT YOUR BOARD?', 'The same line says which firmware is on it. [CHANGE IT] writes the one for the board you really have.'),
    say('LEAVE THE CABLE ALONE', 'While it is being flashed the bar at the top counts the percent. Then the board starts by itself. It does not begin? Hold BOOT while you plug the cable in, and once more.'),
  ])],
}];

module.exports = [...windows, ...board];
