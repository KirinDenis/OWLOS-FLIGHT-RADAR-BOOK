// The 7"'s windows whole, 800 by 480 points: the picture at the left drawn by hand or taken as ink (screens.js), the side
// taken, its keys drawn. The things on them are made up.
const drawing = require('../drawing.js');
const pages = require('./pages.js');
const { plane, say, ring, path: line, box, at, ticks, wrap } = require('./glass.js');

const [CX, CY, R] = [247, 240, 223];                   // the round picture
const image = (file, x, y, w, h) => drawing(__dirname, file, x, y, w, h);
const paper = (x, y, w, h) => `<rect class="paper" x="${x}" y="${y}" width="${w}" height="${h}"/>`;

/* --- the side: its page as taken, with the keys' edges and the marks under PAGE. page, of: which mark is lit, of how
 * many; mid: the same for the key in the middle; asks: SET's rows, how many keys on each --- */

const marks = (x, page, of) => Array.from({ length: of }, (_, i) => line(i + 1 === page ? 'edge' : 'thin', `M${x - of * 5 + 1.5 + i * 10} 451h7`)).join('');

const cloud = (x, y, k, cls = 'line white') => `<path class="${cls}" transform="translate(${x} ${y}) scale(${k})" style="stroke-width: calc(var(--mm) * ${(0.2 / k).toFixed(3)})" d="M-9 5C-13 5-13-1-9-1C-9-6-3-7-1-4C1-8 8-6 7-1C12-1 12 5 8 5Z"/>`;
const sun = (x, y, r, gap = 2.5, ray = 4) => ring('line white', x, y, r) + ticks(x, y, r + gap, 45, () => ray);
// lit: which part of it, 0 to 1, from the left when it wanes
const moon = (x, y, r, lit) => ring('line white', x, y, r) + `<path class="solid" d="M${x} ${y - r}A${r} ${r} 0 0 1 ${x} ${y + r}A${r * Math.abs(1 - 2 * lit)} ${r} 0 0 ${lit > 0.5 ? 0 : 1} ${x} ${y - r}Z"/>` + [[-0.5, -0.35, 0.2], [-0.42, 0.3, 0.15], [-0.15, -0.6, 0.1], [-0.68, 0.05, 0.08]].map(([a, b, c]) => ring('thin', x + a * r, y + b * r, c * r)).join('');
const drops = (x, y, snow) => [-9, 0, 9].map((d, i) => (snow ? ring('solid', x + d, y + (i === 1 ? 3 : 0), 2) : line('line', `M${x + d + 2} ${y - 4}l-4 9`))).join('');
const HAND = {
  ...require('./instruments.js'),
  'ships-3': pages.sizes,
  'sky-3': pages.tonight,
  'radar-4': () => paper(708, 86, 82, 80) + moon(752, 125.5, 36, 0.63),
  'sky-5': () => paper(704, 86, 88, 87) + moon(750, 130, 40.5, 0.6) + paper(524, 304, 262, 44) + moon(553, 326, 19, 0.5) + ring('solid', 622, 326, 19) + `<g transform="translate(1380 0) scale(-1 1)">${moon(690, 326, 19, 0.5)}</g>` + moon(757, 326, 19, 1)
    + paper(516, 373, 283, 21) + [[553, 'TOMORROW'], [622, 'IN 9 DAYS'], [690, 'IN 17 DAYS'], [757, 'IN 24 DAYS']].map(([x, w]) => say(x, 391, 10, w, 'middle')).join(''),
  'sky-4': () => paper(720, 98, 60, 56) + sun(749.5, 125.5, 15, 4, 6) + pages.daylight(),
  'sky-1': () => paper(706, 104, 86, 44) + `<ellipse class="line" cx="749" cy="125.5" rx="39" ry="6"/><ellipse class="thin" cx="749" cy="125.5" rx="30" ry="4"/>` + ring('line white', 749, 125.5, 16.5) + line('line', 'M710 125.5C714 134 784 134 788 125.5') + line('thin', 'M719 126.5C726 131 772 131 779 126.5'),
  'weather-1': () => paper(712, 90, 80, 64) + sun(740, 118, 11, 5, 6) + cloud(757, 140, 2),
  'weather-3': () => paper(520, 128, 52, 28) + paper(520, 202, 52, 30) + paper(520, 268, 52, 48) + paper(520, 340, 52, 27) + cloud(545, 144, 1.5) + cloud(545, 219, 1.5) + sun(545, 291, 8, 4, 5) + cloud(545, 357, 1.5),
};

