// The chapters to read. A small board's own section comes first (cyd/text), then the text of the 7" book (7in/text): what is
// said there of keys and pages the small boards do not have is said here their way
const fs = require('fs');
const path = require('path');
const article = require('../article.js');
const pictures = require('../7in/pictures.js');

// without: sections left out. says: [what stands there, what it is here]
const HERE = {
  planes: {
    without: ['A key for Flightradar24'],                 // told in SETTINGS
    says: [
      ['The answer is up to five seconds old, and the beam has to come round.', 'The answer is up to five seconds old.'],
      ['Look at page 3, HEIGHTS, some evening. The planes are not spread all over, they stand in rows, 1,000 feet apart.', 'Press [LIST] some evening and read down the column HEIGHT. The planes are not spread all over, they keep to storeys 1,000 feet apart.'],
      ['What stands at a slant between the rows is climbing or on its way down. Above', 'One with an odd figure between them is climbing or on its way down. Above'],
      ['The line in front of a plane shows where it will be if it goes on like this. A long line is a fast one.', 'The line in front of the plane you picked shows where it will be in a minute if it goes on like this. A long line is a fast one. VECTORS in the settings gives one to every plane.'],
      ['It looks like that here too, but the planes come from the server, and nothing is lost between two turns.', 'The light that trails behind the beam here is that memory. But the planes come from the server, and nothing is lost between two turns. If you want it as it was, switch on BEAM STEPS: then a plane moves only when the beam goes over it.'],
      ['If the lamp of the radar is red, tap the plane and look: it comes down in a hurry but in good order, and the fire engines you hear are there to be on the safe side.', 'Tap the plane and look: it comes down in a hurry, but in good order.'],
    ],
  },
  ships: {
    without: ['SIZES', 'The line, and none'],
    says: [
      ['Then the lamp changes from MOVING to MOORED.', 'Then the card says MOORED.'],
      ['The clock stays that of your home, and page 5 of SHIPS tells the weather over there.', 'The clock stays that of your home.'],
    ],
  },
  weather: {
    without: [],
    says: [
      ['OPEN-METEO 12 MIN AGO in the last line says how old the answer is. If', 'OPEN-METEO 13:26 under the name of your town says when the answer came. If'],
      ['Graphs show it best: tap the dial.', 'The graph shows it best: tap the dial once for the pressure, once more for the warmth.'],
      ['Now compare it with the radar: PRESSURE FALLING, the puffs on the ring growing, and RAIN FROM with an hour.', 'Now compare it with the radar: the line of the pressure going down, the puffs on the ring growing, and RAIN with an hour.'],
      ['CLOUD in percent is how much of the sky is covered. The radar says CLEAR, PARTLY CLOUDY or CLOUDY.', 'The panel says it in words: CLEAR, PARTLY CLOUDY or CLOUDY, and what falls out of it.'],
      ['## HUMID: the same air, another figure', '## HUMIDITY: the same air, another figure'],
      ['FROST lights when the air is at zero. The ground may freeze earlier: on a clear night it is', 'The ground may freeze before the air is at zero: on a clear night it is'],
      ['## Rain and snow in the lines\n\nRAIN FROM 18:00 is the first hour in which at least 0.2 mm falls. If it is raining now, the line says RAIN TILL. NONE IN 24 H means what it says.', '## Rain and snow\n\nRAIN 18:00 is the first hour in which at least 0.2 mm falls. If it is raining now, it says NOW. Under the graph of the warmth you read until when, and how much in all.'],
      ['| 40 to 60 | MEDIUM |', '| 40 to 60 | MODERATE |'],
      ['| 80 to 100 | BAD |', '| 80 to 100 | VERY POOR |'],
      ['Where there is no figure for the air, the radar shows how strongly the sun burns. Under 3 is LOW. From 3 MEDIUM: at noon a hat. From 6 HIGH: fair skin is red in half an hour. From 11 EXTREME.', 'How strongly the sun burns. Under 3 is LOW. From 3 MODERATE: at noon a hat. From 6 HIGH: fair skin is red in half an hour. From 8 VERY HIGH, from 11 EXTREME.'],
      ['## NEXT DAYS\n\nFour days on one scale, so that you can compare them at a glance: each bar goes from the coldest of the night to the warmest of the day. A bar further to the right is a warmer day, a long one has a cold night. The dotted line is where water freezes. The further ahead,', '## The next days\n\nOn the 3.5″ they stand in the panel, four of them: the sky, the warmest of the day, the coldest of the night. The further ahead,'],
      ['1. **The first line** under the figures: RAIN FROM and its hour. Is it later than you will be back?', '1. **RAIN** or SNOW at the left of the dial, and its hour. Is it later than you will be back?'],
      ['2. **Gusts**, the small hand of the wind.', '2. **Gusts**, the second figure of the wind.'],
      ['5. **The sun** on page 4: when it sets, and until when there is light.', '5. **SUNSET**: half an hour after it the light is gone.'],
      ['They look twelve hours ahead, light the lamp beside the time, and come first on page 1. [SET] on page 2 says which of them may.', 'They look twelve hours ahead. The worst one stands in a small box under the name of the town, on RADAR and on the map too, and the light of the board blinks yellow. Tap the box, and WEATHER opens. The gear, DATA: each of them ON or OFF.'],
    ],
  },
  sky: {
    without: [],
    says: [
      [' [SET] has keys for the four sides.', ''],
      ['For a planet the card says how far away it is now, in millions of kilometres.', 'For a planet the card says how far away it is now, in AU. One AU is the way from the Earth to the sun, 150 million kilometres.'],
      ['For a star it says IN and the constellation.', 'For a star it says in which constellation it is.'],
      ['The lamp EYE says whether there is a chance at all. The radar asks two things: is it up,', 'Two things count: is it up,'],
      ['Until it is 6 degrees down one can read outside. That is LIGHT TILL on page 4. Until 12 degrees sailors can still make out the horizon. After 18 degrees nothing is left of it, and TONIGHT says DARK from then on.', 'Until it is 6 degrees down one can read outside. That is DUSK on the page of [SUN]. Until 12 degrees sailors can still make out the horizon. After 18 degrees nothing is left of it, and that is DARK.'],
      ['it does not get to 18 at all: there the radar says NOT QUITE DARK, and it is true, look', 'it does not get to 18 at all: then there is no hour behind DARK, and it is true, look'],
      ['AT NOON on page 4 is how high it comes today.', 'The degrees behind NOON are how high it comes today.'],
      ['TOMORROW says how many minutes the next day is longer or shorter. It is most in March', 'DAY says how much longer or shorter this day is than the one before. It is most in March'],
      ['## ALWAYS UP and NEVER UP', '## Stars that never set'],
      ['of them the card says ALWAYS UP.', 'behind SET their card says NEVER.'],
      ['never come over your horizon: NEVER UP.', 'never come over your horizon.'],
      ['**The Plough**, seven stars', '![Facing north on an autumn evening](plough)\n\n**The Plough**, seven stars'],
      ['**Orion** is the great', '![Facing south in winter](orion)\n\n**Orion** is the great'],
      ['**The Summer Triangle** stands', '![Looking up in summer](triangle)\n\n**The Summer Triangle** stands'],
      ['After three evenings you will find them without it.', 'After three evenings you will find them without it. The names there are Latin: the Plough is a part of URSA MAJOR, the Swan is CYGNUS.\n\n## The evening sky through the year\n\nA star comes four minutes earlier every day. In three months that makes six hours, and the sky has moved on by a quarter. This is what you see at about ten in the evening, from Europe and North America:\n\n| Month | What is up |\n| January | Orion in the south, Sirius under it at the left, Capella over your head |\n| April | Leo in the south, the Plough over your head, Arcturus in the east |\n| July | Vega over your head, Arcturus in the west, Antares low in the south |\n| October | the square of Pegasus in the south, the Summer Triangle in the west, Cassiopeia high in the north-east |'],
      ['1. Open SKY and press [PAGE] twice, to TONIGHT. DARK says from when, the bars say which planets are up.', '1. Open SKY and press [SUN]: DARK says from when. Then [NOW]: the list says which planets are up.'],
      ['2. Back on page 1 tap a planet, or go through them with [PICK].', '2. Tap a planet, or go from one to the next with [NEXT].'],
      ['3. HIGH and TO: turn that way,', '3. ALTITUDE and DIR: turn that way,'],
    ],
  },
  wifi: {
    without: [],
    says: [
      ['The lined columns are what the radar has heard itself, the clear ones what the routers say about their own channel.', 'The full columns are what the radar has heard itself, the pale ones what the routers say about their own channel.'],
      ['## QUIETEST: which channel to take\n\n[PAGE] goes on to the third page. It weighs how busy', '## Which channel to take\n\nThe panel says it at the top: BEST CH on the small screens, QUIETEST on the 3.5″. It weighs how busy'],
      ['3. Set the channel that QUIETEST says, and width 20 MHz.', '3. Set the channel the radar names, and width 20 MHz.'],
      ['## WHO TALKS and NETWORKS\n\n**WHO TALKS** is which', '## TALKS and IN ALL\n\n**TALKS**, beside BUSY, is which'],
      ['**NETWORKS** counts everything: how many there are, how many came in the last minute, how many are OPEN or have an OLD LOCK, how many sit on each of the three channels, and how many devices are on them, as far as the routers say so.', '**IN ALL**, beside LIST, counts them: how many are OPEN, have an OLD LOCK or are HIDDEN, how many are of the newer kinds WIFI 6 and 7, and how many devices are on them, as far as the routers say so.'],
    ],
  },
  servers: {
    without: [],
    says: [
      ['On the desk each window has its source written at its foot.', 'On the desk each window has its source written under its name.'],
    ],
  },
  units: {
    without: [],
    says: [
      ['**For the planes:** [SET] in the window RADAR, then [PAGE] once.\n\n**For the weather:** [SET] in the window WEATHER. Press the lit key once more, and that row goes back to your country\'s own.\n\n', ''],
      ['It is one setting in four places. Change it in one, and it has changed in all.', 'It is one setting in two places. Change it in one, and it has changed in the other.'],
      ['The six little instruments of a plane always show knots and feet, and those of a ship always knots and metres. They are drawn after the real ones, and there it is so in every country. The line under a plane\'s name is a pilot\'s too, more about it further on.', 'A ship\'s speed is always in knots and her size in metres: at sea it is so in every country. How fast a plane climbs is told in feet a minute, and the height its pilot has set in feet.'],
      [/## 350 45: the line under a name\n[\s\S]*?(?=\n## The pressure)/, '## FL340 and 6657: the line under a name\n\nUnder every plane\'s name stands its height. A plain figure is feet: 6657. From 10,000 feet on it is a **flight level**, the height in hundreds of feet: FL340 is 34,000. GND means that it is on the ground.\n\nPilots speak like that too: above a certain height they say "flight level three four zero". If you choose metres, all of them are plain metres.\n\nWith DATA BLOCK in the settings the speed stands there as well, in **tens of knots**: 37 is 370. That is how a controller sees it on the screen.\n'],
      ['| 28 | 100 | 62 | 54 | trees fall: the lamp is red |', '| 28 | 100 | 62 | 54 | trees fall: the warning is red |'],
      ['the radar lights STORM |', 'the radar says STORM |'],
    ],
  },
  words: {
    without: [],
    says: [['On the radar it is TO.', 'On the radar it is DIR.']],
  },
  dashboard: {
    without: [],
    says: [
      ['The board has its own lamp beside the time. What may light that one, and for how long, is set on the plate ALARM.', 'The board has a light of its own, on the 2.8″ at the back, on the other two beside the screen. What may light that one, how bright and for how long, is set on the plate ALARM.'],
      ['## Three things that make it darker', '## Two sliders for the light'],
      [/\*\*DIMS BY\*\* is how the board does it\.[^]*?go back to PICTURE\./, 'On these boards the light behind the glass itself goes down. So black is black, and the board takes less current. Nothing has to be soldered.\n\nToo dark to find the keys on the board? Then pull BACKLIGHT up here: the live screen is always bright enough to read.'],
      ['is the room left in the chip\'s own memory, the fast and small one. It goes', 'is the room left in the chip\'s memory. These boards have no second one beside it: the planes, the weather and the picture all live in there. It goes'],
      [/\*\*MB FREE\*\*[^]*?\n\n/, ''],
      ['The four lamps under it say who is being asked just now: planes, ships, weather, map.', 'The three little shutters beside it say who is being asked just now: planes, weather, map.'],
    ],
  },
};

// fails when a sentence is no longer there: the two books are to be changed together
function told(name) {
  const own = path.join(__dirname, 'text', `${name}.md`);
  return (text) => {
    let t = text.slice(text.search(/^(?!@)(## |\*\*)/m));   // without the six instruments
    for (const head of HERE[name].without) {
      const from = t.indexOf(`## ${head}\n`);
      if (from < 0) {
        throw new Error(`${name}: no section ${head}`);
      }
      const to = t.indexOf('\n## ', from + 1);
      t = t.slice(0, from) + (to < 0 ? '' : t.slice(to + 1));
    }
    for (const [was, is] of HERE[name].says) {
      const next = t.replace(was, () => is);
      if (next === t) {
        throw new Error(`${name}: not in the text: ${was}`);
      }
      t = next;
    }
    return (fs.existsSync(own) ? `${fs.readFileSync(own, 'utf8').trim()}\n\n` : '') + t;
  };
}

const drawn = { ...pictures, month: () => pictures.month('FIRST QTR'), dome: () => pictures.dome('a minus before the figure') };
const chapter = (name, file) => ({ name, sheets: [article(path.join(__dirname, '../7in/text', `${file}.md`), { pictures: drawn, told: told(file) }).flow] });

module.exports = {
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
