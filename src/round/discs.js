// The round screens on a sheet: k millimetres to a point, and the marks round the glass
const { figure, mark } = require('../sheet.js');
const screen = require('./screen.js');

// numbers over, under, at the left and at the right; more points: a leader with a bend
module.exports = (k) => {
  const px = 1 / k;
  return {
    disc: (name, marks = '') => figure([-19, -15, 259, 258], k, screen(name, px) + marks),
    U: (n, x, y, ...p) => mark(n, x, -4 - 1.6 * px, 'middle', x, -3 - px, x, y, ...p),
    D: (n, x, y, ...p) => mark(n, x, 245 + 3.4 * px, 'middle', x, 242 + px, x, y, ...p),
    L: (n, y, x, ...p) => mark(n, -4 - px, y + 1.3 * px, 'end', -3 - px * 0.5, y, x, y, ...p),
    R: (n, y, x, ...p) => mark(n, 244 + px, y + 1.3 * px, 'start', 243 + px * 0.5, y, x, y, ...p),
  };
};
