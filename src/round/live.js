// The board as the site shows it: its live glass, larger than in life, between the two plates that have a bite for it. In the
// panel's millimetres
const screen = require('./screen.js');
const { ring } = require('../parts.js');

const [X, Y, R] = [230.5, 82.5, 79];

// mm: how many of the panel's a millimetre of the paper is; name: which of the screens
module.exports = (mm, name = 'radar') => ring('edge white', X, Y, R + 3) + `<svg x="${X - R}" y="${Y - R}" width="${2 * R}" height="${2 * R}" viewBox="0 0 240 240" overflow="visible" style="--mm: ${(mm / R * 120).toFixed(4)}px">${screen(name, mm / R * 120)}</svg>`;
