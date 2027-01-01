// How to do a thing, step by step; and what to do when something is wrong
const { steps, names, cards } = require('../sheet.js');

const SITE = 'Connect the radar to the site: fly.owlos.sk, [CONNECT A DEVICE], [SETTINGS].';
const how = {
  name: 'STEP BY STEP',
  large: true,
  sheets: [
    cards([
      steps('FOLLOW ONE PLANE', ['On the desk turn the dial to RADAR and press it.', 'Press it again: the nearest plane is picked. Again: the next one.', 'More about it? Open MAP: its card is there.', 'Enough? EXIT.']),
      steps('SEE FARTHER, SEE NEARER', ['Turn the dial: up is nearer, down is farther.', 'The strip shows the range at once. Two seconds after the last click it is printed.', 'Too many planes? On the site roll LOWEST up: the low ones go.']),
      steps('FROM ONE WINDOW TO ANOTHER', ['MENU: the desk.', 'Turn the dial till the card you want stands out, and press it.']),
      steps('WAIT FOR THE ONE YOU SEE', ['On RADAR or MAP press the dial till the plane is picked.', 'Hold the dial for a second. The paper says WATCHING and its name.', 'Hold it once more, and it is off the list.']),
      steps('BE TOLD WHEN A PLANE COMES', [SITE, 'Press the key [DATA].', 'In the line WATCH type its callsign, like EZY12AB, or its registration, like G-EUPT. Several with commas between them. [SEND].', 'It comes: the radar picks it by itself, and a card says A WATCHED PLANE.']),
      steps('TURN THE RADAR TO YOUR WINDOW', [SITE, 'Turn WINDOW to RADAR.', 'In MAP UP turn the ring till the side your window looks to is at the top.', 'Back to north: press the knob under it.']),
      steps('KILOMETRES, METRES, DEGREES', [SITE, 'Press the key [UNITS].', 'Turn each knob to what you want.']),
      steps('RADAR AND WEATHER BY TURNS', [SITE, 'Press the key [SCREEN]. The big ring at 1: a minute of weather. The small knob at 5: five minutes of radar before it.', 'Open RADAR, MAP or SHIPS and leave it. A key starts the count again.']),
      steps('WILL IT RAIN', ['On the desk turn to WEATHER and press.', 'Strokes inside the ring are the hours of rain, dots are snow.', 'Turn the dial two clicks down: from when till when.']),
    ], 11),
    cards([
      steps('WHAT STAR IS THAT', ['On the desk turn to SKY and press.', 'Turn the board till the side you look to is at the bottom.', 'Press the dial, and turn it till the ring is round your star. The card says its name.']),
      steps('WHEN DOES THE SUN SET', ['On the desk turn to SKY and press.', 'One click down: SUN. The hour stands behind SET.', 'Or open WEATHER: SUNSET is at the right.']),
      steps('SHIPS OF A FAR PORT', [SITE, '[DATA]. In the line SHIPS AT type a port, say Rotterdam. [SEND].', 'Open SHIPS.']),
      steps('A GOOD WIFI CHANNEL', ['On the desk turn to WIFI SCAN, press, and wait a minute.', 'At the right it says BEST CH: 1, 6 or 11.', 'Set this channel in your router, at 2.4 GHz.']),
      steps('WHERE THE WIFI IS STRONG', ['WIFI SCAN. Press the dial, and turn it till your own network is picked.', 'Walk with the radar on a power bank. Stand still for ten seconds in each room.', 'Read the figure in the dial. Nearer to zero is better.']),
      steps('ANOTHER WIFI', [SITE, '[DATA]. Type the name of the network and its password, [SEND].', 'The old one is not forgotten. The radar joins whichever it finds.']),
      steps('ANOTHER HOME', [SITE, '[DATA]. In the line HOME type a town, a postcode, or two numbers: 48.9 18.1', '[SEND].']),
      steps('A NEW VERSION', ['Hold MENU for a second: ABOUT says whether there is one.', 'Plug the radar into the computer, open fly.owlos.sk, [CONNECT A DEVICE], and press [UPDATE] in the bar at the top.', 'WiFi, home and settings stay.']),
      steps('GIVE IT AWAY', ['Connect it to the site. On its dashboard choose BOARD.', 'In the line over the dashboard press [CHANGE IT], and pick the same board.', 'Tick Erase, press [FLASH]. Your WiFi password, your home and your key are gone from it.']),
      names('AS A SHEET ON THE SHELF', [['THE DESK', 'the time, how many planes there are, and what each window has to say.'], ['WEATHER', 'the whole day in one round, with the clock.'], ['', 'Neither of them shines at night. A whole print every ten minutes, that is all one notices of them.']]),
    ], 11),
  ],
};

