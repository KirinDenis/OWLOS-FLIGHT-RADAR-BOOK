// The radar's site out of its own repository, with a pretend board on its cable: the drawings of the dashboards are made
// from their own models. It asks nobody outside. The repository lies beside this one, or where RADAR says.
const fs = require('fs');
const http = require('http');
const path = require('path');

const RADAR = process.env.RADAR ?? path.join(__dirname, '../../OWLOS-FLIGHT-RADAR');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.wasm': 'application/wasm', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.css': 'text/css', '.wav': 'audio/wav' };

// first of all on the page: nothing goes out, and nothing comes back by itself
const ALONE = `
  const ask = window.fetch;
  window.fetch = (what, how) => (new URL(what.url ?? what, location.href).origin === location.origin ? ask(what, how) : Promise.reject(new TypeError('nobody outside is asked')));
  navigator.sendBeacon = () => true;`;

// how the boards stand on the drawings, each by its number in tools/fakeserial.js
const BOARDS = {
  4: { range: 25, backlight: 0, night: 2, bl_pwm: 0, dim_pic: 1, tube_look: 1, tube_labels: 1, tube_lines: 1, tube_rings: 1, tube_beam: 1, tube_behind: 1, fl_lo: 0, fl_hi: 0 },
  0: { range: 25, up: 0, theme: 0, look: 0, map: 1, ground: 1, labels: 1, vectors: 1, beam_step: 0, clock: 1, block: 0, autopilot: 0, lost: 1, conflict: 1, type: 0, cards: 0, sweep: 0, beam_speed: 1, speed_unit: 0, frames: 0, fl_lo: 50, fl_hi: 0, led: 111, led_level: 1, led_hold: 0, led_near: 5, led_red: 4, led_screen: 1, alerts: 7, names: 1, backlight: 0, night: 2, backlights: 6, temp_unit: 0, pressure_unit: 0, wind_unit: 0, rain_unit: 0, wx_for: 1, look_for: 5, server: 0, touch: 1, screen: 1, screens: 3, flip: 0, ships_home: 1 },
};
// the round one has no light that dims and no LED, the paper none of the two and no colours
const ROUND = { ...BOARDS[0], led_level: undefined, led_red: undefined, backlight: undefined, night: undefined, backlights: undefined, screen: undefined, screens: undefined, ships_home: undefined };
const PAPER = { range: 25, up: 0, look: 0, map: 1, ground: 1, type: 0, fl_lo: 50, fl_hi: 0, alerts: 7, speed_unit: 0, temp_unit: 0, pressure_unit: 0, wind_unit: 0, rain_unit: 0, wx_for: 1, look_for: 5, server: 0, flip: 0, ships_home: 1 };
Object.assign(BOARDS, { 2: ROUND, 5: PAPER });
const onCable = (n) => `
  const b = fakePorts[${n}].b;
  b.version = '0.19';
  b.desk = true;
  b.app = 'RADAR';
  b.cfg = ${JSON.stringify(BOARDS[n])};`;

const read = (file) => fs.readFileSync(path.isAbsolute(file) ? file : path.join(RADAR, file));
const made = {
  '/version.json': () => JSON.stringify({ version: '0.19', stats: '' }),
  '/fw/versions.json': () => JSON.stringify({ beta: { version: '0.19', boards: ['wave7', 'ili9341', 'st7796', 'gc9a01', 'epd400'] }, versions: [] }),
  '/radar/versions.json': () => 'null',
  '/book.html': (n) => String(read('site/index.html')).replace('<script type="module" src="flow.js"></script>',
    `<script>${ALONE}</script><script src="/fakeserial.js"></script><script>${onCable(n)}</script><script type="module" src="flow.js"></script>`),
  '/flow.js': () => `${read('site/flow.js')}\nwindow.book = { boards, app, winOf };`,
  '/map/': () => String(read('site/map/index.html')).replace('<head>', `<head><script>${ALONE}</script>`),
  '/fakeserial.js': () => String(read('tools/fakeserial.js')).replace(/(const BOARDS = \[[^]*?)(\r?\n  \];)/, "$1\n    { mac: 'aa0000000006', build: 'epd400', theme: 0 },$2"),   // and the paper, its number 5
  '/lines.js': () => fs.readFileSync(path.join(__dirname, 'lines.js')),
  '/edges.js': () => fs.readFileSync(path.join(__dirname, 'edges.js')),
  '/vector.js': () => fs.readFileSync(path.join(__dirname, 'vector.js')),
  '/ink.js': () => fs.readFileSync(path.join(__dirname, '7in/ink.js')),
  '/twin.js': () => fs.readFileSync(path.join(__dirname, '7in/twin.js')),
  '/twin.html': () => '<!doctype html><meta charset="utf-8"><body style="margin:0;background:#888"><script src="/twin/twin9.js"></script><script type="module">import { Glass } from "/twin.js"; import { ink } from "/ink.js"; window.Glass = Glass; window.ink = ink;</script>',
};

function where(u) {
  if (u.startsWith('/twin/')) {
    return path.join(RADAR, 'web', u.slice(6));
  }
  if (u.startsWith('/rec/')) {
    return path.join(__dirname, 'out', u.slice(5));   // made by record.js
  }
  if (u.startsWith('/radar/')) {
    return path.join('web', u.slice(7));
  }
  if (u.startsWith('/tiles/')) {
    return path.join('tools/preview', u);
  }
  return u.startsWith('/shots/') ? u.slice(1) : path.join('site', u);
}

// board: the number of the one that is on the cable
module.exports = (port, board = 4) => new Promise((ready) => {
  const server = http.createServer((q, a) => {
    const u = decodeURIComponent(new URL(q.url, 'http://x').pathname);
    let body = null;
    try {
      body = made[u] ? made[u](board) : u.includes('..') ? null : read(where(u));
    } catch {
      body = null;                                     // not there: said as such
    }
    a.writeHead(body === null ? 404 : 200, { 'content-type': TYPES[path.extname(u)] ?? 'text/html', 'cache-control': 'no-store' });
    a.end(body ?? '');
  });
  server.listen(port, '127.0.0.1', () => ready(server));
});