function side(name, { page = 1, of = 5, mid = null, asks = [], done = false, tab = true } = {}) {
  let s = image(`pics/${name}.svg`, 514, 0, 286, 480) + (HAND[name]?.() ?? '');
  s += box('line', 728, 16, 64, 56, 5) + box('line', 520, 408, 60, 55, 5) + box('line', 590, 408, 132, 55, 5) + box(done ? 'edge' : 'line', 732, 408, 60, 55, 5) + marks(550, page, of);
  if (mid) {
    s += marks(656, ...mid);
  }
  asks.forEach((n, k) => {
    const y = 103 + k * 63;
    for (let i = 0; i < Math.abs(n); i++) {
      s += n === 1 ? box('line', 520, y, 272, 41, 5) : n === -1 ? box('line', 708, y, 84, 41, 5) : n === 4 ? box('line', 520 + i * 70, y, 62, 41, 5) : box('line', 520 + i * 94, y, 84, 41, 5);
    }
  });
  return s + (tab ? box('line', 494, 202, 18, 75, 5) + [231, 240, 249].map((y) => ring('solid', 503, y, 2.2)).join('') : '');
}

// the edge of the glass, round a whole screen or round a side alone
const edge = () => box('line', -7, -7, 814, 494, 9);
const alone = (name, mm, what) => wrap(side(name, { tab: false, ...what }) + box('thin', 508, -4, 296, 480, 9), mm);

const whole = (left, right, mm) => wrap(left + right, mm);
// the constellations' names, said again: the lines went through them
const NAMES = [['DRACO', 254.1, 100.2], ['CYGNUS', 362.7, 91.1], ['URSA MINOR', 242.5, 136.7], ['URSA MAJOR', 157.1, 164.0], ['CEPHEUS', 297.2, 161.6], ['CASSIOPEIA', 289.8, 183.9], ['LEO', 70.9, 172.3], ['ANDROMEDA', 322.9, 222.9], ['PEGASUS', 397.5, 227.0], ['PERSEUS', 260.7, 242.8], ['GEMINI', 167.9, 277.6], ['AURIGA', 218.5, 269.3], ['TAURUS', 240.0, 287.5], ['ARIES', 304.7, 305.0], ['PISCES', 359.4, 290.0], ['CETUS', 320.4, 341.4], ['ORION', 206.0, 330.7], ['CANIS MAJOR', 130.6, 391.2], ['ERIDANUS', 266.5, 388.7]];
const names = () => NAMES.map(([n, x, y]) => paper(x - n.length * 2.95 - 0.5, y - 7.8, n.length * 5.9 + 1, 8.8) + say(x, y, 10, n, 'middle')).join('');
const taken = (name, mm, right) => whole(image(`pics/${name}.svg`, 0, 0, 492, 480) + (name === 'sky' ? names() : ''), right, mm);
const round = () => ring('line', CX, CY, R) + ticks(CX, CY, R, 10, (a) => (a % 30 ? 4 : 10));
const compass = () => say(CX, 13, 14, 'N', 'middle') + say(CX, 479, 14, 'S', 'middle') + say(12, 245, 14, 'W', 'middle') + say(482, 245, 14, 'E', 'middle');

/* --- SHIPS --- */

