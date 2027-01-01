// The first page of the two books: the three boards, or their dashboard
const cover = require('../the-cover.js');
const { figure } = require('../sheet.js');
const drawing = require('../drawing.js');
const live = require('./live.js');
const screen = require('./screen.js');
const { BOARDS } = require('./board.js');

// the CrowPanel over the other two
const S = 1.5;
const px = (k) => 240 / 32.4 / k;
const put = (x, y, k, inside) => `<g transform="translate(${x} ${y}) scale(${k})">${inside}</g>`;
const boards = () => figure([-42.6, -22, 42.6, 63], S, put(0, 0, 1, BOARDS.elecrow.front(screen('desk', px(S))))
  + put(-22.4, 43.4, 0.98, BOARDS.s012.front(screen('radar', px(S * 0.98)))) + put(21.8, 43.4, 0.98, BOARDS.waveshare.front(screen('weather', px(S * 0.98)))));
// the dashboard as it stands on the site, the plate of RADAR out
const D = 0.276;
const plate = (name, x, y, w, h) => drawing(__dirname, `pics/small-${name}.svg`, x - 1, y - 1, w + 2, h + 2);
const dashboard = () => figure([-1, -1, 462, 301], D, plate('says', 0, 0, 88, 165) + plate('left', 88, 0, 92, 165) + plate('right', 281, 0, 92, 165) + live(1 / D) + plate('hands', 373, 0, 88, 165) + plate('pick', 0, 165, 461, 25.7) + plate('radar', 0, 191, 461, 109));
const DRAWN = { boards, dashboard };

// drawn: boards or dashboard
module.exports = (name, text, drawn, parts) => cover(name, text, DRAWN[drawn](), parts);
