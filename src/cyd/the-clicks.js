// The dashboard, step by step; and what to do when something is wrong with it
const { steps, names, cards } = require('../sheet.js');

const how = {
  name: 'STEP BY STEP',
  large: true,
  sheets: [
    cards([
      steps('FIND A SETTING', ['Type what you look for in [FIND A SETTING], say night.', 'The panel that has it comes out, and it is framed.', 'Empty the field, and the frames are gone.']),
      steps('FOLLOW ONE PLANE', ['Click it on the live screen.', 'Its instruments come out under the keys.', 'The key [RADAR] brings the settings back, the key [PICKED] the instruments.', 'Enough? Press [X] on its card, on the live screen or on the board.']),
      steps('ANOTHER WINDOW', ['Turn the knob WINDOW, or click a word round it.', 'The radar goes there, and the panel with it.']),
      steps('WIFI, WITH A REAL KEYBOARD', ['Press [DATA].', 'In the line WIFI type the name of your network, in PASSWORD its password.', 'Press [SEND]. The words under the lines say how it went.']),
      steps('YOUR HOME', ['Press [DATA].', 'In the line HOME type a town or a postcode, [SEND].', 'The map on the site and the radar go there.']),
      steps('SHIPS OF A FAR PORT', ['Press [DATA], and at SHIPS AT type the port, say Rotterdam. [SEND].', 'Turn WINDOW to SHIPS.']),
      steps('BE TOLD WHEN A PLANE COMES', ['Press [DATA]. At WATCH type its callsign or its registration. [SEND].', 'Press [ALARM] and press in TAKE-OFF, LANDING and IN RANGE.', 'When it comes, a lamp lights at the left, and the light on the board.']),
      steps('A PLANE RIGHT OVER YOU', ['Press [ALARM].', 'Set NEAR IS to 5: NEAR goes in by itself.', 'The light stays till you touch the screen? Put HOW LONG at WHILE IT LASTS.']),
      steps('A DARK ROOM', ['Pull the slider NIGHT down. It counts from dusk till dawn.', 'Press [ALARM], and put BRIGHT at LOW: the light on the board is strong.']),
      steps('TURN THE RADAR TO YOUR WINDOW', ['Which way does your window look? Say, west.', 'In MAP UP turn the ring till W is at the top.', 'Back: press the knob under it.']),
      steps('OTHER COLOURS', ['Press [SCREEN].', 'At COLOURS click one of the five lamps.', 'The board and the live screen change together.']),
    ], 10.6),
    cards([
      steps('LIKE AN OLD RADAR', ['On the panel of RADAR put MAP out.', 'Press STEPS in: the planes move only when the beam goes over them.', 'COLOURS at PHOSPHOR.']),
      steps('LIKE A CONTROLLER', ['Press in DATA BLOCK, VECTORS and CLOCK.', 'SAY at HEIGHT.']),
      steps('A QUIET PICTURE', ['LABELS out: only the one you pick has its name.', 'ON GROUND out.', 'In HEIGHTS roll LOWEST up to 100: planes under 10,000 feet go. Roll it back to ALL.']),
      steps('RADAR AND WEATHER BY TURNS', ['Press [SCREEN].', 'The big ring at 1: the weather stays one minute.', 'The small knob at 5: five minutes of your window before it.', 'The two little windows say 1 MIN and 5 MIN.']),
      steps('A GOOD WIFI CHANNEL', ['Turn WINDOW to SCAN and wait a minute.', 'Look at tubes 1, 6 and 11: which is the emptiest?', 'Set that channel in your router, at 2.4 GHz.']),
      steps('A PICTURE LIKE A MIRROR OR A NEGATIVE', ['This is about the 2.8\u2033. Press [SCREEN].', 'Put KIND at the next one, V1, V2 or V3, till the picture on the board is right.', 'The live screen is always right: compare the two.']),
      steps('THE FINGER HITS BESIDE THE KEY', ['Press [SCREEN], then [ALIGN].', 'Go to the board and press the crosses there, one after another.']),
      steps('A NEW VERSION', ['The bar at the top of the site says there is one: press [UPDATE] there.', 'WiFi, home and settings stay.']),
      steps('ANOTHER VERSION, OR THE SAME ONCE MORE', ['Press [BOARD].', 'Put VERSION at the one you want.', 'Click the cover of FLASH, then the switch under it.']),
      steps('SEE WHAT THE RADAR SAYS', ['Press [MESSAGES] under the picture.', 'What it tells over the cable runs by. Good to have when you report a fault.']),
      steps('TWO RADARS', ['Press [CONNECT A DEVICE] for the second one too.', 'Open the settings of both. On a wide screen press [2 ACROSS].']),
      steps('AS YOU LIKE IT', ['Over the dashboard pick one of four colours.', '[NIGHT] for a dark room, [SOUND] for the clicks.', 'This is for the site only: the radar does not change.']),
      steps('PUT IT AWAY', ['Press [CLOSE]. The panels go, the live screen stays.', '[SETTINGS] brings them back.']),
    ], 10.6),
  ],
};

const wrong = {
  name: 'WHEN SOMETHING IS WRONG',
  large: true,
  sheets: [cards([
    names('THE SITE SEES NO PORT', [['', 'Many cables only charge. Take one that carries data.'], ['', 'USB-C at both ends may give the board no power at all. Take a cable with the wide plug at the computer.'], ['', 'On Windows the driver of the CH340 may be missing.']]),
    names('IT SAYS NOT CONNECTED', [['', 'Plug the cable in: the radar comes back by itself.'], ['', 'It is in already? Take it out and put it back, or press [FIND ITS PORT].'], ['', 'Close other pages and programs that hold the port.']]),
    names('IT SAYS DEMO', [['', 'This is not your radar, it is the one in the page. Press [CONNECT A DEVICE].']]),
    names('A SWITCH IS DARK AND DOES NOTHING', [['', 'The version on your radar does not know it yet. Flash the newest one.'], ['', 'SOURCE is dark till the radar has a key for Flightradar24. KIND is dark on the 3.2\u2033.']]),
    names('BACKLIGHT DOES NOTHING', [['', 'It is evening and NIGHT is on: the lamp under NIGHT is lit. Pull NIGHT.']]),
    names('THE RADAR RESTARTED', [['', 'It may, when the site connects or lets go of it. The settings stay.']]),
    names('THE WEATHER COMES BY ITSELF', [['', 'Press [SCREEN] and turn the big ring to OFF.']]),
    names('MASTER CAUTION BLINKS', [['', 'One of the alerts under it is lit. Press MASTER CAUTION: it is quiet till the next one.']]),
    names('NO RED IN THE LIGHT', [['', 'Press [ALARM] and hold TEST. No red? Throw RED ON the other way.']]),
    names('IT DOES NOT FIND MY TOWN', [['', 'Add the country, or type the two numbers: 48.9\u00a018.1']]),
    names('NO SOUND', [['', 'Press [SOUND] over the dashboard. Is the tab of the browser muted?']]),
    names('THE LIVE SCREEN IS NOT QUITE THE SAME', [['', 'The map on it is loaded by your computer, the one on the radar over its own WiFi. For a while one of them may have less of it.']]),
    names('SOMETHING ELSE', [['', 'Tell us: github.com/KirinDenis/OWLOS-FLIGHT-RADAR, under Issues. Say which version it is and what was on the screen.']]),
  ], 10.6)],
};

module.exports = [how, wrong];
