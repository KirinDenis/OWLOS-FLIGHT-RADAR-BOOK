// A screen of a small board as a drawing: screen(1, 'radar') is the 2.8" one's. What the radar paints point by point is not on
// its list and is drawn here: the rings of the scope, the weather's dial, the moon. Units: the screen's own points
const fs = require('fs');
const path = require('path');
const { strokes } = require('../strokes.js');
const { ring, path: line, box, at, ticks, wrap } = require('../7in/glass.js');
const W7 = require('../7in/windows.js');

const SIZE = { 1: [320, 240], 2: [480, 320] };
const paper = (x, y, w, h) => `<rect class="paper" x="${x}" y="${y}" width="${w}" height="${h}"/>`;

// the round picture of RADAR and SHIPS. beam: which way it looks now
function scope(b, beam, cx = SIZE[b][1] / 2 - 6) {
  const r = SIZE[b][1] / 2 - 12;
  const cy = SIZE[b][1] / 2;
  let s = ring('line', cx, cy, r) + ticks(cx, cy, r, 5, (a) => (a % 30 ? -2 : -5)) + ring('line', cx, cy, r - 20);
  s += [1, 2, 3].map((k) => ring('thin', cx, cy, (r - 20) * k / 4, '3 3')).join('');
  if (beam !== undefined) {
    for (let i = 0; i < 9; i++) {
      s += line(i ? 'thin' : 'line', `M${cx} ${cy}L${at(cx, cy, r - 20, beam - i * 4.5).join(' ')}`, i ? `${11 - i} ${2 + i * 1.7}` : '');
    }
  }
  return s;
}

/* the weather's dial. the loop is what the made-up forecast says, hour by hour: 0 the coldest, 1 the warmest */
const WARM = { 12: 0.85, 13: 0.875, 14: 0.925, 15: 0.975, 16: 1, 17: 0.99, 18: 0.96, 19: 0.925, 20: 0.85, 21: 0.725, 22: 0.6, 23: 0.45, 0: 0.275, 1: 0.15, 2: 0.06, 3: 0.01, 4: 0, 5: 0.025, 6: 0.1, 7: 0.2, 8: 0.34, 9: 0.5, 10: 0.675, 11: 0.8 };
function dial(b, cx) {
  const r = SIZE[b][1] / 2 - 12;
  const cy = SIZE[b][1] / 2;
  const [least, most] = [Math.floor(r * 0.3), r - 46];
  const p = Array.from({ length: 24 }, (_, i) => at(cx, cy, least + WARM[(12 + i) % 24] * (most - least), i * 15));
  const loop = p.map((q, i) => {
    const [a, c, d] = [p[(i + 23) % 24], p[(i + 1) % 24], p[(i + 2) % 24]];
    return `C${q[0] + (c[0] - a[0]) / 6} ${q[1] + (c[1] - a[1]) / 6} ${c[0] - (d[0] - q[0]) / 6} ${c[1] - (d[1] - q[1]) / 6} ${c[0]} ${c[1]}`;
  }).join('');
  let s = ring('line', cx, cy, r) + ring('line', cx, cy, r - 27) + line('edge', `M${p[0].join(' ')}${loop}Z`);
  for (const h of [7.7, 15.97]) {                      // the sun comes up, and goes down
    s += line('line', `M${at(cx, cy, r - 27, (h - 12) * 15).join(' ')}L${at(cx, cy, r, (h - 12) * 15).join(' ')}`);
  }
  for (let h = 16.2; h < 31.6; h += 0.36) {            // the night
    s += line('thin', `M${at(cx, cy, r - 26, (h - 12) * 15).join(' ')}L${at(cx, cy, r - 1, (h - 11.7) * 15).join(' ')}`);
  }
  return s + ring('line', cx, cy, Math.floor(r * 0.25));
}

const white = (q, c) => q[2] > 1.4 && Math.min(c >> 16, c >> 8 & 255, c & 255) > 50 && Math.max(c >> 16, c & 255) - Math.min(c >> 16, c & 255) < 90;
// the moon, lit from the left by that much
const moon = (x, y, r, lit) => paper(x - r - 1, y - r - 1, 2 * r + 2, 2 * r + 2) + ring('line white', x, y, r) + `<path class="solid" d="M${x} ${y - r}A${r} ${r} 0 0 1 ${x} ${y + r}A${r * Math.abs(1 - 2 * lit)} ${r} 0 0 ${lit > 0.5 ? 0 : 1} ${x} ${y - r}Z"/>`;

// the clouds of the dial: all of them one ring under the figures
function ringOfClouds(list) {
  const all = list.split('\n').map((l) => l.split(' ')).filter((p) => p[2] === 'disc' && white(p.slice(3).map(Number), Number(p[6]))).map((p) => `<circle cx="${p[3]}" cy="${p[4]}" r="${p[5]}"/>`).join('');
  return all.replaceAll('/>', ' class="edge"/>') + all.replaceAll('/>', ' class="paper"/>');
}

