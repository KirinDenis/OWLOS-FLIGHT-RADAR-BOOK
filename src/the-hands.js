// How a hand works a dashboard: its single controls drawn larger, and the line over the panel. One sheet, alike for all the boards
const { esc, figure, mark, title, next } = require('./sheet.js');
const drawing = require('./drawing.js');
const { box, path, ring } = require('./parts.js');

const S = 0.522;                                       // mm of the paper to one of the panel: the line over it
const D = 0.62;                                        // and the controls
const hands = [
  ['knob', 'KNOB', 'Click the word you want, or take the knob and turn it. A click at its side is one step that way.'],
  ['slider', 'SLIDER', 'Pull the handle, or click the place where it should stand.'],
  ['toggle', 'TOGGLE', 'Click its top, its middle or its foot: the lever goes there, and the lamp beside the word lights.'],
  ['rocker', 'ROCKER', 'Press the half you want. The half that is lit is the one that holds.'],
  ['ring', 'COMPASS RING', 'Turn the knob under it, or take the ring itself. Press the knob: north is up again.'],
  ['dial', 'THE BOARD\'S DIAL', 'Take it and turn it, each click is a step. A short click on it is a press, a long one holds it down.'],
  ['breaker', 'BREAKER', 'Press it in, press it out. The lamp over it is lit while it is on.'],
  ['wheels', 'WHEEL', 'Pull it up or down: the figures roll. A click on its upper or lower half is one step.'],
  ['units', 'UNITS', 'Each click is the next one: kilometres, nautical miles, miles.'],
  ['key', 'KEY', 'Brings its panel out below, and is lit while the panel is there.'],
  ['guard', 'COVER', 'Over what is not to be pressed by accident. Lift it first, then throw the switch.'],
];
const cards = (folder, NEAR, list_, from, high) => `<div class="near">${list_.map(([n, name, text], i) => { const [x0, y0, x1, y1] = NEAR[n][1]; const [w, h] = [x1 - x0, y1 - y0]; return `<figure><div class="hold" style="height:${high}mm"><svg viewBox="0 0 ${w} ${h}" style="width:${(w * D).toFixed(1)}mm;height:${(h * D).toFixed(1)}mm">${drawing(folder, `pics/near-${n}.svg`, 0, 0, w, h)}</svg></div><figcaption><b>${from + i}&ensp;${esc(name)}</b><br>${esc(text)}</figcaption></figure>`; }).join('')}</div>`;

// the line over the panel: the board's name, how the panel looks
const bar = (name) => figure([0, -10, 461, 22], S, (() => {
  const say = (x, y, size, text, side = 'start') => `<text class="glass" x="${x}" y="${y}" font-size="${size}" text-anchor="${side}">${esc(text)}</text>`;
  const live = 24.1 + 3.85 * name.length;              // right behind the name
  let s = say(0, 11, 6.4, name) + ring('solid', live - 13.5, 8.8, 1.6) + box('line', live - 8.5, 4, 17, 9.4, 1.6) + say(live, 10.6, 5.2, 'LIVE', 'middle') + say(live + 13.5, 10.6, 5.2, 'WIFI / ADSB.LOL / 12 PLANES');
  [308, 319, 330, 341].forEach((x, i) => { s += box(i ? 'line' : 'edge', x, 4.4, 8.6, 8.6, 1.6) + path('thin', Array.from({ length: 1 + i * 2 }, (_, k) => `M${x + 1} ${5.6 + (k + 1) * 6.4 / (2 + i * 2)}h6.6`).join('')); });
  s += box('line', 355, 3.6, 24, 10.2, 1.6) + say(367, 10.6, 5, 'NIGHT', 'middle') + box('line', 382, 3.6, 24, 10.2, 1.6) + say(394, 10.6, 5, 'SOUND', 'middle') + box('line', 409, 3.6, 31, 10.2, 1.6) + say(424.5, 10.6, 5, '2 ACROSS', 'middle');
  s += path('line', 'M0 20H461') + mark('A', live, -4.6, 'middle', live, -3, live, 4) + mark('B', 328.8, -4.6, 'middle', 328.8, -3, 328.8, 1.4) + `<polyline class="lead" points="308 3 308 1.400 349.6 1.4 349.6 3"/>` + mark('C', 367, -4.6, 'middle', 367, -3, 367, 3.6) + mark('D', 394, -4.6, 'middle', 394, -3, 394, 3.6) + mark('E', 424.5, -4.6, 'middle', 424.5, -3, 424.5, 3.6);
  return s;
})());
const letters = (items, cols) => `<ol style="columns: ${cols}">${items.map(([n, name, text]) => `<li><i>${n}</i><div><b>${name}</b> ${esc(text)}</div></li>`).join('')}</ol>`;
// folder: whose drawings; NEAR: which parts of the panel they are; name: the board's, as the site has it
// a dashboard without one of the controls has no drawing of it
module.exports = (folder, NEAR, name) => { const has = hands.filter(([n]) => NEAR[n]); const tall = has.findIndex(([n]) => n === 'breaker'); return title('How a hand works them') + cards(folder, NEAR, has.slice(0, tall), 1, 56) + cards(folder, NEAR, has.slice(tall), tall + 1, 32)
  + next('The line over the panel') + bar(name) + letters([
    ['A', 'LIVE', 'The board is on the cable: what you turn here, it does at once.'],
    ['B', 'FOUR COLOURS', 'Blue, teal, grey, brown. How the panel looks is yours: the board does not change.'],
    ['C', 'NIGHT', 'The panel in the dark, its letters lit.'],
    ['D', 'SOUND', 'The clicks of the switches.'],
    ['E', '2 ACROSS', 'Two open boards side by side, for a wide screen.'],
    ['', 'WHAT IS IT?', 'Let the mouse rest on anything here: a card says what it does.'],
    ['', 'ITS WHEEL', 'The mouse\'s own wheel turns what you clicked last.'],
    ['', 'NO MOUSE', 'Tab comes to a plate, left and right go from thing to thing, up and down turn it, Enter presses.'],
  ], 3); };
module.exports.more = '.near { margin-top: 2mm; } .near figure { width: 48mm; } .near figcaption { height: 15.500mm; }';