const wrong = {
  name: 'WHEN SOMETHING IS WRONG',
  large: true,
  sheets: [cards([
    names('THE SITE SEES NO PORT', [['', 'Many cables only charge. Take one that carries data.'], ['', 'On Windows the driver of the CH340 may be missing.']]),
    names('THE FIRMWARE DOES NOT GO IN', [['', 'Hold BOOT while you plug the cable in, let it go, and [FLASH] again.'], ['', 'Close other pages and programs that use the port.']]),
    names('IT FLASHES BLACK AND WHITE', [['', 'That is a whole print. It comes with a new page and every ten minutes, and it is no fault.']]),
    names('PALE TRACES OF OLD PLANES', [['', 'The next whole print wipes them away, in ten minutes at the latest. At once: MENU, and open the window again.']]),
    names('A KEY DOES NOTHING', [['', 'Is a word beside it on the strip? If not, it has nothing to do here.'], ['', 'The paper is printing just now. The key waits and is done after it.']]),
    names('PALE OR SLOW IN THE COLD', [['', 'Paper of this kind is made for a room. In the frost it prints badly. Back in the warm it is well again.']]),
    names('IT RESTARTS WHEN THE SITE CONNECTS', [['', 'Normal for a port of this kind. The settings stay.']]),
    names('NO WIFI', [['', 'The radar hears 2.4 GHz only. Many routers have it under another name.'], ['', 'Is the password right? Type it once more on the site.'], ['', 'Bring the radar nearer to the router, and keep metal away from it.']]),
    names('DEMO SKY, AND IT WAS ALL RIGHT YESTERDAY', [['', 'The radar has lost your WiFi and shows made-up planes. At the foot it says why. When the network is back, so are the real ones.']]),
    names('NO PLANES', [['', 'Turn the dial down: perhaps they are farther off.'], ['', 'On the site: LOWEST and HIGHEST at ALL. On the panel [DATA] throw SERVER over to the other one.'], ['', 'At night, far from big towns, the sky may simply be empty.']]),
    names('A PLANE I SEE IS NOT THERE', [['', 'It is shown when a volunteer\'s receiver hears it. Low planes, and planes without a transmitter, may be missing.']]),
    names('NO SHIPS', [['', 'Is there a sea or a big river near? If not: SHIPS AT, on the panel [DATA] of the site.']]),
    names('THE MAP IS NOT THERE, OR IN PIECES', [['', 'It comes over WiFi piece by piece. With a weak signal it takes a while.'], ['', 'On the site, on the panel of RADAR: is MAP in?']]),
    names('THE CLOCK IS WRONG', [['', 'By an hour or more: the radar learns your time zone with the weather. Till then the time is UTC.'], ['', 'It stands still: the board has no power. What you see is the last print.']]),
    names('IT STANDS STILL', [['', 'Press RESET at the back. The settings stay.'], ['', 'It happens again? Tell us: github.com/KirinDenis/OWLOS-FLIGHT-RADAR, under Issues. Say which version it is and what was on the paper.']]),
  ], 11)],
};

module.exports = { how, wrong };
