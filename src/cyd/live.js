// The board as the site shows it: its live screen larger than in life, a strip of the board on either side. In the panel's
// millimetres, 88 to 373 between the two plates
const { BOARDS, front } = require('./board.js');
const screen = require('./screen.js');

const K = 3.69;                                        // of the panel's to one of the board's
const SEEN = { ...BOARDS[28], w: 72.5, h: 45.1, in: 2.75, front: { frame: [6.6, 60.6], picture: [8.15, 0.95, 57.6, 43.2], notch: [67.6, 14, 16.6], eye: [67.9, 6.6], sockets: [10.4, 16.8] } };

// mm: how many of the panel's a millimetre of the paper is; name: which of the screens
module.exports = (mm, name = 'radar') => `<g transform="translate(98.6 -0.6) scale(${K})" style="--mm: ${(mm / K).toFixed(4)}px">${front(SEEN, screen(1, name, mm / K / 57.6 * 320), [320, 240])}</g>`;
