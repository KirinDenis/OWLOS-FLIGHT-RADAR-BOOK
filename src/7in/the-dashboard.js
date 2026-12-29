// The dashboard on the site: what is always there, and how a hand works it
const { esc, figure, mark, list, title, next } = require('../sheet.js');
const drawing = require('../drawing.js');
const { box, path, ring } = require('./board.js');
const { radar } = require('./glass.js');
const NEAR = require('./near.js');

/* --- sheet one: what is always there --- */

const S = 0.522;
const pic = (name, x, y, w, h) => drawing(__dirname, `pics/${name}.svg`, x - 1, y - 1, w + 2, h + 2);
const screen = box('line', 96.5, 2, 268, 161, 1.5) + box('edge', 92.5, 0, 276, 164.5, 5) + `<svg x="97" y="2.500" width="267" height="160" viewBox="0 0 800 480">${radar(800 / 267 / S)}</svg>`;
const keys = [56, 90, 124, 158, 192];
const all = figure([-15, -15, 476, 208], S, pic('says', 0, 0, 88, 165) + screen + pic('hands', 373, 0, 88, 165) + pic('pick', 0, 165, 461, 25.7)
  + box('line', 306, 171.3, 112, 13, 1.5) + `<text class="glass" x="310" y="179.500" font-size="4.6">Find a setting</text>`
  + mark(1, -9, 25.6, 'end', -7.5, 23, 23.5, 23) + mark(2, -9, 54, 'end', -7.5, 51.5, 5.5, 51.5) + mark(3, -9, 84.6, 'end', -7.5, 82, 6.2, 82) + mark(4, -9, 132, 'end', -7.5, 129.5, 14.5, 129.5)
  + mark(5, 230.5, -6.5, 'middle', 230.5, -5, 230.5, 10)
  + mark(6, 467.5, 38.6, 'start', 466.5, 36, 436, 36, 429, 40)
  + mark(7, 370.8, -6.5, 'middle', 370.8, -5, 370.8, 122, 380.4, 122) + mark(8, 467.5, 93.5, 'start', 466.5, 90.9, 432, 90.9, 419.8, 97) + mark(9, 467.5, 114.6, 'start', 466.5, 112, 456, 112) + mark(10, 467.5, 149.6, 'start', 466.5, 147, 457, 147)
  + mark(11, 22, 206, 'middle', 22, 199.5, 22, 188)
  + `<polyline class="lead" points="${keys[0]} 189.500 ${keys[0]} 194 ${keys[4]} 194 ${keys[4]} 189.5"/>` + mark(12, 124, 206, 'middle', 124, 199.5, 124, 194)
  + mark(13, 263, 206, 'middle', 263, 199.5, 263, 187) + mark(14, 362, 206, 'middle', 362, 199.5, 362, 184.3) + mark(15, 440, 206, 'middle', 440, 199.5, 440, 188));
const one = title('The live screen and what is always round it') + all + list([
  ['MASTER CAUTION', 'Blinks when any of the alerts under it lights up. Press it to say: I have seen it.'],
  ['ALERTS', 'SOS 7700: a plane round home sends 7500, 7600 or 7700. NO DATA: no WiFi or no answer. STORM: gusts from 75 km/h, or thunder. PRESSURE: 6 hPa in 12 hours. AIR: poor or worse. RADIATION: stays dark, nobody sends it.'],
  ['LAMPS', 'A plane you watch comes in range, takes off, lands. NEAR: any plane in the air close to home.'],
  ['WIFI', 'How well the board hears the network. The further right, the better.'],
  ['SCREEN', 'The board\'s own screen, live. A click here is a finger there.'],
  ['WINDOW', 'What the screen shows. Turn it, and the board goes there; touch the board, and the knob goes along.'],
  ['BACKLIGHT', 'How bright the screen is. Of the two lamps the one is lit that counts now.'],
  ['NIGHT', 'The same from dusk till dawn at home, never brighter than BACKLIGHT. OFF: as by day.'],
  ['DIMS BY', 'PICTURE darkens what is drawn: it works on any board. GPIO 6 turns down the light itself, for boards with a wire soldered there.'],
  ['CHECK GPIO 6', 'Lights up while the light is turned down by GPIO 6. Nothing changes on the board? There is no wire: put DIMS BY at PICTURE.'],
  ['THE WINDOW\'S KEY', 'Bears the name of the window on the screen and brings its settings back.'],
  ['THE BOARD\'S KEYS', 'What is one for all the windows: SCREEN, UNITS, ALARM, DATA, BOARD.'],
  ['PICKED', 'The plane or the ship you clicked, and the key to its instruments.'],
  ['FIND A SETTING', 'Type a word: the panel that has it comes out, and it is framed there.'],
  ['CLOSE', 'The settings go away, the board stays.'],
], 4);

/* --- sheet two: how a hand works it --- */

