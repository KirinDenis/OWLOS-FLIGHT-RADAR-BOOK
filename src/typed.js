// What is typed on the panel DATA, on the dark glass: real fields of the page, not of the panel's drawing
const { esc } = require('./sheet.js');
const { box } = require('./parts.js');

const ROWS = [['WIFI', 'OWL NEST'], ['PASSWORD', '••••••••••'], ['HOME', 'Trencin'], ['SHIPS AT', 'Rotterdam'], ['WATCH', 'OWL77H, OWL412, OW-HVY']];

// top: where the first field begins, step: from one to the next, keys: where the two keys begin, all in mm of the panel
module.exports = (rows = ROWS, top = 26, step = 12.83, keys = 90.2) => {
  const say = (x, y, text, size = 4.6) => `<text class="glass" x="${x}" y="${y}" font-size="${size}">${esc(text)}</text>`;
  return rows.map(([name, v], i) => say(20, top + 5.7 + step * i, name, 4) + box('line', 47.9, top + step * i, 92.1, 8.2, 0.8) + say(50.5, top + 5.7 + step * i, v)).join('')
    + box('line', 20, keys, 20.9, 7.8, 0.8) + say(25, keys + 5.3, 'SEND', 4.4) + box('line', 44.1, keys, 26.3, 7.8, 0.8) + say(49.4, keys + 5.3, 'FORGET', 4.4);
};
