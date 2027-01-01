// The panels under a dashboard's keys, one to a sheet: the drawing with a number over the name of each group of its controls, what
// the groups are, and some cards. And what stands at the same place on several boards' panels, told alike
const { figure, mark, list, names, cards, title } = require('./sheet.js');
const drawing = require('./drawing.js');

const [W, H] = [461, 109];
const at = (n, x) => mark(n, x, -7.500, 'middle', x, -5.6, x, 8.6);
const say = (head, ...lines) => names(head, lines.map((t) => ['', t]));

const WORDS = {
  RANGE: 'How far the radar sees. The little window beside the word is the unit: a click, and it is the next one, KM, NM, MI.',
  UP: 'What is at the top of the picture, 15 degrees a step. Turn the knob or the ring itself. Press the knob: north.',
  NAMED: '[LABELS] in: every one has its name beside it, out: only the one you picked. [CARDS] is the ground under the names: SOLID, easy to read, or CLEAR, and the map is seen through it.',
  TOWNS: '[NAMES] are the towns: SOFT, THIN or BOLD.',
  NEAREST: 'The planes in the air, the nearest first: who it is, what type, how high, how far from home. The letters fall over, as on an old airport\'s board.',
  COLOURS: 'One of five for the whole screen. The lamp of the one it has is lit. PHOSPHOR is what the board calls EMERALD.',
  FRAMES: 'The corners of the keys on the screen: GLOW or PLAIN.',
};

// folder: whose drawings
module.exports = (folder) => {
  // a panel and what is on it: groups [where its name begins, name, text]
  const fig = (name, groups, over = '') => figure([-12, -16, W + 12, H + 2], 0.545, drawing(folder, `pics/bay-${name}.svg`, -1, -1, W + 2, H + 2) + over
    + groups.map(([x], i) => (Array.isArray(x) ? mark(i + 1, -4.5, x[1] + 2.3, 'end', -3.5, x[1], x[0], x[1]) : at(i + 1, x + 4))).join(''));
  const panel = (name, words, groups, more, { cols = 3, size = 10.6, over } = {}) => title(words) + fig(name, groups, over) + list(groups.map(([, head, text]) => [head, text]), cols, 1, size) + cards(more, size);
  return { panel, say };
};

// a panel that is the same as another board's. all: that board's; says: [what stands there, what it is here]
module.exports.borrowed = (all, name, ...says) => {
  const c = all.find((s) => s.name === name);
  const sheets = c.sheets.map((s) => says.reduce((t, [was, is]) => {
    if (!t.includes(was)) {
      throw new Error(`${name}: not in the text: ${was}`);
    }
    return t.replace(was, () => is);
  }, s));
  return { ...c, sheets };
};
module.exports.WORDS = WORDS;
