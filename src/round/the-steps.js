// How to do a thing, step by step; and what to do when something is wrong
const { steps, names, cards } = require('../sheet.js');

const how = {
  name: 'STEP BY STEP',
  large: true,
  sheets: [
    cards([
      steps('FOLLOW ONE PLANE', ['On the desk tap RADAR.', 'Tap the plane. Its card comes.', 'Another one? Tap the card: the next nearest.', 'Enough? Tap an empty spot.']),
      steps('SEE FARTHER, SEE NEARER', ['Drag inside the circle: towards home for farther, away from it for nearer.', 'Or press BOOT at the back: 5, 10, 25, 50, 100, 200.', 'Too many planes? The gear, VIEW, LOWEST: the low ones go.']),
      steps('TURN THE RADAR TO YOUR WINDOW', ['Put a finger on the rim and drag it round.', 'What you see out of the window is now at the top.', 'Back to north: drag the N up, it snaps in place.']),
      steps('FROM ONE WINDOW TO ANOTHER', ['Tap an empty spot: the row of keys comes.', 'The second key says RADAR, MAP, CLASSIC or WEATHER. Tap it for the next.', 'Or the little house: the desk, and all of them are there.']),
      steps('BE TOLD WHEN A PLANE COMES', ['Connect the radar to the site: fly.owlos.sk, [CONNECT A DEVICE].', '[SETTINGS], then the key [DATA].', 'In the line WATCH type its callsign, like EZY12AB, or its registration, like G-EUPT. Several with commas between them.', '[SEND]. It comes: the radar picks it by itself, and the rim is green.']),
      steps('KILOMETRES, METRES, DEGREES', ['The gear, VIEW.', 'Drag the rows up till you see DISTANCE, ALTITUDE, SPEED and those of the weather.', 'Tap the key of the row till it says what you want.']),
      steps('OTHER COLOURS', ['On the desk tap the owl.', 'Tap one of the five colours.', 'A tap beside them closes the card.']),
      steps('RADAR AND WEATHER BY TURNS', ['The gear, VIEW.', 'WEATHER FOR: say 1 MIN. LOOK FOR: say 5 MIN.', 'Open RADAR or MAP and leave it. A touch starts the count again.']),
      steps('WILL IT RAIN', ['On the desk tap WEATHER.', 'Strokes inside the ring are the hours of rain or snow.', 'Tap twice: from when, and how much.']),
    ], 11),
    cards([
      steps('WHAT STAR IS THAT', ['On the desk tap SKY.', 'Drag the sky till the side you look to is at the bottom.', 'Tap the star. The card says its name.']),
      steps('WHEN DOES THE SUN SET', ['On the desk tap SKY, then an empty spot.', 'Tap [SUN].']),
      steps('ANOTHER WIFI', ['Connect the radar to the site, [SETTINGS], [DATA].', 'Type the name of the network and its password, [SEND].', 'The old one is not forgotten. The radar joins whichever it finds.']),
      steps('ANOTHER HOME', ['Connect the radar to the site, [SETTINGS], [DATA].', 'In the line HOME type a town, a postcode, or two numbers: 48.9 18.1', '[SEND].']),
      steps('A NEW VERSION', ['Plug the radar into the computer, open fly.owlos.sk, [CONNECT A DEVICE].', 'If there is a newer one, the bar says so: press [UPDATE] there.', 'WiFi, home and settings stay.']),
      steps('IT STANDS ON ITS HEAD', ['The gear, VIEW, SCREEN.', 'Tap the key: FLIPPED.']),
      steps('GIVE IT AWAY', ['Connect it to the site. On its dashboard choose BOARD.', 'In the line over the dashboard press [CHANGE IT], and pick the same board.', 'Tick Erase, press [FLASH]. Your WiFi password, your home and your key are gone from it.']),
      names('THE BUTTON BOOT, AT THE BACK', [['PRESSED', 'the next range on RADAR and MAP, the next page on WEATHER.'], ['HELD', 'back to the desk from anywhere.'], ['ON THE CROSSES', 'they go, without being done.']]),
      names('AS A CLOCK ON THE SHELF', [['', 'Leave it on the desk. At the top is the time, at the right how warm it is, at the left how many planes there are. The owl looks about, and the sun and the moon go round it once a day.']]),
    ], 11),
  ],
};

const wrong = {
  name: 'WHEN SOMETHING IS WRONG',
  large: true,
  sheets: [cards([
    names('THE SITE SEES NO PORT', [['', 'Many cables only charge. Take one that carries data.'], ['', 'USB-C at both ends may give the board no power at all. Take a cable with the wide plug at the computer.'], ['', 'On Windows the driver of the CH340 may be missing.']]),
    names('THE FIRMWARE DOES NOT GO IN', [['', 'Hold BOOT while you plug the cable in, let it go, and [FLASH] again.'], ['', 'Close other pages and programs that use the port.']]),
    names('THE GLASS STAYS BLACK', [['', 'Was it the right one of the three? The chapter THE BOARD tells them apart by their backs. Flash it again as the other.']]),
    names('THE FINGER HITS BESIDE THE KEY', [['', 'The gear, VIEW, the last row, TOUCH, [ALIGN]. If you cannot get there: on the site, the panel SCREEN, [ALIGN].']]),
    names('IT RESTARTS WHEN THE SITE CONNECTS', [['', 'Normal for a port of this kind. The settings stay.']]),
    names('NO WIFI', [['', 'The radar hears 2.4 GHz only. Many routers have it under another name.'], ['', 'Is the password right? Type it once more on the site.'], ['', 'One or two bars: bring the radar nearer, and keep metal away from its aerial.'], ['', 'The 2424S012C has a socket for an aerial. Is one in it?']]),
    names('DEMO, AND IT WAS ALL RIGHT YESTERDAY', [['', 'The radar has lost your WiFi and shows made-up planes. Under DEMO it says why. When the network is back, so are the real ones.']]),
    names('NO PLANES', [['', 'Press BOOT: perhaps they are farther off.'], ['', 'The gear, VIEW: LOWEST and HIGHEST at ALL.'], ['', 'The gear, DATA, FREE SERVER: try the other one.'], ['', 'At night, far from big towns, the sky may simply be empty.']]),
    names('A PLANE I SEE IS NOT THERE', [['', 'It is shown when a volunteer\'s receiver hears it. Low planes, and planes without a transmitter, may be missing.']]),
    names('THE MAP IS NOT THERE, OR IN PIECES', [['', 'It comes over WiFi piece by piece. With a weak signal it takes a while.'], ['', 'On RADAR: the gear, VIEW, MAP is ON?']]),
    names('THE CLOCK IS WRONG', [['', 'The radar learns your time zone with the weather. Till then the time is UTC.']]),
    names('THE GLASS IS DARK', [['', 'On the two boards whose light dims: BACKLIGHT and NIGHT under the gear, VIEW, or on the site.']]),
    names('IT STANDS STILL', [['', 'Press RESET. The settings stay.'], ['', 'It happens again? Tell us: github.com/KirinDenis/OWLOS-FLIGHT-RADAR, under Issues. Say which version it is and what was on the glass.']]),
  ], 11)],
};

module.exports = { how, wrong };