function ships(mm, right) {
  const ship = (x, y, deg, k = 1) => `<path class="solid" transform="translate(${x} ${y}) rotate(${deg}) scale(${k})" d="M0-10L3.4-4V8H-3.4V-4Z"/>`;
  let s = round() + ring('thin', CX, CY, 188) + ring('thin', CX, CY, 94) + compass();
  s += paper(CX + 1, 44, 50, 17) + say(CX + 5, 57, 14, '10 NM') + paper(CX + 1, 138, 14, 17) + say(CX + 5, 151, 14, '5');
  for (let i = 0; i < 9; i++) {
    const [x, y] = at(CX, CY, R, 128 - i * 4.2);
    s += line(i ? 'thin' : 'line', `M${CX} ${CY}L${x} ${y}`, i ? `${13 - i} ${2 + i * 1.7}` : '');
  }
  const all = [[322, 400, 318, 1.5, 334, 396, 'OWL ATLANTIC', '11.4 KN'], [286, 116, 120, 1.5, 300, 110, 'OWL CROWN', ''], [160, 178, 40, 1, 174, 176, 'OWL TUG', '7.3 KN'], [196, 268, 271, 1.2, 66, 262, 'OWL TANGO', '6.1 KN'],
    [214, 214, 210, 1, 112, 218, 'OWL FERRY', '15.6 KN'], [286, 196, 30, 1, 302, 194, 'OWL FERRY', '15.1 KN'], [180, 392, 220, 0.8, 60, 388, 'OWL BREEZE', '5.2 KN'], [238, 336, 172, 1.3, 128, 330, 'OWL ORIENT', '']];
  for (const [x, y, d, k, tx, ty, a, b] of all) {
    const [ax, ay] = at(x, y, 13 * k, d);
    const [bx, by] = at(x, y, 13 * k + 16, d);
    s += (b ? line('thin', `M${ax} ${ay}L${bx} ${by}`) : '') + paper(tx - 2, ty - 12, a.length * 8.4 + 3, b ? 30 : 16) + ship(x, y, d, k) + say(tx, ty, 14, a) + say(tx, ty + 14, 14, b);
  }
  return whole(s, right, mm);
}

/* --- MAP: Trencin, the river and the roads --- */

// the land alone, home at 247 240, 9.5 points a kilometre
function land() {
  const town = (x, y, t, size = 13) => `<text class="silk" style="font-weight: 400" x="${x}" y="${y}" font-size="${size}">${t}</text>`;
  const river = 'M470 0C480 30 476 46 452 70S400 118 372 140S318 160 296 188S214 224 208 250S196 288 172 308S146 340 138 372S118 410 128 440S130 466 126 480';
  let s = `<path d="${river}" style="stroke-width: 6"/><path d="${river}" style="stroke-width: 4.6; stroke: #fff"/>`;
  s += line('edge', 'M492 52C470 60 448 96 420 116S352 150 326 178S246 208 230 240S208 296 186 318S160 352 152 384S146 440 148 480');
  s += line('thin', 'M0 96L52 118L96 104L150 132L226 128L300 160M0 372L58 340L110 352L138 372M230 244L300 286L372 336L398 416L440 480M300 286L330 214L326 178M372 336L434 306L492 318M92 480L104 430L138 372M326 178L352 90L340 0M58 340L44 280L0 246M226 128L214 60L236 0M398 416L320 436L262 480');
  s += line('line', 'M0 300C40 280 44 262 62 240S140 214 158 196S150 118 176 104S238 88 262 62S300 20 306 0', '9 3 2 3');
  s += town(222, 266, 'Trenčín', 16) + town(344, 196, 'Dubnica') + town(404, 404, 'Bánovce') + town(36, 398, 'Nové Mesto') + ring('line white', CX, CY, 6) + ring('solid', CX, CY, 2);
  return s;
}

function map(mm, right) {
  let s = land();
  s += ring('thin', CX, CY, 190, '3 4') + ring('thin', CX, CY, 95, '3 4') + paper(CX + 1, 42, 50, 17) + say(CX + 5, 55, 14, '20 KM') + paper(CX + 1, 137, 24, 17) + say(CX + 5, 150, 14, '10');
  for (const [x, y, d, a, b, tx, ty] of [[186, 44, 276, 'OWL733', '370 47', 66, 40], [104, 170, 350, 'OWL9J', '280 42', 118, 172], [420, 236, 130, 'OWL412', '240 40', 436, 232], [284, 320, 100, 'OWL310', '081 24', 298, 334], [372, 268, 70, 'OWL205', '067 28', 388, 286], [292, 398, 2, 'OWL77H', '390 49', 310, 408], [184, 392, 40, 'OWLG21', '046 05', 198, 424]]) {
    const [ax, ay] = at(x, y, 14, d);
    const [bx, by] = at(x, y, 42, d);
    s += line('line', `M${ax} ${ay}L${bx} ${by}`) + paper(tx - 2, ty - 12, 54, 30) + ring('paper', x, y, 11) + plane(x, y, d, 1.3) + say(tx, ty, 14, a) + say(tx, ty + 14, 14, b);
  }
  return whole(s + paper(4, 460, 134, 18) + say(8, 474, 14, '© OpenStreetMap'), right, mm);
}

