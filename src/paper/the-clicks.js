// The dashboard, step by step; and what to do when something is wrong with it
const { steps, names, cards } = require('../sheet.js');

const how = {
  name: 'STEP BY STEP',
  large: true,
  sheets: [
    cards([
      steps('FIND A SETTING', ['Type what you look for in [FIND A SETTING], say wind.', 'The panel that has it comes out, and it is framed.', 'Empty the field, and the frames are gone.']),
      steps('FOLLOW ONE PLANE', ['Click the dial beside the live sheet: the nearest plane is picked. Click again: the next one.', 'Its instruments come out under the keys.', 'The key [RADAR] brings the settings back, the key [PICKED] the instruments.', 'Enough? Press EXIT.']),
      steps('ANOTHER WINDOW', ['Turn the knob WINDOW, or click a word round it.', 'The radar goes there, and the panel with it.']),
      steps('WIFI', ['Press [DATA].', 'In the line WIFI type the name of your network, in PASSWORD its password.', 'Press [SEND]. The words under the lines say how it went.']),
      steps('YOUR HOME', ['Press [DATA].', 'In the line HOME type a town or a postcode, [SEND].', 'The map on the site and the radar go there.']),
      steps('SHIPS OF A FAR PORT', ['Press [DATA], and at SHIPS AT type the port, say Rotterdam. [SEND].', 'Turn WINDOW to SHIPS.']),
      steps('BE TOLD WHEN A PLANE COMES', ['Press [DATA]. At WATCH type its callsign or its registration. [SEND].', 'On the panel of RADAR it stands under THE ONES YOU WATCH, and says where it is.', 'When it comes, IN RANGE lights at the left, and a card stands on the paper.']),
      steps('WAIT FOR THE ONE YOU SEE', ['Pick it with the dial.', 'Hold the button of the mouse down on the dial for a second: it is on the list.', 'The same once more takes it off.']),
      steps('TURN THE RADAR TO YOUR WINDOW', ['Which way does your window look? Say, west.', 'In MAP UP turn the ring till W is at the top.', 'Back: press the knob under it.']),
    ], 11.2),
    cards([
      steps('A QUIET PICTURE', ['ON GROUND out.', 'In HEIGHTS roll LOWEST up to 100: planes under 10,000 feet go. Roll it back to ALL.', 'Still too many? A smaller RANGE.']),
      steps('RADAR AND WEATHER BY TURNS', ['Press [SCREEN].', 'The big ring at 1: the weather stays one minute.', 'The small knob at 5: five minutes of your window before it.', 'The two little windows say 1 MIN and 5 MIN.']),
      steps('A GOOD WIFI CHANNEL', ['Turn WINDOW to SCAN and wait a minute.', 'Look at tubes 1, 6 and 11: which is the emptiest?', 'Set that channel in your router, at 2.4 GHz.']),
      steps('A CLEAN SHEET AT ONCE', ['Press MENU, then open the window again.', 'Each new window is printed whole: old traces are gone.']),
      steps('A NEW VERSION', ['The bar at the top of the site says there is one: press [UPDATE] there.', 'WiFi, home and settings stay.']),
      steps('ANOTHER VERSION, OR THE SAME ONCE MORE', ['Press [BOARD].', 'Put VERSION at the one you want.', 'Click the cover of FLASH, then the switch under it.']),
      steps('SEE WHAT THE RADAR SAYS', ['Press [MESSAGES] under the picture.', 'What it tells over the cable runs by. Good to have when you report a fault.']),
      steps('TWO RADARS', ['Press [CONNECT A DEVICE] for the second one too.', 'Open the settings of both. On a wide screen press [2 ACROSS].']),
      steps('AS YOU LIKE IT', ['Over the dashboard pick one of four colours.', '[NIGHT] for a dark room, [SOUND] for the clicks.', 'This is for the site only: the paper does not change.']),
      steps('PUT IT AWAY', ['Press [CLOSE]. The panels go, the live sheet stays.', '[SETTINGS] brings them back.']),
    ], 11.2),
  ],
};

const wrong = {
  name: 'WHEN SOMETHING IS WRONG',
  large: true,
  sheets: [cards([
    names('THE SITE SEES NO PORT', [['', 'Many cables only charge. Take one that carries data.'], ['', 'On Windows the driver of the CH340 may be missing.']]),
    names('IT SAYS NOT CONNECTED', [['', 'Plug the cable in: the radar comes back by itself.'], ['', 'It is in already? Take it out and put it back, or press [FIND ITS PORT].'], ['', 'Close other pages and programs that hold the port.']]),
    names('IT SAYS DEMO', [['', 'This is not your radar, it is the one in the page. Press [CONNECT A DEVICE].']]),
    names('I TURNED IT, AND THE PAPER IS THE SAME', [['', 'It waits two seconds for your next click, and a whole print takes about six. Look at PRINTING and KEYS WAIT.']]),
    names('A CLICK ON THE SHEET DOES NOTHING', [['', 'Paper has no touch, there or here. Use the three keys beside it.']]),
    names('A SWITCH IS DARK AND DOES NOTHING', [['', 'The version on your radar does not know it yet. Flash the newest one.'], ['', 'SOURCE is dark till the radar has a key for Flightradar24.']]),
    names('MOUNTED DOES NOTHING', [['', 'The paper does not turn over. Its keys would be on the wrong side.']]),
    names('THE RADAR RESTARTED', [['', 'It may, when the site connects or lets go of it. The settings stay.']]),
    names('THE WEATHER COMES BY ITSELF', [['', 'Press [SCREEN] and turn the big ring to OFF.']]),
    names('MASTER CAUTION BLINKS', [['', 'One of the alerts under it is lit. Press MASTER CAUTION: it is quiet till the next one.']]),
    names('IT DOES NOT FIND MY TOWN', [['', 'Add the country, or type the two numbers: 48.9\u00a018.1']]),
    names('NO SOUND', [['', 'Press [SOUND] over the dashboard. Is the tab of the browser muted?']]),
    names('THE LIVE SHEET IS NOT QUITE THE SAME', [['', 'The two print at slightly different moments. And the map on it is loaded by your computer, the one on the radar over its own WiFi.']]),
    names('SOMETHING ELSE', [['', 'Tell us: github.com/KirinDenis/OWLOS-FLIGHT-RADAR, under Issues. Say which version it is and what was on the paper.']]),
  ], 11)],
};

module.exports = [how, wrong];
