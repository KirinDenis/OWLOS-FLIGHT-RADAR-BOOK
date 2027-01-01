// The panels under the dashboard's keys: each window's own, the whole board's, and those of a plane and a ship. A number
// stands over the name of each group of controls
const plates = require('../plates.js');
const typed = require('../typed.js');
const { ring } = require('../parts.js');

const { panel, say } = plates(__dirname);
const seven = (name, ...says) => plates.borrowed(require('../7in/panels.js'), name, ...says);   // the same as the 7" board's
const { RANGE, UP, NEAREST } = plates.WORDS;
const WATCHED = 'Those you wait for, and where each is: LOOKING, FLYING, IN RANGE or LANDED.';
const CLOCK = [402, 'TIME, UTC', 'The time of all pilots, the same everywhere.'];

const windows = [{
  name: 'RADAR',
  large: true,
  sheets: [panel('radar', 'The panel that is out while RADAR is on the paper', [
    [8, 'RANGE', `${RANGE} The board\'s own dial turns the same.`],
    [73, 'MAP UP', UP],
    [128, 'SHOWN', '[MAP] the land under the planes. [ON GROUND] planes parked or taxiing too.'],
    [158, 'SAY', 'What stands beside a plane: its type, B738, or its height.'],
    [189, 'THE NEAREST', NEAREST],
    [306, 'THE ONES YOU WATCH', WATCHED],
    [402, 'HEIGHTS', 'Planes over HIGHEST and under LOWEST are not shown. ALL: every one is. The figures are hundreds of feet: 050 is 5000 feet.'],
  ], [
    say('ON THE LIST, OFF THE LIST', 'Pick a plane with the dial and hold it down: it is on the list of those you watch. Once more: off again. Or type it at WATCH, under [DATA].'),
    say('ITS OWN NAMES', 'The board writes a name where there is room for it. Who has none on the picture is in the list at its side.'),
    say('NO NEED TO WAIT', 'Turn several things one after another. The paper is printed when you have finished.'),
  ], { size: 10.3 })],
}, {
  name: 'MAP',
  large: true,
  sheets: [panel('map', 'The panel of MAP', [
    [8, 'RANGE', RANGE],
    [73, 'MAP UP', 'NORTH IS UP, always: this map does not turn, as a printed one. RADAR and SHIPS do.'],
    [128, 'SHOWN', '[MAP] off leaves the planes alone on the paper. [ON GROUND] as on RADAR.'],
    [158, 'SAY', 'The type or the height, as on RADAR.'],
    [189, 'THE NEAREST', NEAREST],
    [306, 'THE ONES YOU WATCH', WATCHED],
    CLOCK,
  ], [
    say('THE MAP COMES SLOWLY', 'The board fetches it over its own WiFi, piece by piece, and keeps it. The one on the live sheet is loaded by your computer.'),
    say('WHAT IS SAID TWICE', 'RANGE, SHOWN and SAY are one setting each, wherever you turn them.'),
    say('A CARD WITH MORE', 'Press the dial: the nearest plane is picked, and MAP has room for a card with all there is to say about it.'),
  ])],
}, {
  name: 'SHIPS',
  large: true,
  sheets: [panel('ships', 'The panel of SHIPS', [
    [8, 'RANGE', RANGE],
    [73, 'MAP UP', UP],
    [128, 'SHOWN', '[MAP] the coast under the ships.'],
    [158, 'IN SIGHT', 'How many ships the board has now, how many of them go, how many lie still.'],
    [245, 'THE NEAREST', 'The ships, the nearest first: the name, how many knots it makes, how far away.'],
    CLOCK,
  ], [
    say('NO SEA NEAR?', 'Press [DATA], and at SHIPS AT type a port, say Rotterdam. The radar looks there for ships, and at home for planes.'),
    say('A LONG NAME', 'There is room for nine letters here.'),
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
    [429, 'PAGE', 'What is on the paper: [DIAL] the clock of the day, [PRESS] and [TEMP] the graphs. The board\'s dial turns the same three.'],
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
    [321, 'TIME, UTC', 'The board\'s own clock. The hours at the left are those at home.'],
  ], [
    say('ALL THREE LIT', 'Then put a coat on. If one is dark, you see why it is not worth it yet.'),
    say('THE THREE PAGES', 'NOW, SUN and MOON you turn with the dial, on the board or here.'),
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
    [326, 'ANSWER', 'How long the servers of the planes take. The thick needle is ADSB.LOL, the thin one ADSB.FI.'],
    [396, 'TRAFFIC', '[IN] and [OUT]: what came and went since it was switched on. [SEEN]: planes in range now.'],
  ], [
    say('CHANGE THE CHANNEL', 'That is done in your router, not here. Take 1, 6 or 11: the ones between them disturb both neighbours.'),
    say('GIVE IT A MINUTE', 'The board listens to one channel after another. After a minute the tubes stand where they belong.'),
    say('ITS THREE PAGES', 'BUSY, WAVES and LIST you turn with the dial. A press on it picks the loudest network.'),
  ])],
}, {
  name: 'THE DESK',
  large: true,
  sheets: [panel('desk', 'The panel of the desk', [
    [8, 'OPEN', 'A key for every window: the same as the dial turned to its card and pressed. The panel of that window comes with it.'],
    [110, 'THE NEAREST', NEAREST],
    [228, 'THE ONES YOU WATCH', WATCHED],
    [325, 'TIME, UTC', 'The board\'s own clock. UTC is the time of all pilots, the same everywhere.'],
  ], [
    say('BACK TO THE DESK', 'Turn the knob WINDOW to DESK, or press MENU beside the live sheet.'),
    say('LIKE A STATION', 'The letters fall over one after another, as on the old boards of stations and airports. They go on in the page while the paper stands still.'),
    say('READ THE CARDS', 'On each card of the desk stands what its window has to say just now.'),
  ])],
}];

