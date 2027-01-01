// The chapters to read of the round boards: the CYD's way of telling the 7" book's text, and what is different on a round glass
const reading = require('../reading.js');
const CYD = require('../cyd/the-reading.js').HERE;

// without: sections left out. says: [what stands there, what it is here], in the CYD's text
const HERE = {
  planes: [CYD.planes, {
    without: [],
    says: [
      ['type their flight into WATCH.', 'type their flight on the site, on the panel DATA, in the line WATCH.'],
      ['Press [LIST] some evening and read down the column HEIGHT.', 'Open the LIST some evening and read down the heights.'],
    ],
  }],
  weather: [CYD.weather, {
    without: ['The next days'],
    says: [
      ['It asks every 30 minutes. OPEN-METEO 13:26 under the name of your town says when the answer came. If none', 'It asks every 30 minutes. If no answer'],
      ['The graph shows it best: tap the dial once for the pressure, once more for the warmth. At the left', 'The second page shows it best: a tap on the dial. At the left'],
      ['and RAIN with an hour. Then', 'and on the third page RAIN with an hour. Then'],
      ['The panel says it in words: CLEAR, PARTLY CLOUDY or CLOUDY, and what falls out of it.', 'The small pictures over the graphs show which it will be: the sun, the sun behind a cloud, a cloud, and what falls out of it.'],
      ['RAIN 18:00 is the first hour in which at least 0.2 mm falls. If it is raining now, it says NOW. Under the graph of the warmth you read until when, and how much in all.', 'RAIN 18:00 under the graph of the warmth is the first hour in which at least 0.2 mm falls, and behind it stands how much in all.'],
      ['1. **RAIN** or SNOW at the left of the dial, and its hour. Is it later than you will be back?', '1. **The strokes** ahead of the hand. Is there one before you will be back?'],
      ['2. **Gusts**, the second figure of the wind. From', '2. **Gusts** turn the arrows on the loop amber, and on a dry day the third page names the strongest. From'],
      ['3. **FEELS** and not the plain degrees says which coat.\n\n4. **The graph**', '3. **The graph**'],
      ['5. **SUNSET**: half an hour after it the light is gone.', '4. **SKY**, the card SUN: half an hour after SET the light is gone.'],
      ['stands in a small box under the name of the town, on RADAR and on the map too, and the light of the board blinks yellow.', 'stands in a small box under home, on RADAR and on the map too, and the rim of the glass blinks yellow.'],
    ],
  }],
  sky: [CYD.sky, {
    without: [],
    says: [
      ['Until it is 6 degrees down one can read outside. That is DUSK on the page of [SUN]. Until', 'Until it is 6 degrees down one can read outside. Until'],
      ['After 18 degrees nothing is left of it, and that is DARK.', 'After 18 degrees nothing is left of it, and it is as dark as it gets.'],
      ['it does not get to 18 at all: then there is no hour behind DARK, and it is true, look to the north at midnight.', 'it does not get to 18 at all: look to the north at midnight.'],
      [' The degrees behind NOON are how high it comes today.', ''],
      ['DAY says how much longer or shorter this day is than the one before.', 'The small figure behind the length of the day, on the card SUN, says how much longer or shorter it is than the one before.'],
      ['The figure at LIT is how much of the disc is bright.', 'The figure before LIT is how much of the disc is bright.'],
      ['behind SET their card says NEVER.', 'their card says NEVER SETS.'],
      ['1. Open SKY and press [SUN]: DARK says from when. Then [NOW]: the list says which planets are up.', '1. Open SKY, tap an empty spot, then [SUN]: SET says when the sun goes. An hour and a half later the stars are out. Then [NOW]: behind UP stand the planets that are there.'],
      ['2. Tap a planet, or go from one to the next with [NEXT].', '2. A tap on nothing, and the card is gone. Tap a planet. A tap on its card brings the next one that is up.'],
      ['3. ALTITUDE and DIR: turn that way,', '3. +13° and 085° E: turn that way,'],
      ['For the same reason there is NIGHT among the settings.', 'For the same reason the boards whose light can be dimmed have NIGHT among their settings.'],
    ],
  }],
  servers: [CYD.servers, {
    without: [],
    says: [
      ['It is the same with the ships, the weather and the map.', 'It is the same with the weather and the map.'],
      ['| Ships | Open Waters, from receivers on the shores | every 30 seconds, while ships are shown |\n', ''],
      ['On the desk each window has its source written under its name. All', 'All'],
      ['3. Change the router\'s channel to the one WIFI SCAN calls the quietest, and its width to 20 MHz.', '3. Change the router\'s channel to the quietest of 1, 6 and 11, and its width to 20 MHz. An app for the phone that shows WiFi channels says which one it is. So does WIFI SCAN on a larger board with this radar.'],
      ['SKY, all of it. WIFI SCAN. The clock', 'SKY, all of it. The clock'],
      ['The planes, the ships and the weather stay away', 'The planes and the weather stay away'],
    ],
  }],
  units: [CYD.units, {
    without: ['What never changes'],
    says: [
      ['**For everything:** the gear on the desk, the tab UNITS.', '**For everything:** the gear on the desk, the tab VIEW, from the second row on.'],
      ['**On the site:** the plate UNITS of the dashboard.', '**On the site:** the dashboard, MEASURED IN for the planes and the panel [UNITS] for all of them.'],
      ['The scale is at the side of every chart in the world,', 'The scale is at the side of every sea chart in the world,'],
    ],
  }],
  words: [CYD.words, {
    without: [],
    says: [
      ['**AIS**: the same for ships.\n\n', ''],
      [' On the radar it is DIR.', ''],
      ['**Heading**: the way its nose or bow points.', '**Heading**: the way its nose points.'],
      ['**Draught**: how deep a ship lies in the water.\n\n', ''],
      ['**MMSI**: the number of a ship\'s radio, nine figures.\n\n', ''],
      ['**Port, starboard**: left and right on board.\n\n', ''],
    ],
  }],
  dashboard: [CYD.dashboard, {
    without: ['Two sliders for the light'],
    says: [
      ['The board has a light of its own, on the 2.8″ at the back, on the other two beside the screen. What may light that one, how bright and for how long, is set on the plate ALARM.', 'The board has no lamp, so the rim of its glass lights up in the same colour. What may light it, and for how long, is set on the plate ALARM.'],
      ['The live screen beside it', 'The live glass beside it'],
      ['A place you type at HOME or SHIPS AT has to be looked up', 'A place you type at HOME has to be looked up'],
      ['These boards have no second one beside it: the planes, the weather and the picture all live in there. It goes', 'The planes, the weather and the picture all live in there. It goes'],
      ['It has nothing to do with NIGHT, which is about the board.', 'The board stays as it is.'],
      ['Each one has its own dashboard under its own live screen.', 'Each one has its own dashboard round its own live glass.'],
      ['how to read a ship\'s lights and why the WiFi is weak behind that wall', 'how to find a planet in the sky and why the WiFi is weak behind that wall'],
    ],
  }],
};

const chapter = reading(__dirname, HERE);

module.exports = {
  planes: chapter('ABOUT PLANES', 'planes'),
  weather: chapter('ABOUT THE WEATHER', 'weather'),
  sky: chapter('ABOUT THE SKY', 'sky'),
  servers: chapter('HOW IT ALL GETS HERE', 'servers'),
  units: chapter('KNOTS, FEET, MILLIMETRES', 'units'),
  words: chapter('WORDS', 'words'),
  dashboard: chapter('ABOUT THE DASHBOARD', 'dashboard'),
};