/* --- WEATHER's dial: 24 hours round, noon on top --- */

const hour = (h) => (h - 12) * 15;

function dial(mm, right) {
  const warm = { 12: 140, 13: 142, 14: 146, 15: 150, 16: 152, 17: 151, 18: 149, 19: 146, 20: 140, 21: 130, 22: 120, 23: 108, 0: 94, 1: 84, 2: 77, 3: 73, 4: 72, 5: 74, 6: 80, 7: 88, 8: 99, 9: 112, 10: 126, 11: 136 };
  const p = Array.from({ length: 24 }, (_, i) => at(CX, CY, warm[(12 + i) % 24], i * 15));
  const loop = p.map((q, i) => {                       // a smooth line through the hours
    const [a, b, c] = [p[(i + 23) % 24], p[(i + 1) % 24], p[(i + 2) % 24]];
    return `C${q[0] + (b[0] - a[0]) / 6} ${q[1] + (b[1] - a[1]) / 6} ${b[0] - (c[0] - q[0]) / 6} ${b[1] - (c[1] - q[1]) / 6} ${b[0]} ${b[1]}`;
  }).join('');
  let s = ring('line', CX, CY, R) + ring('line', CX, CY, 181) + ticks(CX, CY, R, 15, (a) => (a % 45 ? 5 : 11));
  s += say(CX, 13, 14, '12', 'middle') + say(CX, 479, 14, '00', 'middle') + say(12, 245, 14, '06', 'middle') + say(482, 245, 14, '18', 'middle');
  for (const h of [7.7, 15.97]) {                      // the sun comes up, and goes down
    s += line('line', `M${at(CX, CY, 181, hour(h)).join(' ')}L${at(CX, CY, R, hour(h)).join(' ')}`);
  }
  for (let h = 16.2; h < 31.6; h += 0.36) {            // the night
    s += line('thin', `M${at(CX, CY, 183, hour(h)).join(' ')}L${at(CX, CY, R - 2, hour(h + 0.3)).join(' ')}`);
  }
  for (const h of [8.4, 9.4, 10.4, 11.5, 12.4, 14.7, 16.7, 17.9, 19, 20, 21.1, 22.1, 23.2, 0.3, 1.4, 2.4, 3.5, 4.5, 5.6, 6.7]) {
    s += cloud(...at(CX, CY, 202, hour(h)), h > 7.5 && h < 16 ? 1.15 : 1.5);
  }
  for (const h of [0.5, 1.5, 2.5, 3.5, 4.5, 5.5]) {    // snow or rain in that hour
    s += line('edge', `M${at(CX, CY, 158, hour(h)).join(' ')}L${at(CX, CY, 174, hour(h)).join(' ')}`);
  }
  s += line('edge', `M${p[0].join(' ')}${loop}Z`);
  for (const [h, t, out] of [[13, '1°', 14], [15, '2°', 16], [20, '−1°', 18], [23, '−1°', 18], [2, '−4°', 20], [5, '−3°', 22], [8.5, '−1°', 20]]) {
    const r = warm[Math.floor(h)];
    const [x, y] = at(CX, CY, r + out, hour(h));
    s += say(x, y + 5, 14, t, 'middle') + `<path class="solid" transform="translate(${at(CX, CY, r, hour(h)).join(' ')}) rotate(125)" d="M0-9L4 3H-4Z"/>`;
  }
  s += ring('line white', CX, CY, 54) + line('line', `M${at(CX, CY, 54, hour(13.43)).join(' ')}L${at(CX, CY, 190, hour(13.43)).join(' ')}`) + sun(...at(CX, CY, 201, hour(13.43)), 8);
  s += sun(CX - 8, CY - 34, 5) + cloud(CX + 2, CY - 28, 0.9) + say(CX, CY + 24, 48, '−2°', 'middle') + say(8, 474, 14, 'OPEN-METEO');
  return whole(s, right, mm);
}

/* --- WIFI SCAN: BUSY, the columns one row behind another --- */

