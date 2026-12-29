// The first page of the two books: the board, or its dashboard
const { figure } = require('../sheet.js');
const cover = require('../the-cover.js');
const drawing = require('../drawing.js');
const { front, box } = require('./board.js');
const { desk, radar } = require('./glass.js');

const S = 0.66;
const board = () => figure([-1, -1, 194, 112], S, front(desk(800 / 154.88 / S)));
// the dashboard as it stands on the site, the plate of RADAR out
const D = 0.276;
const plate = (name, x, y, w, h) => drawing(__dirname, `pics/small-${name}.svg`, x - 1, y - 1, w + 2, h + 2);
const dashboard = () => figure([-1, -1, 462, 301], D, plate('says', 0, 0, 88, 165) + box('line', 92.5, 0, 276, 164.5, 4)
  + `<svg x="97" y="2.5" width="267" height="160" viewBox="0 0 800 480">${radar(800 / 267 / 0.522)}</svg>`
  + plate('hands', 373, 0, 88, 165) + plate('pick', 0, 165, 461, 25.7) + plate('radar', 0, 191, 461, 109));
const DRAWN = { board, dashboard };

// drawn: board or dashboard
module.exports = (name, text, drawn, parts) => cover(name, text, DRAWN[drawn](), parts);