const D = 0.62;                                        // mm of the paper to one of the panel
const hands = [
  ['knob', 'KNOB', 'Click the word you want, or take the knob and turn it. A click at its side is one step that way.'],
  ['slider', 'SLIDER', 'Pull the handle, or click the place where it should stand.'],
  ['toggle', 'TOGGLE', 'Click its top, its middle or its foot: the lever goes there, and the lamp beside the word lights.'],
  ['rocker', 'ROCKER', 'Press the half you want. The half that is lit is the one that holds.'],
  ['ring', 'COMPASS RING', 'Turn the knob under it, or take the ring itself. Press the knob: north is up again.'],
  ['breaker', 'BREAKER', 'Press it in, press it out. The lamp over it is lit while it is on.'],
  ['wheels', 'WHEEL', 'Pull it up or down: the figures roll. A click on its upper or lower half is one step.'],
  ['units', 'UNITS', 'Each click is the next one: kilometres, nautical miles, miles.'],
  ['key', 'KEY', 'Brings its panel out below, and is lit while the panel is there.'],
  ['guard', 'COVER', 'Over what is not to be pressed by accident. Lift it first, then throw the switch.'],
];
const cards = (list_, from, high) => `<div class="near">${list_.map(([n, name, text], i) => { const [x0, y0, x1, y1] = NEAR[n][1]; const [w, h] = [x1 - x0, y1 - y0]; return `<figure><div class="hold" style="height:${high}mm"><svg viewBox="0 0 ${w} ${h}" style="width:${(w * D).toFixed(1)}mm;height:${(h * D).toFixed(1)}mm">${drawing(__dirname, `pics/near-${n}.svg`, 0, 0, w, h)}</svg></div><figcaption><b>${from + i}&ensp;${name}</b><br>${esc(text)}</figcaption></figure>`; }).join('')}</div>`;

// the line over the panel: the board's name, how the panel looks
const bar = figure([0, -10, 461, 22], S, (() => {
  const say = (x, y, size, text, side = 'start') => `<text class="glass" x="${x}" y="${y}" font-size="${size}" text-anchor="${side}">${esc(text)}</text>`;
  let s = say(0, 11, 6.4, '7" Waveshare Touch-LCD-7') + ring('solid', 103, 8.8, 1.6) + box('line', 108, 4, 17, 9.4, 1.6) + say(116.5, 10.6, 5.2, 'LIVE', 'middle') + say(130, 10.6, 5.2, 'WIFI / ADSB.LOL / 12 PLANES');
  [308, 319, 330, 341].forEach((x, i) => { s += box(i ? 'line' : 'edge', x, 4.4, 8.6, 8.6, 1.6) + path('thin', Array.from({ length: 1 + i * 2 }, (_, k) => `M${x + 1} ${5.6 + (k + 1) * 6.4 / (2 + i * 2)}h6.6`).join('')); });
  s += box('line', 355, 3.6, 24, 10.2, 1.6) + say(367, 10.6, 5, 'NIGHT', 'middle') + box('line', 382, 3.6, 24, 10.2, 1.6) + say(394, 10.6, 5, 'SOUND', 'middle') + box('line', 409, 3.6, 31, 10.2, 1.6) + say(424.5, 10.6, 5, '2 ACROSS', 'middle');
  s += path('line', 'M0 20H461') + mark('A', 116.5, -4.6, 'middle', 116.5, -3, 116.5, 4) + mark('B', 328.8, -4.6, 'middle', 328.8, -3, 328.8, 1.4) + `<polyline class="lead" points="308 3 308 1.400 349.6 1.4 349.6 3"/>` + mark('C', 367, -4.6, 'middle', 367, -3, 367, 3.6) + mark('D', 394, -4.6, 'middle', 394, -3, 394, 3.6) + mark('E', 424.5, -4.6, 'middle', 424.5, -3, 424.5, 3.6);
  return s;
})());
const letters = (items, cols) => `<ol style="columns: ${cols}">${items.map(([n, name, text]) => `<li><i>${n}</i><div><b>${name}</b> ${esc(text)}</div></li>`).join('')}</ol>`;
const two = title('How a hand works them') + cards(hands.slice(0, 5), 1, 56) + cards(hands.slice(5), 6, 32)
  + next('The line over the panel') + bar + letters([
    ['A', 'LIVE', 'The board is on the cable: what you turn here, it does at once.'],
    ['B', 'FOUR COLOURS', 'Blue, teal, grey, brown. How the panel looks is yours: the board does not change.'],
    ['C', 'NIGHT', 'The panel in the dark, its letters lit.'],
    ['D', 'SOUND', 'The clicks of the switches.'],
    ['E', '2 ACROSS', 'Two open boards side by side, for a wide screen.'],
    ['', 'WHAT IS IT?', 'Let the mouse rest on anything here: a card says what it does.'],
    ['', 'ITS WHEEL', 'The mouse\'s own wheel turns what you clicked last.'],
    ['', 'NO MOUSE', 'Tab comes to a plate, left and right go from thing to thing, up and down turn it, Enter presses.'],
  ], 3);

module.exports = {
  name: 'THE DASHBOARD',
  sheets: [one, two],
  more: '.near { margin-top: 2mm; } .near figure { width: 48mm; } .near figcaption { height: 15.500mm; }',
};