/* --- the whole board's --- */

const board = [{
  name: 'SCREEN',
  large: true,
  sheets: [panel('screen', 'What takes turns on the paper, and what the printer has done', [
    [8, 'WINDOW AND WEATHER IN TURN', 'The weather comes by itself. The big ring: for how many minutes. The small knob: how long your window is there before it. The two little windows say it in words. Ring at OFF: the weather does not come.'],
    [216, 'THE GLASS', '[MOUNTED] is for boards with a screen. The paper does not turn over: its keys would be on the wrong side.'],
    [262, 'THE PRINTER', 'How many seconds the last print of the live sheet took, and how many there were since you opened the page: [ON TOP] only what had moved, [WHOLE] the whole sheet with a flash.'],
  ], [
    say('AN EXAMPLE', 'Big ring at 1, small knob at 5: five minutes of RADAR, one minute of the weather, and so on, round and round.'),
    say('WHICH WINDOWS', 'RADAR, MAP and SHIPS take turns with the weather. SKY, WIFI SCAN and the desk stay as they are. A key starts the count again.'),
    say('NO COLOURS, NO LIGHT', 'There is nothing to set about them. For the evening put a lamp beside it, as beside a book.'),
  ])],
}, seven('UNITS', ['the live screen', 'the live sheet'], ['under their dials', 'beside their dials']), {
  name: 'ALARM',
  large: true,
  sheets: [panel('alarm', 'What it warns of: how far it is, and where it begins', [
    [8, 'STORM', 'The strongest gust of the next 12 hours. The mark stands at 75 km/h: there it begins. Thunder counts too.'],
    [103, 'PRESSURE', 'How much it will rise or fall in 12 hours. The mark: 6 hPa.'],
    [198, 'AIR', 'The worst of the next 12 hours. The mark: 60, there it is called poor.'],
    [293, 'RADIATION', 'It has no source of data. The needle does not measure anything, and it never warns.'],
    [398, 'TEST', 'Hold it: every lamp of the dashboard is lit. A dead one is seen at once. The board itself does nothing.'],
  ], [
    say('THE BREAKERS WARN', 'In: when the needle passes the mark, the word lights at the left, and the paper says it too. Out: neither of them. The window WEATHER tells it all the same.'),
    say('ON THE PAPER', 'A card in the middle of RADAR or MAP, for some seconds, when a new warning comes. On WEATHER the storm stands in the dial, at its hour.'),
    say('THE PLANES YOU WATCH', 'They need no switch. Type them at WATCH, under [DATA]: when one comes, the radar picks it, and a card says A WATCHED PLANE.'),
  ])],
}, {
  name: 'DATA',
  large: true,
  sheets: [panel('data', 'What needs a keyboard, and where all of it comes from', [
    [8, 'TYPE HERE', 'Click a line, type, press [SEND]. [WIFI] and [PASSWORD]: a network to join. [HOME]: a town, a postcode or two numbers. [SHIPS AT]: a port. [WATCH]: planes to follow, up to eight, commas between them. [FORGET] takes the network in the line WIFI off the board.'],
    [162, 'PLANES FROM', '[SOURCE] FREE needs nothing. FR24 is Flightradar24, for a board that has a key of yours: the link Previous page on the site leads to where it is sent. [SERVER]: which of the free ones is asked first, the other stands by.'],
    [242, 'ANSWER', 'How long the two servers take. The thick needle is ADSB.LOL, the thin one ADSB.FI.'],
    [316, 'ASKING', 'A striped shutter falls while the board waits for an answer.'],
    [362, 'TRAFFIC', '[IN] and [OUT]: what came and went since it was switched on. [SEEN]: planes in range now.'],
    [428, 'MAP', '[COUNT ME] adds your country and your board to the map on the site. No home, no address.'],
  ], [
    say('THE ONLY KEYBOARD', 'The board has three keys and no letters. WiFi, home and the planes you wait for are typed here.'),
    say('THE PASSWORD', 'It goes to the board over the cable, and nowhere else.'),
    say('IT TOOK IT', 'The board joins the new network by itself. The needle of WIFI at the left rises when it is there.'),
  ], { over: typed() })],
}, {
  name: 'BOARD',
  large: true,
  sheets: [panel('board', 'The board itself', [
    [8, 'THIS BOARD', 'Its name, its version, and how many hours it ran the last time, before it was started again.'],
    [82, 'MEMORY', 'What is free. INSIDE: in the chip, kilobytes. BESIDE IT: in the large one next to it, megabytes. The map lives there.'],
    [228, 'TIME, UTC', 'The board\'s own clock, from the network.'],
    [306, 'FIRMWARE', '[VERSION] which one is written, when there are two. [FLASH] writes it again: click the cover, then throw the switch under it. WiFi, home and settings stay. [FORGET]: this page forgets the board, the board forgets nothing.'],
  ], [
    say('ANOTHER NAME', 'In the line over the dashboard press [RENAME], type, Enter.'),
    say('NOT YOUR BOARD?', 'The same line says which firmware is on it. [CHANGE IT] writes the one for the board you really have.'),
    say('LEAVE THE CABLE ALONE', 'While it is being flashed the bar at the top counts the percent. Then the board starts by itself. It does not begin? Hold BOOT while you plug the cable in, and once more.'),
  ])],
}];

module.exports = [...windows, ...board,
  seven('A PLANE', ['Click a plane on the live screen: its instruments come out by themselves', 'Pick a plane with the dial: its instruments come out by themselves'], ['Click an empty place of the picture.', 'Press EXIT, on the board or here.']),
  seven('A SHIP', ['WINDOW at SHIPS, and click a ship', 'WINDOW at SHIPS, and pick a ship with the dial'])];
