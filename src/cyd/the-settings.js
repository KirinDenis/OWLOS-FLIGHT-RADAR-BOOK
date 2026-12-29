// The gear on the desk: five tabs of settings, every row
const { figure, mark, list, names, cards, title } = require('../sheet.js');
const screen = require('./screen.js');

const A = 0.343;
const B = A * 240 / 320;
const u1 = (n, x, y) => mark(n, x, -10, 'middle', x, -8, x, y);
const d1 = (n, x, y) => mark(n, x, 257, 'middle', x, 246, x, y);
const l1 = (n, y, x) => mark(n, -8, y + 4, 'end', -6, y, x, y);
const r1 = (n, y, x) => mark(n, 328, y + 4, 'start', 326, y, x, y);
const l2 = (n, y, x) => mark(n, -10, y + 5, 'end', -8, y, x, y);
const r2 = (n, y, x) => mark(n, 490, y + 5, 'start', 488, y, x, y);
const d2 = (n, x, y) => mark(n, x, 342, 'middle', x, 328, x, y);
const left = figure([-16, -17, 336, 258], A, screen(1, 'set-view', 1 / A) + l1(1, 32, 8) + r1(2, 40, 313) + r1(3, 112, 316) + d1(4, 72, 236) + d1(5, 285, 236));
const right = figure([-20, -22.7, 500, 344], B, screen(2, 'set-data', 1 / B) + l2(6, 199, 11) + r2(7, 201, 474) + d2(8, 118, 314));
const small = (all) => all.map(([head, rows]) => names(head, rows));

