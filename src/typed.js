// What is typed on the panel DATA, on the dark glass: real fields of the page, not of the panel's drawing
const { esc } = require('./sheet.js');
const { box } = require('./parts.js');

module.exports = () => {
  const say = (x, y, text, size = 4.6) => `<text class="glass" x="${x}" y="${y}" font-size="${size}">${esc(text)}</text>`;
  const rows = [['WIFI', 'OWL NEST'], ['PASSWORD', '••••••••••'], ['HOME', 'Trencin'], ['SHIPS AT', 'Rotterdam'], ['WATCH', 'OWL77H, OWL412, OW-HVY']];
  return rows.map(([name, v], i) => say(20, 31.7 + 12.83 * i, name, 4) + box('line', 47.9, 26 + 12.83 * i, 92.1, 8.2, 0.8) + say(50.5, 31.7 + 12.83 * i, v)).join('')
    + box('line', 20, 90.2, 20.9, 7.8, 0.8) + say(25, 95.5, 'SEND', 4.4) + box('line', 44.1, 90.2, 26.3, 7.8, 0.8) + say(49.4, 95.5, 'FORGET', 4.4);
};
