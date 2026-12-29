// The first page of the two books: the boards, or their dashboard
const cover = require('../the-cover.js');
const { figure } = require('../sheet.js');
const drawing = require('../drawing.js');
const live = require('./live.js');
const { BOARDS, front } = require('./board.js');
const { desk28, desk35 } = require('./glass.js');

const S = 0.84;
const [A, C] = [BOARDS[35], BOARDS[28]];
const X = 128 / S - 2 - C.w;                           // the small one ends where the column does
const boards = () => figure([-1.5, -1, 128 / S - 1.5, A.h + C.h + 8], S, front(A, desk35(960 / A.front.picture[2] / S), [960, 640])
  + `<g transform="translate(${X} ${A.h + 6})">${front(C, desk28(960 / C.front.picture[2] / S), [960, 720])}</g>`);
// the dashboard as it stands on the site, the plate of RADAR out
const D = 0.276;
const plate = (name, x, y, w, h) => drawing(__dirname, `pics/small-${name}.svg`, x - 1, y - 1, w + 2, h + 2);
const dashboard = () => figure([-1, -1, 462, 301], D, plate('says', 0, 0, 88, 165) + live(1 / D) + plate('hands', 373, 0, 88, 165) + plate('pick', 0, 165, 461, 25.7) + plate('radar', 0, 191, 461, 109));
const DRAWN = { boards, dashboard };

// drawn: boards or dashboard
module.exports = (name, text, drawn, parts) => cover(name, text, DRAWN[drawn](), parts);
