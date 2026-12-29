// How to do a thing, step by step; and what to do when something is wrong
const { steps, names, cards } = require('../sheet.js');

const how = {
  name: 'STEP BY STEP',
  large: true,
  sheets: [
    cards([
      steps('FOLLOW ONE PLANE', ['On the desk tap RADAR.', 'Tap the plane, or its row under NEAREST. The card says YOU PICKED.', 'When it flies past the rim, the picture goes with it.', 'Enough? Tap an empty place of the picture.']),
      steps('SEE FARTHER, SEE NEARER', ['On RADAR press [+] for nearer, [−] for farther.', 'Too many planes? The gear, PLANES, LOWEST: the low ones go.']),
      steps('ONLY THE PICTURE', ['Tap the three dots at the edge of the right side. It goes away.', 'Tap them again: it is back. Each window remembers this by itself.']),
      steps('TURN THE RADAR TO YOUR WINDOW', ['Put a finger on the rim and drag it round.', 'What you see out of the window is now at the top.', 'Back to north: drag the N up, it snaps in place.']),
      steps('BE TOLD WHEN A PLANE COMES', ['On RADAR press [SET], then [PAGE] twice. At WATCH press [SET UP].', 'Type its callsign, like EZY12AB, or its registration, like G-EUPT. Several with commas between them.', 'Press [SAVE].', '[PAGE] once more: at A WATCHED PLANE choose IN VIEW, TAKEOFF, LANDING.']),
      steps('A DARK ROOM', ['The gear, SCREEN, NIGHT.', 'At the right tap 10%, 5% or 2%.', 'From dusk till dawn the radar is that dim, by day it is as before.']),
      steps('KILOMETRES, METRES, DEGREES', ['The gear, UNITS.', 'Tap a row, then the unit at the right.']),
      steps('OTHER COLOURS', ['Tap the owl.', 'Tap one of the three colours. The whole radar changes.']),
      steps('RADAR AND WEATHER BY TURNS', ['The gear, RADAR.', 'WEATHER FOR: say 1 MIN. LOOK FOR: say 5 MIN.', 'Open RADAR and leave it. A touch starts the count again.']),
      steps('WILL IT RAIN', ['On the desk tap WEATHER.', 'Strokes inside the ring are the hours of rain or snow.', '[PAGE] twice: the days to come.']),
      steps('WHAT STAR IS THAT', ['On the desk tap SKY.', 'Drag the sky till the side you look to is at the bottom.', 'Tap the star. The card says its name.']),
    ], 10.6),
    cards([
      steps('SHIPS OF A FAR PORT', ['The gear, DATA, SHIPS AT.', 'Type a port, say Rotterdam, and press [FIND].', 'Open SHIPS. The time stays your home\'s.', 'Back to the sea at home: the same row, the key [HOME].']),
      steps('A GOOD WIFI CHANNEL', ['On the desk tap WIFI SCAN and wait a minute.', '[PAGE] twice: QUIETEST says 1, 6 or 11.', 'Set this channel in your router, at 2.4 GHz.']),
      steps('WHERE THE WIFI IS STRONG', ['WIFI SCAN, tap your network.', 'The middle key till it says FIND.', 'Walk with the radar on a power bank. WARMER is better.']),
      steps('ANOTHER WIFI', ['The gear, DATA, WIFI, [CHANGE].', 'Tap the network, type the password, [JOIN].', 'The old one is not forgotten. The radar joins whichever it finds.']),
      steps('ANOTHER HOME', ['The gear, DATA, HOME, [CHANGE].', 'Type a town, a postcode, or two numbers: 48.9 18.1', 'Press [FIND].']),
      steps('A 3D MAP UNDER THE DESK', ['Plug the radar into the computer, open fly.owlos.sk, [CONNECT A DEVICE].', 'At the foot of the big map press [3D MAP TO BOARD].', 'Drag it as you like it. Choose [DAY] or [NIGHT].', 'Press [SEND TO THE BOARD]. It takes about half a minute.', 'Tired of it? [TAKE IT OFF THE BOARD].']),
      steps('A NEW VERSION', ['Plug the radar into the computer, open fly.owlos.sk, [CONNECT A DEVICE].', 'If there is a newer one, the bar says so: press [UPDATE] there.', 'WiFi, home and settings stay.']),
      steps('IT HANGS UPSIDE DOWN', ['The gear, SCREEN, the row SCREEN.', 'Tap [FLIPPED].']),
      steps('GIVE IT AWAY', ['Connect it to the site. On its dashboard choose BOARD.', 'In the line over the dashboard press [CHANGE IT], and pick the same board.', 'Tick Erase, press [FLASH]. Your WiFi password, your home and your key are gone from it.']),
      names('THE BUTTON BOOT, AT THE BACK', [['PRESSED', 'The next range, or the next picture of the weather.'], ['HELD', 'Back to the desk from anywhere.']]),
    ], 10.6),
  ],
};

const wrong = {
  name: 'WHEN SOMETHING IS WRONG',
  large: true,
  sheets: [cards([
    names('THE SITE SEES NO PORT', [['', 'Many cables only charge. Take one that carries data.'], ['', 'The upper socket, UART1, not the one marked USB.'], ['', 'On Windows the CH343 driver may be missing.']]),
    names('THE SITE GETS NO ANSWER', [['', 'The switch beside BOOT has to be at UART1.'], ['', 'Is the port taken? Close other pages and programs that use it.']]),
    names('THE FIRMWARE DOES NOT GO IN', [['', 'Hold BOOT, press RESET, let BOOT go. Then [FLASH] again.']]),
    names('IT RESTARTS WHEN THE SITE CONNECTS', [['', 'Normal for a port of this kind. The settings stay.']]),
    names('NO WIFI', [['', 'The radar hears 2.4 GHz only. Many routers have it under another name.'], ['', 'Is the password right? Press [SHOW] while you type it.'], ['', 'One or two bars: bring the radar nearer, and keep metal away from its aerial.']]),
    names('NO PLANES', [['', 'Press [−]: perhaps they are farther off.'], ['', 'The gear, PLANES: LOWEST and HIGHEST at ALL.'], ['', 'The gear, DATA, FREE SERVER: try the other one.'], ['', 'At night, far from big towns, the sky may simply be empty.']]),
    names('A PLANE I SEE IS NOT THERE', [['', 'It is shown when a volunteer\'s receiver hears it. Low planes, and planes without a transmitter, may be missing.']]),
    names('NO SHIPS', [['', 'Is there a sea or a big river near? If not: the gear, DATA, SHIPS AT.'], ['', 'NO ANSWER: the ships\' server is silent. The radar asks again by itself.']]),
    names('THE MAP IS NOT THERE, OR IN PIECES', [['', 'The gear, RADAR, MAP is on?'], ['', 'It comes over WiFi piece by piece. With a weak signal it takes a while.']]),
    names('THE CLOCK IS WRONG', [['', 'The radar learns your time zone with the weather. Till then the time is UTC.']]),
    names('THE SCREEN IS DARK', [['', 'The gear, SCREEN: BACKLIGHT and NIGHT.'], ['', 'Too dark to find the keys? Pull BACKLIGHT up on the site.']]),
    names('THE FINGER HITS BESIDE THE KEY', [['', 'The gear, SCREEN, TOUCH, [ALIGN].']]),
    names('IT STANDS STILL', [['', 'Press RESET. The settings stay.'], ['', 'It happens again? Tell us: github.com/KirinDenis/OWLOS-FLIGHT-RADAR, under Issues. Say which version it is and what was on the screen.']]),
  ], 10.6)],
};

module.exports = { how, wrong };
