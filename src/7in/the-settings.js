// The gear on the desk: six tabs of settings, every row
const { figure, mark, list, names, cards, title } = require('../sheet.js');
const W = require('./windows.js');

const K = 0.205;
const L = (n, y, x) => mark(n, -28, y + 7, 'end', -24, y, x, y);
const Q = (n, y, x) => mark(n, 828, y + 7, 'start', 824, y, x, y);
const page = figure([-50, -44, 850, 500], K, W.setup(1 / K) + W.edge() + L(1, 77, 5) + mark(2, 330, -24, 'middle', 330, -20, 330, 41) + mark(3, 508, -24, 'middle', 508, -20, 508, 46)
  + Q(4, 128, 795) + Q(5, 397, 740) + mark(6, 771, -24, 'middle', 771, -20, 771, 2));

module.exports = {
  name: 'SETTINGS',
  large: true,
  sheets: [
    title('Behind the gear on the desk') + `<div class="beside">${page}${list([
      ['SIX TABS', 'Tap one. In small letters under its name is how it stands now.'],
      ['A ROW', 'Tap it and the right side shows what it does.'],
      ['ITS KEY', 'Tap the key itself for the next value. Rows with − and + step down and up.'],
      ['THE PICTURE', 'What the row changes, as it will look.'],
      ['ALL ITS VALUES', 'Tap the one you want.'],
      ['THE HOUSE', 'Back to the desk. There is nothing to save: every change is kept at once.'],
    ], 1, 1, 10)}</div>`
    + cards([
      names('BOARD OR SITE', [['', 'The same settings are on the site, on the dashboard beside the board\'s picture. Change one here and it changes there, and the other way round.']]),
      names('LONG LISTS', [['', 'ALARM has more rows than fit. Drag the list up with a finger.']]),
      names('BY COUNTRY, AUTO', [['', 'Units of the weather follow the country of your home till you choose your own.']]),
    ], 10.4),
    cards([
      names('SCREEN', [
        ['BACKLIGHT', 'How bright, from 100 to 2 percent.'],
        ['NIGHT', 'Darker from dusk till dawn, by itself. Never brighter than BACKLIGHT.'],
        ['DIMMING', '[PICTURE] darkens the colours, any board can do it. [GPIO 6] is for those who put in the wire for the light itself.'],
        ['DESK MAP', '[AUTO] by the sun, or always DAY, DUSK or NIGHT.'],
        ['SCREEN', '[FLIPPED] if the radar hangs upside down.'],
        ['COLOURS', 'SCI-FI, EMERALD, AMBER.'],
        ['TOUCH', '[ALIGN]: if the finger hits beside the keys, press the crosses it shows.'],
      ]),
      names('RADAR', [
        ['RANGE', 'How far the radar sees.'],
        ['MAP UP', 'Which side is at the top. North, or any other.'],
        ['MAP', 'The land under the planes, on or off.'],
        ['WEATHER FOR', 'The weather comes by itself for so many minutes. OFF: it does not.'],
        ['LOOK FOR', 'And for so long the radar is back, then the weather again.'],
      ]),
      names('PLANES', [
        ['ON GROUND', 'Planes parked or taxiing.'],
        ['LOWEST', 'Planes under this are not shown.'],
        ['HIGHEST', 'Planes over this are not shown.'],
        ['WATCH', 'Planes to wait for, up to eight.'],
      ]),
      names('UNITS', [
        ['DISTANCE', 'Kilometres, nautical miles, miles.'],
        ['ALTITUDE, SPEED', 'Of the planes: feet or metres, knots, km/h or mph.'],
        ['TEMPERATURE, PRESSURE, WIND, RAIN', 'Of the weather. AUTO goes by the country of your home.'],
      ]),
      names('ALARM: a lamp beside the time', [
        ['SOS', 'A plane sends 7500, 7600 or 7700. Red.'],
        ['IN RANGE', 'A watched plane comes. Green.'],
        ['TAKE-OFF', 'A watched plane takes off. Blue.'],
        ['LANDING', 'A watched plane lands. Cyan.'],
        ['ANY NEAR', 'Any plane in the air close to home. White. HOW NEAR says how close.'],
        ['NO DATA', 'No WiFi or no answer. Amber.'],
        ['WEATHER', 'A weather warning. Yellow. The rows under it say which: storm (gusts from 75 km/h, thunder), pressure (6 hPa in 12 hours), air (poor or worse). Radiation has no source of data: it never lights.'],
        ['HOW LONG', 'The lamp stays till you touch the screen, 10 seconds, or while it lasts.'],
      ]),
      names('DATA', [
        ['WIFI', 'Another network. The radar remembers five and joins the one it finds.'],
        ['HOME', 'Another place to look from.'],
        ['SHIPS AT', 'Ships of another place, for a home far from the sea.'],
        ['DATA', '[FREE] needs nothing. [FR24] is Flightradar24, with a key of your own. The link Previous page on the site leads to where it is sent.'],
        ['FREE SERVER', 'Which one is asked first. The others stand by.'],
        ['COUNT ME', 'Your country and board counted on the site\'s map. No home, no address.'],
        ['ABOUT', 'The version, and the way to the site.'],
      ]),
    ], 10.2),
  ],
};
