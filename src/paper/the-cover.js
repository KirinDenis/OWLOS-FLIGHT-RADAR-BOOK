// The first page of the two books: the board, or its dashboard
const cover = require('../the-cover.js');
const { figure } = require('../sheet.js');
const live = require('./live.js');
const screen = require('./screen.js');
const drawing = require('../drawing.js');
const { front, W, H, P } = require('./board.js');

const S = 1.13;                                        // mm of the paper to one of the board
const board = () => figure([-1, -1, W + 4, H + 1], S, front(screen('radar', 400 / P.w / S), 400 / P.w / S));
// the dashboard as it stands on the site, the plate of RADAR out. mm: of the paper to one of the panel; name: what is on the glass
const plates = (mm, name = 'radar') => {
  const plate = (n, x, y, w, h) => drawing(__dirname, `pics/small-${n}.svg`, x - 1, y - 1, w + 2, h + 2);
  return plate('says', 0, 0, 88, 165) + plate('print', 88, 0, 32.6, 165) + plate('own', 340.4, 0, 32.6, 165) + live(1 / mm, name) + plate('hands', 373, 0, 88, 165) + plate('pick', 0, 165, 461, 25.7) + plate('radar', 0, 191, 461, 109);
};
const dashboard = (mm, name, more = '', frame = [-1, -1, 462, 301]) => figure(frame, mm, plates(mm, name) + more);
const DRAWN = { board, dashboard: () => dashboard(0.276) };

// drawn: board or dashboard
module.exports = (name, text, drawn, parts) => cover(name, text, DRAWN[drawn](), parts);
module.exports.dashboard = dashboard;
module.exports.plates = plates;
