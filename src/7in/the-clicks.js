// The dashboard, step by step; and what to do when something is wrong with it
const { steps, names, cards } = require('../sheet.js');

const how = {
  name: 'STEP BY STEP',
  large: true,
  sheets: [
    cards([
      steps('FIND A SETTING', ['Type what you look for in [FIND A SETTING], say night.', 'The panel that has it comes out, and it is framed.', 'Empty the field, and the frames are gone.']),
      steps('FOLLOW ONE PLANE', ['Click it on the live screen.', 'Its instruments come out under the keys.', 'The key [RADAR] brings the settings back, the key [PICKED] the instruments.', 'Click an empty place of the picture: it is let go.']),
      steps('ANOTHER WINDOW', ['Turn the knob WINDOW, or click a word round it.', 'The radar goes there, and the panel with it.']),
      steps('WIFI, WITH A REAL KEYBOARD', ['Press [DATA].', 'In the line WIFI type the name of your network, in PASSWORD its password.', 'Press [SEND]. The words under the lines say how it went.']),
      steps('YOUR HOME', ['Press [DATA].', 'In the line HOME type a town or a postcode, [SEND].', 'The map on the site and the radar go there.']),
      steps('SHIPS OF A FAR PORT', ['Press [DATA], and at SHIPS AT type the port, say Rotterdam. [SEND].', 'Turn WINDOW to SHIPS.']),
      steps('BE TOLD WHEN A PLANE COMES', ['Press [ALARM] and click WATCHED.', 'Type its callsign or its registration. [SEND].', 'Back in [ALARM] press in IN RANGE, TAKE-OFF, LANDING.', 'When it comes, a lamp lights at the left and on the radar.']),
      steps('A PLANE RIGHT OVER YOU', ['Press [ALARM], press in NEAR.', 'Set NEAR IS to 5.', 'The lamp stays till you touch it? THE LAMP at IT ENDS.']),
      steps('A DARK ROOM', ['Pull the slider NIGHT down.', 'It counts from dusk till dawn. The lamp under a slider says which of the two holds now.']),
      steps('TURN THE RADAR TO YOUR WINDOW', ['Which way does your window look? Say, west.', 'In MAP UP turn the ring till W is at the top.', 'Back: press the knob under it.']),
    ], 10.6),
    cards([
      steps('RADAR AND WEATHER BY TURNS', ['Press [SCREEN].', 'The big ring at 1: the weather stays one minute.', 'The small knob at 5: five minutes of your window before it.', 'The two little windows say 1 MIN and 5 MIN.']),
      steps('ONLY THE PICTURE', ['SIDE at AWAY: the picture goes across the whole screen.', 'On the desk: WINDOWS at AWAY.']),
      steps('ONLY THE HIGH ONES', ['In HEIGHTS roll LOWEST up to 100.', 'Planes under 10,000 feet are not shown.', 'Roll it back to ALL.']),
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
    names('IT SAYS NOT CONNECTED', [['', 'Plug the cable in: the radar comes back by itself.'], ['', 'It is in already? Take it out and put it back, or press [FIND ITS PORT].'], ['', 'Close other pages and programs that hold the port.']]),
    names('IT SAYS DEMO', [['', 'This is not your radar, it is the one in the page. Press [CONNECT A DEVICE].']]),
    names('A SWITCH IS DARK AND DOES NOTHING', [['', 'The version on your radar does not know it yet. Flash the newest one.'], ['', 'SOURCE is dark till the radar has a key for Flightradar24.']]),
    names('THE SCREEN DOES NOT GET DARKER', [['', 'Is CHECK GPIO 6 lit? Then the light is turned down by a wire that most boards do not have. Put DIMS BY at PICTURE.']]),
    names('BACKLIGHT DOES NOTHING', [['', 'It is evening and NIGHT is on: the lamp under NIGHT is lit. Pull NIGHT.']]),
    names('THE RADAR RESTARTED', [['', 'It may, when the site connects or lets go of it. The settings stay.']]),
    names('THE WEATHER COMES BY ITSELF', [['', 'Press [SCREEN] and turn the big ring to OFF.']]),
    names('MASTER CAUTION BLINKS', [['', 'One of the alerts under it is lit. Press MASTER CAUTION: it is quiet till the next one.']]),
    names('IT DOES NOT FIND MY TOWN', [['', 'Add the country, or type the two numbers: 48.9 18.1']]),
    names('NO SOUND', [['', 'Press [SOUND] over the dashboard. Is the tab of the browser muted?']]),
    names('THE LIVE SCREEN IS NOT QUITE THE SAME', [['', 'The map on it is loaded by your computer, the one on the radar over its own WiFi. For a while one of them may have less of it.']]),
    names('SOMETHING ELSE', [['', 'Tell us: github.com/KirinDenis/OWLOS-FLIGHT-RADAR, under Issues. Say which version it is and what was on the screen.']]),
  ], 10.6)],
};

module.exports = [how, wrong];
