// The chapters to read of the e-paper: the CYD's way of telling the 7" book's text, and what is different on paper
const reading = require('../reading.js');
const CYD = require('../cyd/the-reading.js').HERE;

// without: sections left out. says: [what stands there, what it is here], in the CYD's text
const HERE = {
  planes: [CYD.planes, {
    without: [],
    says: [
      ['type their flight into WATCH.', 'type their flight on the site, on the panel DATA, in the line WATCH.'],
      ['type its registration.', 'type its registration. Or pick it when it is there, and hold the dial for a second: then it is on the list.'],
      ['LOWEST and HIGHEST, or a range too small.', 'LOWEST and HIGHEST on the site, or a range too small.'],
      ['The answer is up to five seconds old.', 'The answer is some seconds old, and the paper is printed every five.'],
      ['Press [LIST] some evening and read down the column HEIGHT.', 'Choose the range of 200 km some evening and read down the heights in the list.'],
      ['Above 10,000 and above 25,000 feet the planes change their colour.', 'The higher a plane, the further its shadow falls: at 10,000 and at 25,000 feet you see the step in the little squares of the list too.'],
      ['The speed on the card is over the ground.', 'The speed on the card of MAP is over the ground.'],
      ['## The line and the beam\n\nThe line in front of the plane you picked shows where it will be in a minute if it goes on like this. A long line is a fast one. VECTORS in the settings gives one to every plane.', '## The line, and no beam\n\nThe line in front of a plane shows the way it will go if it goes on like this. A long line is a fast one.'],
      [/The \*\*beam\*\* is a memory\.[^]*?goes over it\./, 'And where is the **beam**, the line that goes round on every radar in the films? In the old ones an aerial turned on the roof, and with it a line on a round glass tube. What it met lit up and faded slowly, until the line came round again: the beam was the memory of the glass. Paper keeps by itself what is printed on it. It needs no beam.'],
      ['Tap the plane and look:', 'Pick the plane and look:'],
    ],
  }],
  ships: [CYD.ships, {
    without: [],
    says: [
      ['Then the card says MOORED.', 'Then the list says MOORED.'],
      ['## Where is she bound\n\nThe destination is typed in by the crew, by hand, with twenty letters of room. So there are all kinds of things in it.', '## Where is she bound\n\nA ship says that too, but the paper has no room for it: other pages on the internet, and the larger boards with this radar, show it. The destination is typed in by the crew, by hand, with twenty letters of room. So there are all kinds of things in it.'],
      ['choose one: the gear, DATA, SHIPS AT.', 'choose one: on the site, on the panel DATA, in the line SHIPS AT.'],
    ],
  }],
  weather: [CYD.weather, {
    without: [],
    says: [
      ['OPEN-METEO 13:26 under the name of your town says', 'OPEN-METEO 13:26 at the foot says'],
      ['**The ring** is the sky of each hour, light by day, dark at night with stars. The more cloud, the larger the puffs. Under 15 percent none is drawn. Grey ones bring rain.', '**The ring** is the sky of each hour, white by day, grey at night. The more cloud, the larger the puffs. A small sun stands where the sun is highest.'],
      ['**The strokes** inside the ring are rain or snow, a stroke for an hour. The longer, the more.', '**The strokes** inside the ring are rain, rows of dots are snow or drizzle. The longer, the more, and the figure is how much falls in the wettest hour. A flash is thunder.'],
      ['The small figures say the degrees every three hours.', 'The small figures say the degrees every six hours, and where it is warmest and coldest. The dashed loop is yesterday.'],
      ['a long one is a strong one, and gusts turn it amber. The fine streaks that drift over the dial go with the wind of this minute.', 'a long one is a strong one, a thick one has gusts from 50 km/h.'],
      ['At the tip of the hand is the sun, or at night the moon as it looks today.', 'The dial is printed whole each time the hour turns.'],
      ['tap the dial once for the pressure, once more for the warmth.', 'turn the dial one click down for the pressure, one more for the warmth.'],
      ['and RAIN with an hour. Then', 'and on the third page RAIN with its hours. Then'],
      ['The panel says it in words: CLEAR,', 'Beside the dial it stands in words: CLEAR,'],
      ['RAIN 18:00 is the first hour in which at least 0.2 mm falls. If it is raining now, it says NOW. Under the graph of the warmth you read until when, and how much in all.', 'RAIN 18:00-21:00 on the third page is from the first hour in which at least 0.2 mm falls till after the last one. In between it may stop: the bars at the foot of the graph show it hour by hour.'],
      ['How strongly the sun burns.', 'Where there is no figure for the air, UV stands in its place: how strongly the sun burns.'],
      ['On the 3.5″ they stand in the panel, four of them: the sky,', 'Four of them stand under the pressure: the sky,'],
      ['1. **RAIN** or SNOW at the left of the dial, and its hour. Is it later than you will be back?', '1. **The strokes** ahead of the hand. Is there one before you will be back?'],
      ['2. **Gusts**, the second figure of the wind.', '2. **Gusts**, the second figure of the wind, or GUSTS on the third page.'],
      ['The worst one stands in a small box under the name of the town, on RADAR and on the map too, and the light of the board blinks yellow. Tap the box, and WEATHER opens. The gear, DATA: each of them ON or OFF.', 'When a new one comes up, a card in the middle of RADAR or MAP says so for some seconds. On WEATHER you find it any time: the gust of a storm stands white on black in the dial, at its hour, and a ring on the graph of the pressure marks the worst of it. Each of them can be switched off on the site, on the panel ALARM.'],
      ['| | Amber | Red |', '| | A warning | A strong one |'],
    ],
  }],
  sky: [CYD.sky, {
    without: [],
    says: [
      ['It is easier to drag the sky round. Put the side you are facing at the bottom:', 'It is easier to turn the board in your hands. Put the side you are facing at the bottom, the S if you look to the south:'],
      ['That is DUSK on the page of [SUN].', 'That is DUSK on the page SUN.'],
      ['1. Open SKY and press [SUN]: DARK says from when. Then [NOW]: the list says which planets are up.', '1. Open SKY and turn the dial to SUN: DARK says from when. Then back to NOW: the list says which planets are up.'],
      ['2. Tap a planet, or go from one to the next with [NEXT].', '2. Press the dial. What stands highest is picked. Turn it, and you go from one to the next.'],
      ['4. Go out without the radar. Its screen is bright, and your eyes need the dark. For the same reason there is NIGHT among the settings.', '4. Take the radar along, on a power bank. Paper gives no light, so your eyes stay used to the dark. A small red lamp is enough to read it.'],
    ],
  }],
  wifi: [CYD.wifi, {
    without: ['Finding the best place'],
    says: [
      ['Turn the radar round,', 'Pick a network, turn the radar round,'],
      ['## The four pictures', '## The three pages'],
      ['The full columns are what the radar has heard itself, the pale ones what the routers say about their own channel.', 'The black columns are what the radar has heard itself, the clear ones what the routers say about their own channel.'],
      ['**FIND** is for walking.\n\n', ''],
      ['The panel says it at the top: BEST CH on the small screens, QUIETEST on the 3.5″. It weighs', 'BEST CH says it, at the top of all three pages. It weighs'],
      ['as far as the routers say so.', 'as far as the routers say so. 6 OF 6 SAY means that six of six do.'],
      ['choose WPA2 or WPA3.', 'choose WPA2 or WPA3.\n\n## Finding the best place\n\nPick your own network with the dial, take the radar and a power bank, and walk. After each few steps stand still for ten seconds: the level needs some time, and so does the print. Is the figure nearer to zero than before? Go on. In this way you find the good corner for the radar, the dead corner of the flat, and the place where the router itself ought to stand: high up, in the middle, not behind the television.'],
    ],
  }],
  servers: [CYD.servers, {
    without: [],
    says: [
      ['## Why planes move although the answer is five seconds old\n\nBetween two answers the radar flies each plane on by itself, with the speed, the direction and the turn it had. When the next answer comes, the plane glides to where it really is. Mostly you do not see it. If a plane turns just then, it may slide sideways for a moment.', '## Where a plane is when it is printed\n\nThe answer is some seconds old before the paper shows it. So the radar flies each plane on by itself, with the speed, the direction and the turn it had, and prints it where it is now, not where it was. If a plane turned just then, the next print puts it right.'],
      ['Change the router\'s channel to the one WIFI SCAN calls the quietest,', 'Change the router\'s channel to the one WIFI SCAN calls BEST CH,'],
    ],
  }],
  units: [CYD.units, {
    without: [],
    says: [
      ['**For everything:** the gear on the desk, the tab UNITS. DISTANCE, ALTITUDE and SPEED are the planes\' own.', 'On the site: the dashboard, the panel [UNITS]. The board itself has no page of settings. DISTANCE, ALTITUDE and SPEED are the planes\' own.'],
      ['**On the site:** the plate UNITS of the dashboard.\n\nIt is one setting in two places. Change it in one, and it has changed in the other.\n\n', ''],
      ['\n\nWith DATA BLOCK in the settings the speed stands there as well, in **tens of knots**: 37 is 370. That is how a controller sees it on the screen.', ''],
      ['The scale is at the side of every chart in the world,', 'The scale is at the side of every sea chart in the world,'],
      ['| trees fall: the warning is red |', '| trees fall: a strong warning |'],
    ],
  }],
  words: [CYD.words, {
    without: [],
    says: [
      ['**Beam**: the line that goes round and finds the planes.\n\n', ''],
      ['**FL, flight level**', '**E-paper**: a sheet with fine black and white grains in it. Electricity moves them, and without it they stay where they are.\n\n**FL, flight level**'],
    ],
  }],
  dashboard: {
    without: ['Three things that make it darker'],
    says: [
      ['The live screen beside it runs', 'The live sheet beside it runs'],
      ['Put your finger on the board and change something there, and the switch on the page goes along.', 'Turn the dial on the board, and the knob RANGE on the page goes along.'],
      ['| click the plane and look.', '| pick the plane with the dial and look.'],
      ['The board has its own lamp beside the time. What may light that one, and for how long, is set on the plate ALARM.', 'The board has no lamp and makes no sound. It says it in words on the paper. Which of the warnings of the weather it tells is set on the plate ALARM.\n\n## What the printer is at\n\nA screen changes all the time, a sheet of paper has to be printed. So this dashboard has some things the others do not have.\n\n**SECONDS** falls from five to zero. At zero the radar looks whether anything has moved, and prints only that, over what is there. **MINUTES** is the time to the next whole sheet, which flashes and wipes away what old prints have left. **PRINTING** is lit as long as it prints, and **KEYS WAIT** while it collects what you turn and press.\n\nOn the plate SCREEN you see how long the last print took, and how many there were since you opened the page. They count the prints of the live sheet.\n\nWhy not print at once with every click? A whole print takes about six seconds. If you turn the dial five clicks, you want the last picture and not the four before it. So the strip at the edge counts along at once, and the sheet comes when you have stopped.'],
      ['The map and the pictures live there, so there is less of it once a map has come in.', 'The map and the sheet live there, so there is less of it once a map has come in.'],
      [/\*\*A SECOND\*\* is how many pictures[^]*?\n\n/, ''],
      ['The four lamps under it say who is being asked just now: planes, ships, weather, map.', 'The three little shutters beside it say who is being asked just now: planes, weather, map.'],
      ['It has nothing to do with NIGHT, which is about the board.', 'The paper stays as it is.'],
      ['Each one has its own dashboard under its own live screen.', 'Each one has its own dashboard round its own live picture.'],
      ['which one you have just turned upside down.', 'which one you have just sent to SHIPS.'],
    ],
  },
};

const chapter = reading(__dirname, HERE);

module.exports = {
  HERE,
  planes: chapter('ABOUT PLANES', 'planes'),
  ships: chapter('ABOUT SHIPS', 'ships'),
  weather: chapter('ABOUT THE WEATHER', 'weather'),
  sky: chapter('ABOUT THE SKY', 'sky'),
  wifi: chapter('ABOUT WIFI', 'wifi'),
  servers: chapter('HOW IT ALL GETS HERE', 'servers'),
  units: chapter('KNOTS, FEET, MILLIMETRES', 'units'),
  words: chapter('WORDS', 'words'),
  dashboard: chapter('ABOUT THE DASHBOARD', 'dashboard'),
};
