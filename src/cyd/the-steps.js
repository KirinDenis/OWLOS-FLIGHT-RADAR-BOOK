// How to do a thing, step by step; and what to do when something is wrong
const { steps, names, cards } = require('../sheet.js');

const how = {
  name: 'STEP BY STEP',
  large: true,
  sheets: [
    cards([
      steps('FOLLOW ONE PLANE', ['On the desk tap RADAR.', 'Tap the plane, or its row under NEAREST. Its card comes.', 'Another one? Tap it, or press [NEXT].', 'Enough? Press [X].']),
      steps('SEE FARTHER, SEE NEARER', ['Drag inside the circle: towards home for farther, away from it for nearer.', 'Or press BOOT at the back: 5, 10, 25, 50, 100, 200.', 'Too many planes? The gear, RADAR, LOWEST: the low ones go.']),
      steps('ONLY THE PICTURE', ['Tap the panel at the right.', 'Tap the cross that comes beside the house.', 'To have it back: the three dots at the right edge.']),
      steps('TURN THE RADAR TO YOUR WINDOW', ['Put a finger on the rim and drag it round.', 'What you see out of the window is now at the top.', 'Back to north: drag the N up, it snaps in place.']),
      steps('BE TOLD WHEN A PLANE COMES', ['The gear, DATA, WATCH, [SET UP].', 'Type its callsign, like EZY12AB, or its registration, like G-EUPT. Several with commas between them. Comma and dash are behind [#+=].', 'Press [SAVE].', 'It comes: the radar picks it by itself, and the light is green.']),
      steps('WAIT FOR THE ONE YOU SEE', ['Tap the plane.', 'Press [WATCH]. The key is lit while it is on the list.']),
      steps('A DARK ROOM', ['The gear, VIEW, NIGHT.', 'Tap its key till it says 10%, 5% or 2%.', 'From dusk till dawn the radar is that dim, by day it is as before.', 'LED, BRIGHTNESS: LOW.']),
      steps('KILOMETRES, METRES, DEGREES', ['The gear, UNITS.', 'Tap the key of the row till it says what you want.']),
      steps('OTHER COLOURS', ['On the desk tap the owl.', 'Tap one of the five colours.', 'A tap beside the card closes it.']),
      steps('RADAR AND WEATHER BY TURNS', ['The gear, VIEW.', 'WEATHER FOR: say 1 MIN. LOOK FOR: say 5 MIN.', 'Open RADAR or MAP and leave it. A touch starts the count again.']),
      steps('WILL IT RAIN', ['On the desk tap WEATHER.', 'Strokes inside the ring are the hours of rain or snow.', 'Tap the dial twice: how much, and till when.']),
    ], 11),
    cards([
      steps('WHAT STAR IS THAT', ['On the desk tap SKY.', 'Drag the sky till the side you look to is at the bottom.', 'Tap the star. The card says its name.']),
      steps('SHIPS OF A FAR PORT', ['The gear, DATA, SHIPS AT, [CHANGE].', 'Type a port, say Rotterdam, and press [FIND].', 'Open SHIPS.', 'Back to the sea at home: the same row, the key [HOME].']),
      steps('A GOOD WIFI CHANNEL', ['On the desk tap WIFI SCAN and wait a minute.', 'The panel says which is best: 1, 6 or 11.', 'Set this channel in your router, at 2.4 GHz.']),
      steps('WHERE THE WIFI IS STRONG', ['WIFI SCAN, [LIST], tap your network.', 'Press [FIND].', 'Walk with the radar on a power bank. WARMER is better.']),
      steps('ANOTHER WIFI', ['The gear, DATA, WIFI, [CHANGE].', 'Tap the network, type the password, [JOIN].', 'The old one is not forgotten. The radar joins whichever it finds.']),
      steps('ANOTHER HOME', ['The gear, DATA, HOME, [CHANGE].', 'Type a town, a postcode, or two numbers: 48.9 18.1', 'Press [FIND].']),
      steps('A NEW VERSION', ['Plug the radar into the computer, open fly.owlos.sk, [CONNECT A DEVICE].', 'If there is a newer one, the bar says so: press [UPDATE] there.', 'WiFi, home and settings stay.']),
      steps('IT HANGS UPSIDE DOWN', ['The gear, VIEW, SCREEN.', 'Tap the key: FLIPPED.']),
      steps('GIVE IT AWAY', ['Connect it to the site. On its dashboard choose BOARD.', 'In the line over the dashboard press [CHANGE IT], and pick the same board.', 'Tick Erase, press [FLASH]. Your WiFi password, your home and your key are gone from it.']),
      names('THE BUTTON BOOT, AT THE BACK', [['PRESSED', 'the next range on RADAR, MAP and SHIPS, the next page on WEATHER.'], ['HELD', 'back to the desk from anywhere.'], ['IN THE FIRST 8 SECONDS', 'on the 2.8\u2033 and the 3.2\u2033: another kind of screen.'], ['ON THE CROSSES', 'held: they go.']]),
    ], 11),
  ],
};

