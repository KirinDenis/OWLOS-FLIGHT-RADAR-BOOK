// The settings on the board itself: two tabs, every row
const { list, names, cards, title } = require('../sheet.js');
const discs = require('./discs.js');

const { disc, U, D, L, R } = discs(0.37);
const small = (all) => all.map(([head, rows]) => names(head, rows));

module.exports = {
  name: 'SETTINGS',
  large: true,
  sheets: [
    title('The tab VIEW at the left, the tab DATA at the right. The page is called SETUP')
    + `<div class="beside two">${disc('set-view-1', L(1, 80, 44) + R(2, 56, 201) + R(3, 85, 201) + D(4, 86, 223) + D(5, 157, 223))}${disc('set-data-2', L(6, 81, 44) + R(7, 107, 100) + R(8, 170, 201) + D(9, 122, 223))}</div>`
    + list([
      ['A ROW', 'What it is. Drag the list up and down with a finger, there are many more rows than you see.'],
      ['\u2212 AND +', 'One step down, one step up.'],
      ['ITS KEY', 'Tap it for the next value. After the last one the first comes again.'],
      ['VIEW', 'What you see, and in what units.'],
      ['BACK', 'Out. There is nothing to save: every change is kept at once.'],
      ['HOME', 'Only to read. It is changed on the site, on the panel DATA.'],
      ['WIFI', 'The same.'],
      ['ON, OFF', 'A tap turns it over.'],
      ['DATA', 'Where the planes come from, and what may warn you.'],
    ], 4, 1, 10.4)
    + cards([
      names('THE WAY IN', [['', 'The gear on the desk. Or in a window: a tap on an empty spot, and the key [SET].']]),
      names('BOARD OR SITE', [['', 'The same settings are on the site, on the dashboard beside the board\'s picture, and easier to find there. Change one here and it changes there, and the other way round.']]),
      names('AUTO', [['', 'Units of the weather follow the country of your home till you choose your own.']]),
    ], 10.4),
    cards(small([
      ['VIEW: how far, and in what', [
        ['RANGE', 'How far the radar sees.'],
        ['DISTANCE', 'Kilometres, nautical miles or miles.'],
        ['ALTITUDE', 'Of the planes: feet or metres.'],
        ['SPEED', 'Of the planes: knots, km/h or mph.'],
        ['TEMPERATURE', '\u00b0C or \u00b0F.'],
        ['PRESSURE', 'hPa or inHg as in the forecast, mmHg as on a barometer in your room.'],
        ['WIND', 'km/h, m/s, mph or knots.'],
        ['RAIN', 'Millimetres or inches.'],
      ]],
      ['VIEW: the picture', [
        ['MAP UP', 'Which side is at the top. NORTH, or any other.'],
        ['LABELS', 'ALL: the nearest have their names beside them. PICKED: only that one.'],
        ['COLOURS', 'ARCTIC, EMERALD, AMBER, CRIMSON, SYNTH. The owl on the desk has them too.'],
        ['LOOK', 'RADAR, MAP, CLASSIC or WEATHER. CLASSIC is the light map.'],
        ['MAP', 'The land under the planes on RADAR, on or off.'],
        ['MAP NAMES', 'The towns on the dark map: SOFT, THIN or BOLD.'],
        ['CARDS', 'The ground under the names: SOLID, easy to read, or CLEAR, and the map is seen through it.'],
        ['FRAMES', 'The corners of the keys: GLOW or PLAIN.'],
      ]],
      ['VIEW: the glass', [
        ['SCREEN', 'FLIPPED turns the picture over by half a turn.'],
        ['BACKLIGHT', 'How bright: 100, 50, 25, 10, 5 or 2 percent. Not on the CrowPanel, whose light is on or off.'],
        ['NIGHT', 'Darker from dusk till dawn, by itself. OFF, or how dark. Not on the CrowPanel either.'],
        ['TOUCH', '[ALIGN]: the five crosses once more. It is the last row.'],
      ]],
      ['VIEW: by turns', [
        ['WEATHER FOR', 'The weather comes by itself for so many minutes. OFF: it does not.'],
        ['LOOK FOR', 'And for so long the radar is back, then the weather again.'],
      ]],
      ['VIEW: which planes', [
        ['LOWEST', 'Planes under this are not shown.'],
        ['HIGHEST', 'Planes over this are not shown. The one you picked stays in any case.'],
        ['LOST PLANES', 'One with no word for 12 seconds goes dim and says CST, for coasting: it is a guess where it is.'],
        ['CONFLICT', 'Two that will come very close within two minutes blink red with a line between them. A toy, and nothing to act on.'],
      ]],
    ]), 10.2),
    cards(small([
      ['VIEW: what stands beside a plane', [
        ['TYPE', 'The type, B738, in place of the height.'],
        ['DATA BLOCK', 'Whether it climbs or comes down, and the speed in tens: 37 is 370.'],
        ['AUTOPILOT', 'The height the pilot has set, if the plane says it: FL280>350.'],
        ['VECTORS', 'A line ahead of every plane. The longer, the faster.'],
        ['CLOCK', 'The time in UTC, as pilots have it.'],
      ]],
      ['VIEW: the beam', [
        ['SWEEP', 'FULL, DIM or OFF.'],
        ['BEAM SPEED', 'Once round in 6, 12 or 20 seconds: FAST, MEDIUM, SLOW.'],
        ['BEAM STEPS', 'A plane moves only when the beam goes over it, as on a real old one.'],
      ]],
      ['DATA: the planes', [
        ['ON GROUND', 'Planes parked or taxiing: SHOW or HIDE.'],
        ['WATCH', 'Planes to wait for, up to eight. They are typed on the site.'],
        ['DATA', 'FREE needs nothing. FR24 is Flightradar24, with a key of your own. The link Previous page on the site leads to where it is sent.'],
        ['FREE SERVER', 'Which one is asked first. The other stands by.'],
      ]],
      ['DATA: the board', [
        ['HOME, WIFI', 'Which ones it has. They are typed on the site.'],
        ['COUNT ME', 'Your country and board counted on the site\'s map. No home, no address.'],
        ['ABOUT', 'The version, and the way to the site.'],
      ]],
      ['DATA: warnings of the weather', [
        ['STORM ALERT', 'Gusts from 75 km/h, or thunder.'],
        ['HPA ALERT', '6 hPa up or down in 12 hours.'],
        ['AIR ALERT', 'The air poor or worse.'],
        ['GAMMA ALERT', 'Radiation. This version has no source for it.'],
      ]],
      ['DATA: what lights the rim', [['', 'SOS, IN RANGE, TAKE-OFF, LANDING, ANY NEAR, HOW NEAR, NO DATA, WEATHER, ON SCREEN and HOW LONG: the next chapter.']]],
      ['WHAT TO TRY FIRST', [
        ['A QUIET PICTURE', 'LABELS at PICKED, ON GROUND at HIDE.'],
        ['LIKE AN OLD ONE', 'COLOURS at EMERALD, BEAM STEPS on, MAP off.'],
        ['LIKE A CLOCK', 'Leave the desk open: the time is at the top, how warm it is at the right.'],
      ]],
    ]), 11.6),
  ],
  more: '.two { justify-content: space-evenly; }\n',
};
