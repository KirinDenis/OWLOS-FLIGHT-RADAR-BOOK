// The paper's screens on a sheet: k millimetres to a point, and the marks round them
const { figure, mark } = require('../sheet.js');
const { box } = require('../parts.js');
const screen = require('./screen.js');

// numbers over, under, at the left and at the right; more points: a leader with a bend. bare: no room at the sides, for pictures
// that have none there
module.exports = (k, bare = false) => {
  const px = 1 / k;
  const [w, h] = [(bare ? -1.2 : 3.2) * px, 5.4 * px];  // room for a number at a side, over and under
  return {
    leaf: (name, marks = '') => figure([-w - 2 * px, -h, 400 + w + 2 * px, 300 + h], k, screen(name, px) + box('line', 0, 0, 400, 300) + marks),
    U: (n, x, y, ...p) => mark(n, x, -1.9 * px, 'middle', x, -1.4 * px, x, y, ...p),
    D: (n, x, y, ...p) => mark(n, x, 300 + 4.9 * px, 'middle', x, 300 + 1.8 * px, x, y, ...p),
    L: (n, y, x, ...p) => mark(n, -2 * px, y + 1.3 * px, 'end', -1.4 * px, y, x, y, ...p),
    R: (n, y, x, ...p) => mark(n, 400 + 2 * px, y + 1.3 * px, 'start', 400 + 1.4 * px, y, x, y, ...p),
  };
};