const wrong = {
  name: 'WHEN SOMETHING IS WRONG',
  large: true,
  sheets: [cards([
    names('THE SITE SEES NO PORT', [['', 'Many cables only charge. Take one that carries data.'], ['', 'USB-C at both ends may give the board no power at all. Take a cable with the wide plug at the computer.'], ['', 'On Windows the driver of the CH340 may be missing.']]),
    names('THE FIRMWARE DOES NOT GO IN', [['', 'Hold BOOT while you plug the cable in, let it go, and [FLASH] again.'], ['', 'Close other pages and programs that use the port.']]),
    names('WRONG COLOURS, A MIRROR, STRIPES', [['', 'The chapter THE SCREEN: press BOOT in the first seconds.']]),
    names('THE FINGER HITS BESIDE THE KEY', [['', 'The gear, VIEW, TOUCH, [ALIGN]. If you cannot get there: on the site, the plate SCREEN, [ALIGN].'], ['', 'On most of these screens one presses with a nail, one does not stroke.']]),
    names('IT RESTARTS WHEN THE SITE CONNECTS', [['', 'Normal for a port of this kind. The settings stay.']]),
    names('NO WIFI', [['', 'The radar hears 2.4 GHz only. Many routers have it under another name.'], ['', 'Is the password right? Press [SHOW] while you type it.'], ['', 'One or two bars: bring the radar nearer, and keep metal away from its aerial.']]),
    names('DEMO, AND IT WAS ALL RIGHT YESTERDAY', [['', 'The radar has lost your WiFi and shows made-up planes. Under DEMO it says why. When the network is back, so are the real ones.']]),
    names('NO PLANES', [['', 'Press BOOT: perhaps they are farther off.'], ['', 'The gear, RADAR: LOWEST and HIGHEST at ALL.'], ['', 'The gear, DATA, FREE SERVER: try the other one.'], ['', 'At night, far from big towns, the sky may simply be empty.']]),
    names('A PLANE I SEE IS NOT THERE', [['', 'It is shown when a volunteer\'s receiver hears it. Low planes, and planes without a transmitter, may be missing.']]),
    names('NO SHIPS', [['', 'Is there a sea or a big river near? If not: the gear, DATA, SHIPS AT.'], ['', 'NO ANSWER: the ships\' server is silent. The radar asks again by itself.']]),
    names('THE MAP IS NOT THERE, OR IN PIECES', [['', 'It comes over WiFi piece by piece. With a weak signal it takes a while.'], ['', 'On RADAR: the gear on the desk, VIEW, MAP is ON?']]),
    names('THE CLOCK IS WRONG', [['', 'The radar learns your time zone with the weather. Till then the time is UTC.']]),
    names('THE SCREEN IS DARK', [['', 'The gear, VIEW: BACKLIGHT and NIGHT.'], ['', 'Too dark to find the keys? Turn BACKLIGHT up on the site.']]),
    names('IT STANDS STILL', [['', 'Press RST. The settings stay.'], ['', 'It happens again? Tell us: github.com/KirinDenis/OWLOS-FLIGHT-RADAR, under Issues. Say which version it is and what was on the screen.']]),
  ], 11)],
};

module.exports = { how, wrong };
