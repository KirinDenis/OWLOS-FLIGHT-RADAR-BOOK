// The board as the site shows it: its live sheet, larger than in life, between the narrow plate of the printer and the one of its
// keys. In the panel's millimetres
const screen = require('./screen.js');
const { box } = require('../parts.js');

const [X, Y, W, H] = [121.6, 1.4, 217.8, 162.2];

// mm: how many of the panel's a millimetre of the paper is; name: which of the screens
module.exports = (mm, name = 'radar') => box('edge white', X, Y, W, H) + `<svg x="${X + 0.8}" y="${Y}" width="${W - 1.6}" height="${H}" viewBox="0 0 400 300" overflow="visible" style="--mm: ${(mm / W * 400).toFixed(4)}px">${screen(name, mm / W * 400)}</svg>`;