/* the weather's graphs: what the made-up forecast says, 14 hours back and a day ahead */
const AXES = { 1: { x: (i) => 43 + (i + 13) * 7.2, from: 24, pressure: (v) => 64.5 + (1024 - v) * 9.42, warmth: (v) => 99.8 - v * 7.125 }, 2: { x: (i) => 49 + (i + 13) * 11.42, from: 24, pressure: (v) => 68.5 + (1024 - v) * 15.75, warmth: (v) => 119.8 - v * 12.375 } };
const SAYS = { pressure: (i) => 1018 - 0.12 * i + 1.6 * Math.sin(i / 4), warmth: (i) => -1.5 - 3.5 * Math.cos((i - 1) / 24 * 2 * Math.PI + 2.6) + (i > 12 ? 0.8 * Math.min(1, i - 12) : 0) };
const graph = (b, what) => line('edge', 'M' + Array.from({ length: 145 }, (_, k) => k / 4 - 13.6).filter((i) => i <= 23).map((i) => `${AXES[b].x(i).toFixed(1)} ${AXES[b][what](SAYS[what](i)).toFixed(1)}`).join('L'));

// the pictures of WIFI SCAN are the 7" one's, smaller: the same six networks
const left = (b, mm, inside) => {
  const k = (SIZE[b][1] - 12) / 492;
  return `<g transform="translate(${b === 1 ? 2 : 2} ${b === 1 ? 6 : 8}) scale(${k.toFixed(4)})">${wrap(inside, mm / k)}</g>`;
};
const side = (b) => (call, q) => (call === 'poly' ? q[1] : q[0]) < SIZE[b][1] - 14 && !(call === 'line' && q[4] === 1 && (q[1] < 14 && q[3] < 30 || q[1] > SIZE[b][1] - 30));

const SKY = { pale: 0.1, card: (words) => /^[A-Z ]{3,}$/.test(words) && !/^(NOW|SUN|MOON|NEXT|LIST|NORTH UP)$/.test(words) };
const HOW = {
  'radar': (b) => ({ under: scope(b, 40) }),
  'radar-picked': (b) => ({ under: scope(b, 58) }),
  'demo': (b) => ({ under: scope(b, 273) }),
  'ships': (b) => ({ under: scope(b, 315) }),
  'ships-picked': (b) => ({ under: scope(b, 80) }),
  'map': (b) => ({ under: land(b) }),
  'map-picked': (b) => ({ under: land(b, SIZE[b][1] / 2 - 6) }),
  'weather': (b, mm, list) => ({ under: dial(b, SIZE[b][0] / 2) + ringOfClouds(list), skip: (call, q) => call === 'disc' && white(q, q[3]) && Math.hypot(q[0] - SIZE[b][0] / 2, q[1] - SIZE[b][1] / 2) > 50, cloud: white }),
  'weather-panel': (b, mm, list) => ({ under: dial(b, SIZE[b][1] / 2 - 6) + ringOfClouds(list), skip: (call, q) => call === 'disc' && white(q, q[3]) && Math.abs(Math.hypot(q[0] - SIZE[b][1] / 2 + 6, q[1] - SIZE[b][1] / 2) - SIZE[b][1] / 2 + 27) < 14, cloud: white }),
  'weather-2': (b) => ({ under: graph(b, 'pressure'), cloud: white }),
  'weather-3': (b) => ({ under: graph(b, 'warmth'), cloud: white }),
  'sky': () => SKY,
  'sky-moon': (b) => ({ ...SKY, over: moon(...{ 1: [274, 158.7, 26], 2: [394, 219, 34] }[b], 0.6) }),
  'sky-sun': () => SKY,
  'sky-picked': () => SKY,
  'scan': (b, mm) => ({ under: left(b, mm, W7.busy(mm, '')), skip: side(b) }),
  'scan-waves': (b, mm) => ({ under: left(b, mm, W7.waves()), skip: side(b) }),
  'scan-find': (b, mm) => ({ under: left(b, mm, W7.find(mm, '')), skip: side(b) }),
};
// the town and its roads, home in the middle, at the map's own scale
function land(b, cx = SIZE[b][0] / 2) {
  const k = { 1: 8.8, 2: 11.7 }[b] / 9.5;
  return `<g transform="translate(${cx} ${SIZE[b][1] / 2}) scale(${k.toFixed(3)}) translate(-247 -240)">${W7.land().replace(/font-size="(\d+)"/g, (_, n) => `font-size="${(n * 0.75 / k).toFixed(1)}"`)}</g>`;
}

let ids = 0;
// mm: how many of the screen's points a millimetre of the paper is. what: more for strokes(), the hands of this one picture
module.exports = function screen(b, name, mm, what = {}) {
  const list = fs.readFileSync(path.join(__dirname, 'pics', `${b}-${name}.txt`), 'utf8');
  const { W, H, svg } = strokes(list, { ...(HOW[name]?.(b, mm, list) ?? {}), ...what });
  const id = `glass${++ids}`;
  return `<clipPath id="${id}"><rect x="0" y="0" width="${W}" height="${H}"/></clipPath><g clip-path="url(#${id})">${svg}</g><rect class="line" x="-2" y="-2" width="${W + 4}" height="${H + 4}" rx="2"/>`;
};
Object.assign(module.exports, { SIZE, moon, paper, line, ring, box, scope, dial, white, ringOfClouds, says: SAYS });
