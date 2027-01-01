// Where the settings are, and all of them: the board has no page for them, the site has
const { list, names, cards, title, mark } = require('../sheet.js');
const { dashboard } = require('./the-cover.js');

const small = (all) => all.map(([head, rows]) => names(head, rows));
const S = 0.366;
const whole = dashboard(S, 'radar', mark(1, -10, 62, 'end', -8, 58, 6, 58) + mark(2, 230, -7, 'middle', 230, -5, 230, 8) + mark(3, 471, 84, 'start', 469, 80, 441, 80, 424, 64) + mark(4, -10, 192, 'end', -8, 188.3, 56, 188.3, 56, 184.6) + mark(5, 471, 250, 'start', 469, 246, 456, 246), [-20, -16, 482, 302]);

module.exports = {
  name: 'SETTINGS',
  large: true,
  sheets: [
    title('The board has no page of settings. They are on the site, on the dashboard under the picture of your board')
    + `<div class="beside set">${whole}${list([
      ['ALERTS', 'Storm, pressure, air, no data: they light here.'],
      ['YOUR BOARD', 'Its paper as it is just now.'],
      ['WINDOW', 'Turn it, and the paper goes there. The panel below goes along.'],
      ['WHAT IS FOR ALL', 'The keys [SCREEN], [UNITS], [ALARM], [DATA] and [BOARD].'],
      ['THE PANEL', 'What can be set in the window that is on the paper.'],
    ], 1, 1, 11)}</div>`
    + cards([
      names('THE WAY IN', [['', 'The cable from the board to a computer, fly.owlos.sk in Chrome or Edge, [CONNECT A DEVICE], and under the picture [SETTINGS].']]),
      names('IT KEEPS THEM', [['', 'Every change is on the board at once and stays there, without power too. Pull the cable out and put the radar where it belongs.']]),
      names('BY HAND', [['', 'Three things you set on the board itself with the dial: the range, the page of a window, and whether you wait for a plane.']]),
    ], 10.6),
    cards(small([
      ['THE PANELS RADAR, MAP, SHIPS', [
        ['RANGE', 'How far the radar sees: 5, 10, 25, 50, 100, 200. One for all three.'],
        ['MAP UP', 'Which side is at the top, on RADAR and SHIPS. MAP keeps north up.'],
        ['MAP', 'The land under the planes and the ships, on or off.'],
        ['ON GROUND', 'Planes parked or taxiing: shown or not.'],
        ['SAY', 'Beside the name the height or the type, B738.'],
        ['LOWEST, HIGHEST', 'Planes under and over this are not shown. The one you picked stays in any case.'],
      ]],
      ['THE PANEL UNITS', [
        ['DISTANCE', 'Kilometres, nautical miles or miles.'],
        ['ALTITUDE', 'Of the planes: feet or metres.'],
        ['SPEED', 'Of the planes: knots, km/h or mph.'],
        ['TEMPERATURE', '\u00b0C or \u00b0F.'],
        ['PRESSURE', 'hPa or inHg as in the forecast, mmHg as on a barometer in your room.'],
        ['WIND', 'km/h, m/s, mph or knots.'],
        ['RAIN', 'Millimetres or inches.'],
        ['AUTO', 'Those of the weather follow the country of your home till you choose your own.'],
      ]],
      ['THE PANEL SCREEN', [
        ['IN TURN', 'The weather comes by itself for so many minutes, and for so long the radar is back.'],
        ['THE PRINTER', 'Only to look at: how long the last print took, and how many there were.'],
      ]],
      ['THE PANEL ALARM', [
        ['STORM', 'Gusts from 75 km/h, or thunder.'],
        ['PRESSURE', '6 hPa up or down in 12 hours.'],
        ['AIR', 'The air poor or worse.'],
        ['RADIATION', 'This version has no source for it.'],
      ]],
      ['THE PANEL DATA', [
        ['WIFI, PASSWORD', 'A network to join. The radar keeps up to five.'],
        ['HOME', 'A town, a postcode, or two numbers.'],
        ['SHIPS AT', 'Ships of another place, for a home far from the sea.'],
        ['WATCH', 'Planes to wait for, up to eight.'],
        ['SOURCE', 'FREE needs nothing. FR24 is Flightradar24, with a key of your own. The link Previous page on the site leads to where it is sent.'],
        ['SERVER', 'Which free one is asked first. The other stands by.'],
        ['COUNT ME', 'Your country and board counted on the site\'s map. No home, no address.'],
      ]],
      ['THE PANEL BOARD', [
        ['VERSION, FLASH', 'Which firmware is written, and to write it.'],
        ['FORGET', 'This page forgets the board. The board forgets nothing.'],
      ]],
      ['WHAT IS NOT HERE', [
        ['LIGHT, COLOURS', 'Paper has neither.'],
        ['SOUND', 'The clicks are the site\'s, the board makes no sound.'],
        ['MOUNTED', 'It is on the panel [SCREEN], but the paper does not turn over: its keys would be on the wrong side.'],
      ]],
      ['WHAT TO TRY FIRST', [
        ['A QUIET PICTURE', 'ON GROUND off, LOWEST at 100: planes over 10,000 feet only.'],
        ['TO YOUR WINDOW', 'Turn MAP UP till the side you look to is at the top.'],
        ['A SHEET FOR THE WALL', 'WEATHER, and nothing in turn: one page with all of the day on it.'],
      ]],
    ]), 11),
  ],
  more: '.set { gap: 5mm; } .set ol { margin-top: 3mm; }\n',
};