const BUSY = [36, 24, 12, 17, 36, 48, 36, 18, 19, 43, 62, 43, 16];
function busy(mm, right) {
  let s = '';
  const [vx, vy] = [247, 70];                          // where the rows go
  const poly = (cls, ...q) => line(cls, `M${q.map((v) => v.map((n) => n.toFixed(1)).join(' ')).join('L')}Z`);
  for (let k = 7; k >= 0; k--) {
    const a = 1 / (1 + k * 0.13);
    const b = 1 / (1 + (k + 0.72) * 0.13);
    const put = (x, y, f) => [vx + (x - vx) * f, vy + (y - vy) * f];
    const order = Array.from({ length: 13 }, (_, i) => i).sort((i, j) => Math.abs(j - 6) - Math.abs(i - 6));   // from the ends to the middle
    for (const i of order) {
      const v = BUSY[i] * (k ? 0.86 + 0.2 * Math.sin(k * 2.1 + i * 1.7) : 1);
      const [x0, x1, top] = [25 + i * 35, 51 + i * 35, 432 - v * 2.9];
      const lit = 432 - v * 1.75;
      if (i !== 6) {
        const x = i < 6 ? x1 : x0;
        s += poly('thin white', put(x, 432, a), put(x, top, a), put(x, top, b), put(x, 432, b));
      }
      s += poly('thin white', put(x0, top, a), put(x1, top, a), put(x1, top, b), put(x0, top, b));
      s += poly(k ? 'thin white' : 'line white', put(x0, 432, a), put(x1, 432, a), put(x1, top, a), put(x0, top, a));
      if (!k) {
        for (let y = 426; y > lit; y -= 6) {           // what the board hears itself
          s += line('line', `M${x0 + 2.5} ${y}H${x1 - 2.5}`);
        }
        s += line('thin', `M${x0} ${lit}H${x1}`) + paper(x0 + 3, top - 17, 20, 15) + say((x0 + x1) / 2, top - 5, 14, String(BUSY[i]), 'middle');
      }
    }
  }
  s += Array.from({ length: 13 }, (_, i) => say(38 + i * 35, 456, 14, String(i + 1), 'middle')).join('');
  s += say(478, 24, 14, 'HOW BUSY, PERCENT', 'end') + [308, 432].map((x, i) => box('line', i ? 365 : 292, 35, 8, 8, 0)).join('') + line('line', 'M293.500 37.6h5M293.5 40.4h5') + say(306, 44, 14, 'HEARD') + say(378, 44, 14, 'ROUTERS SAY');
  return whole(s, right, mm);
}

/* --- WIFI SCAN: FIND, the last minute winding in to the network --- */

function find(mm, right) {
  const all = [];
  const n = 22;
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const deg = 90 + t * 235;                          // from before the light round behind it
    const r = 1 - 0.8 * t;
    const k = (1 - 0.62 * t) * 1.02;
    all.push([330 + 170 * r * Math.cos(deg * Math.PI / 180) - 62 * r, 250 + 150 * r * Math.sin(deg * Math.PI / 180), k, i]);
  }
  let s = '';
  for (const [x, y, k, i] of all.sort((a, b) => b[3] - a[3])) {
    const [w, h] = [50 * k, 200 * k * (0.92 + 0.08 * Math.cos(i * 1.3))];
    const y1 = y + 40 * k;
    s += box(i ? 'thin white' : 'line white', x - w / 2, y1 - h, w, h, 0) + line(i ? 'thin' : 'line', `M${x - w / 2} ${y1 - h}h${w}`);
    for (let q = y1 - 7 * k; q > y1 - h * 0.66; q -= 7 * k) {
      s += line(i ? 'thin' : 'line', `M${x - w / 2 + 2} ${q}h${w - 4}`);
    }
  }
  const [lx, ly] = [326, 196];
  s += ring('line white', lx, ly, 17) + ticks(lx, ly, 22, 22.5, (a) => (a % 45 ? 7 : 14));
  s += say(8, 60, 52, '−48') + say(104, 60, 14, 'DBM') + say(478, 32, 18, '− STEADY', 'end') + say(478, 56, 18, '~2 M', 'end') + paper(lx - 32, 134, 72, 17) + say(lx + 4, 147, 14, 'OWL NEST', 'middle') + say(26, 472, 14, 'THE LAST MINUTE') + say(268, 472, 14, 'NOW', 'middle');
  return whole(s, right, mm);
}

const graphs = (mm, right) => whole(pages.graphs(cloud, sun), right, mm);

module.exports = { waves: pages.waves, levels: pages.levels, graphs, side, taken, ships, map, land, dial, busy, find, ...require('./setup.js'), whole, alone, edge, image };