module.exports = {
  name: 'SETTINGS',
  large: true,
  sheets: [
    title('Behind the gear on the desk: the tab VIEW on the 2.8\u2033, the tab DATA on the 3.5\u2033') + `<div class="beside pair">${left}${right}</div>` + list([
      ['A ROW', 'What it is, and in small letters what it does. Drag the list up and down with a finger, there are more rows than you see.'],
      ['\u2212 AND +', 'One step down, one step up.'],
      ['ITS KEY', 'Tap it for the next value. After the last one the first comes again.'],
      ['FIVE TABS', 'Tap one.'],
      ['BACK', 'Out. There is nothing to save: every change is kept at once.'],
      ['HOW IT STANDS', 'Some rows say it in small letters: your home here, your network under WIFI.'],
      ['CHANGE', 'Opens the keyboard.'],
      ['THE SAME TABS', 'On all of these boards.'],
    ], 4, 1, 10.4)
    + cards([
      names('BOARD OR SITE', [['', 'The same settings are on the site, on the dashboard beside the board\'s picture. Change one here and it changes there, and the other way round.']]),
      names('THE GEAR ON RADAR', [['', 'opens the same pages, at the tab RADAR.']]),
      names('AUTO', [['', 'Units of the weather follow the country of your home till you choose your own.']]),
    ], 10.4),
    cards(small([
      ['VIEW: what you see', [
        ['RANGE', 'How far the radar sees.'],
        ['MAP UP', 'Which side of RADAR is at the top. NORTH, or any other.'],
        ['LABELS', 'ALL planes have their names beside them, or only the one PICKED.'],
        ['COLOURS', 'ARCTIC, EMERALD, AMBER, CRIMSON, SYNTH. The owl on the desk has them too.'],
        ['LOOK', 'RADAR, MAP, CLASSIC or WEATHER, as the plates on the desk. CLASSIC is the light map.'],
        ['CARDS', 'The ground under the names: SOLID, easy to read, or CLEAR, and the map is seen through it.'],
        ['FRAMES', 'The corners of the keys: GLOW or PLAIN.'],
      ]],
      ['VIEW: the map', [
        ['MAP', 'The land under the planes on RADAR, on or off.'],
        ['MAP NAMES', 'The towns on the dark map: SOFT, THIN or BOLD.'],
      ]],
      ['VIEW: the glass', [
        ['SCREEN', 'FLIPPED if the board hangs upside down.'],
        ['BACKLIGHT', 'How bright: 100, 50, 25, 10, 5 or 2 percent.'],
        ['NIGHT', 'Darker from dusk till dawn, by itself. OFF, or how dark.'],
        ['TOUCH', '[ALIGN]: the five crosses once more.'],
      ]],
      ['VIEW: by turns', [
        ['WEATHER FOR', 'The weather comes by itself for so many minutes. OFF: it does not.'],
        ['LOOK FOR', 'And for so long the radar is back, then the weather again.'],
      ]],
      ['DATA: which planes', [
        ['ON GROUND', 'Planes parked or taxiing: SHOW or HIDE.'],
        ['WATCH', 'Planes to wait for, up to eight.'],
      ]],
      ['DATA: where from', [
        ['DATA', 'FREE needs nothing. FR24 is Flightradar24, with a key of your own. The link Previous page on the site leads to where it is sent.'],
        ['FREE SERVER', 'Which one is asked first. The other stands by.'],
        ['HOME', 'Another place to look from.'],
        ['SHIPS AT', 'Ships of another place, for a home far from the sea.'],
        ['WIFI', 'Another network. The radar remembers five and joins the one it finds.'],
        ['COUNT ME', 'Your country and board counted on the site\'s map. No home, no address.'],
        ['ABOUT', 'The version, and the way to the site.'],
      ]],
      ['DATA: warnings', [
        ['STORM ALERT', 'Gusts from 75 km/h, or thunder.'],
        ['PRESSURE ALERT', '6 hPa up or down in 12 hours.'],
        ['AIR ALERT', 'The air poor or worse.'],
        ['RADIATION ALERT', 'This version has no source for it.'],
      ]],
    ]), 10.6),
    cards(small([
      ['UNITS', [
        ['DISTANCE', 'Kilometres, nautical miles or miles.'],
        ['ALTITUDE', 'Of the planes: feet or metres.'],
        ['SPEED', 'Of the planes: knots, km/h or mph.'],
        ['TEMPERATURE', '\u00b0C or \u00b0F.'],
        ['PRESSURE', 'hPa or inHg as in the forecast, mmHg as on a barometer in your room.'],
        ['WIND', 'km/h, m/s, mph or knots.'],
        ['RAIN', 'Millimetres or inches.'],
        ['AUTO', 'stands before the value when it goes by the country of your home. Where all this comes from is told in KNOTS, FEET, MILLIMETRES.'],
      ]],
      ['RADAR: which planes', [
        ['LOWEST', 'Planes under this are not shown.'],
        ['HIGHEST', 'Planes over this are not shown. The one you picked stays in any case.'],
        ['LOST PLANES', 'One with no word for 12 seconds goes dim and says CST, for coasting: it is a guess where it is.'],
        ['CONFLICT', 'Two that will come very close within two minutes blink red with a line between them. A toy, and nothing to act on.'],
      ]],
      ['RADAR: what stands beside them', [
        ['TYPE', 'The type, B738, in place of the height.'],
        ['DATA BLOCK', 'Whether it climbs or comes down, and the speed in tens: 37 is 370.'],
        ['AUTOPILOT', 'The height the pilot has set, if the plane says it: FL280>350.'],
        ['VECTORS', 'A line ahead of every plane. The longer, the faster.'],
        ['CLOCK', 'The time in UTC, as pilots have it.'],
      ]],
      ['RADAR: the beam', [
        ['SWEEP', 'FULL, DIM or OFF.'],
        ['BEAM SPEED', 'Once round in 6, 12 or 20 seconds: FAST, MEDIUM, SLOW.'],
        ['BEAM STEPS', 'A plane moves only when the beam goes over it, as on a real old one.'],
      ]],
      ['LED', [['', 'The light on the board, and what may light it: the next chapter.']]],
      ['A KEY FOR FLIGHTRADAR24', [['', 'The free servers know what the plane itself says, and it does not say where it comes from and where it is going. With a key of your own for Flightradar24 the card tells both, by the three letters of the airports: LHR is London Heathrow, VIE Vienna, JFK New York. Such a key costs money there. The radar does well without it.']]],
      ['WHAT TO TRY FIRST', [
        ['A QUIET PICTURE', 'LABELS at PICKED, ON GROUND at HIDE.'],
        ['LIKE AN OLD ONE', 'COLOURS at EMERALD, BEAM STEPS on, MAP off.'],
        ['LIKE A CONTROLLER', 'DATA BLOCK, VECTORS and CLOCK on.'],
        ['AT NIGHT', 'NIGHT at 10%, and it is bright again in the morning.'],
      ]],
    ]), 11),
  ],
};
