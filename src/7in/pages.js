// Pages of the 7" whose pictures are bars, waves and curves, drawn as lines at the screen's own places: 800 by 480 points.
// The shapes and the scales are the radar's own; the ships, the networks and the weather are made up.
const { say, ring, path, box } = require('./glass.js');

const [L, R] = [520, 792];                             // the side's edges
const paper = (x, y, w, h) => `<rect class="paper" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
const n2 = (v) => +v.toFixed(2);
const poly = (cls, q, shut = true) => path(cls, `M${q.map((p) => p.map(n2).join(' ')).join('L')}${shut ? 'Z' : ''}`);
const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
// a smooth line through points
const smooth = (cls, p) => path(cls, `M${p[0].map(n2).join(' ')}${p.slice(1).map((b, i) => {
  const [a, z, c] = [p[i], p[i - 1] ?? p[i], p[i + 2] ?? b];
  return `C${[a[0] + (b[0] - z[0]) / 6, a[1] + (b[1] - z[1]) / 6, b[0] - (c[0] - a[0]) / 6, b[1] - (c[1] - a[1]) / 6, ...b].map(n2).join(' ')}`;
}).join('')}`);

/* --- SHIPS, page 3: the ships from the side, all to one ruler --- */

// the outline over the water from the stern to the bow, in lengths of the ship
const LINER = [[0, 0.06], [0.06, 0.06], [0.06, 0.13], [0.24, 0.13], [0.24, 0.19], [0.32, 0.19], [0.32, 0.15], [0.76, 0.15], [0.8, 0.1], [0.86, 0.1], [0.88, 0.06], [1, 0.075]];
const BOX = [[0, 0.05], [0.05, 0.05], [0.05, 0.085], [0.17, 0.085], [0.17, 0.13], [0.23, 0.13], [0.23, 0.16], [0.28, 0.16], [0.28, 0.09], [0.9, 0.09], [0.9, 0.045], [1, 0.06]];
const TUG = [[0, 0.06], [0.42, 0.07], [0.42, 0.19], [0.5, 0.19], [0.5, 0.31], [0.53, 0.31], [0.53, 0.27], [0.68, 0.27], [0.7, 0.17], [0.78, 0.17], [0.78, 0.11], [1, 0.15]];

function sizes() {
  let s = '';
  [[LINER, 330], [LINER, 300], [BOX, 294], [BOX, 229], [TUG, 31]].forEach(([shape, metres], k) => {
    const water = 112 + 54 * k + 46;
    const w = metres * 0.68;
    const tall = Math.min(w, 27 / Math.max(...shape.map((q) => q[1])));
    s += paper(518, water - 28, 276, k === 4 ? 41 : 38) + path('thin', `M${n2(L + w)} ${water}H${R}`);
    s += box('thin', n2(L + w * 0.015), water, n2(w * 0.97), 5, 0) + poly(k === 4 ? 'solid' : 'line white', [[L, water], ...shape.map(([u, h]) => [L + u * w, water - h * tall]), [L + w, water]]);
    if (shape === LINER) {                             // its rows of windows
      s += [0.075, 0.11].map((h) => path('line', `M${n2(L + 0.1 * w)} ${n2(water - h * tall)}H${n2(L + 0.74 * w)}`, '1.6 2.4')).join('');
    } else if (shape === BOX) {                        // the boxes on its deck
      const n = Math.round(0.62 * w / 7);
      s += many(n - 1, (i) => path('thin', `M${n2(L + (0.28 + 0.62 * (i + 1) / n) * w)} ${n2(water - 0.09 * tall)}V${n2(water - 0.045 * tall)}`)) + path('thin', `M${n2(L + 0.28 * w)} ${n2(water - 0.045 * tall)}H${n2(L + 0.9 * w)}`);
    }
  });
  return s + path('line', `M${L} 386H${R}`) + many(11, (k) => path('line', `M${n2(L + 27.2 * k)} 386v${k % 5 ? -4 : -8}`));
}

/* --- SKY, page 3: who is up tonight. from 15 to 9 o'clock --- */

function tonight() {
  const x = (h) => n2(L + (h - 15) * 272 / 18);
  let s = '';
  [[[23.17, 33]], [[15, 15.6], [31.8, 33]], [[27.68, 33]], [[21.24, 33]], [[20.1, 33]], [[15, 23.95]]].forEach((up, k) => {
    const y = 144 + 38 * k;
    s += paper(518, y - 4, 276, 15) + box('thin', L, y, R - L, 7, 0) + up.map(([a, b]) => `<rect class="solid" x="${x(a)}" y="${y}" width="${n2(x(b) - x(a))}" height="7"/>`).join('');
    s += paper(x(21.5) - 3, y - 4, 6, 15) + path('edge', `M${x(21.5)} ${y - 3}v13`);
  });
  return s + paper(518, 350, 276, 9) + many(19, (i) => path((15 + i) % 6 ? 'thin' : 'line', `M${x(15 + i)} 352v${(15 + i) % 6 ? 3 : 6}`));
}

/* --- SKY, page 4: the day from midnight to midnight, the night of it in lines --- */

function daylight() {
  const x = (h) => n2(L + h * 272 / 24);
  let s = paper(518, 277, 276, 38) + box('line', L, 284, R - L, 24, 0);
  for (let h = 0.25; h < 24; h += 0.25) {
    s += h > 7.68 && h < 15.97 ? '' : path('thin', `M${x(h)} 284v24`);
  }
  s += [7.68, 15.97].map((h) => path('line', `M${x(h)} 284v24`)).join('') + [6, 12, 18].map((h) => path('line', `M${x(h)} 308v5`)).join('');
  return s + paper(x(21.5) - 3, 278, 6, 36) + path('edge', `M${x(21.5)} 279v34`);
}

/* --- WIFI SCAN: WAVES, each network over its channel, one behind another --- */

function waves() {
  const depth = (z) => 1 / (1 + 0.04 * z);
  const floor = (s) => 14.4 + 415.1 * s;
  const x = (ch, s) => 247.7 + (ch - 7) * 29.6 * s;
  const db = (s) => 321.6 * s / 56;                    // from -96 to -40
  const wall = depth(16.5);
  let s = say(478, 24, 14, '2.4 GHZ, HOW LOUD', 'end') + path('line', `M22 ${n2(floor(wall))}H474M22 429.5H474`);
  for (let v = -40; v >= -90; v -= 10) {
    const y = n2(floor(wall) - (v + 96) * db(wall));
    s += say(22, y + 3.5, 10, String(v).replace('-', '−')) + path('thin', `M45 ${y}H474`);
  }
  s += many(13, (i) => path('thin', `M${n2(x(i + 1, 1))} 429.5L${n2(x(i + 1, wall))} ${n2(floor(wall))}`));
  [['OWL NEST', 6, 48], ['OWL 12', 1, 57], ['OWL CAFE', 11, 66], ['OWL PRINTER', 1, 71], ['OWL GUEST', 9, 74], ['OWL TV', 11, 79]].forEach(([name, ch, loud], k) => {
    const z = 12 - 2.4 * k;
    const [near, far] = [depth(z), depth(z + 0.75)];
    const [foot, high] = [floor(near), 96 - loud];
    const half = [];
    for (let d = 0; d <= high + 1e-6; d += d < 5 ? 0.25 : 1) {
      half.push([(1.4 * (d < 5 ? 0.62 + 0.38 * Math.sqrt(d / 5) : 1) + Math.sqrt(d / 40)) * 29.6 * near, foot - (high - d) * db(near)]);
    }
    const shape = (dx, dy) => [...half].reverse().map(([w, y]) => [x(ch, near) + dx - w, y + dy]).concat(half.map(([w, y]) => [x(ch, near) + dx + w, y + dy]));
    const [dx, dy] = [x(ch, far) - x(ch, near), floor(far) - foot];
    s += poly('line white', shape(dx, dy)) + poly('line white', shape(0, 0));
    for (let i = 1; i < 4; i++) {                      // its roof
      const w = half[0][0];
      s += path('thin', `M${n2(x(ch, near) + dx * i / 4 - w)} ${n2(half[0][1] + dy * i / 4)}h${n2(2 * w)}`);
    }
    s += paper(n2(x(ch, far) - name.length * 4.2 - 2), n2(half[0][1] + dy - 17), n2(name.length * 8.4 + 4), 14) + say(n2(x(ch, far)), n2(half[0][1] + dy - 6), 14, name, 'middle');
  });
  return s + many(13, (i) => say(n2(x(i + 1, 1)), 451, 14, String(i + 1), 'middle') + `<rect class="solid" x="${n2(x(i + 1, 1) - 13)}" y="460" width="26" height="4"/>`);
}

/* --- WIFI SCAN: LIST's levels --- */

const levels = () => [11, 9, 7, 6, 5, 4].map((lit, k) => paper(400, 90 + 48 * k, 74, 11) + many(14, (i) => (i < lit ? `<rect class="solid" x="${402 + i * 5}" y="${92 + 48 * k}" width="4" height="7"/>` : box('thin', 402.3 + i * 5, 92.3 + 48 * k, 3.4, 6.4, 0)))).join('');

/* --- WEATHER's graphs: from 12 hours back to a day ahead --- */

function graphs(cloud, sun) {
  const hour = (i) => n2(93.4 + 34.47 * i);
  const NOW = 213.2;
  let s = say(28, 63, 14, 'PRESSURE') + say(472, 63, 14, '1018 HPA STEADY', 'end') + say(28, 249, 14, 'TEMPERATURE') + say(472, 249, 14, '−2° NOW', 'end') + say(26, 408, 14, 'RAIN') + say(8, 474, 14, 'OPEN-METEO');
  s += [89, 117.5, 146, 174.5, 203].map((y, i) => path('thin', `M70.4 ${y}H472.6`) + (i % 2 ? '' : say(62, y + 5, 14, String(1022 - 2 * i), 'end'))).join('');
  s += many(12, (i) => path('thin', `M${hour(i)} 71V208.4M${hour(i)} 257V409.8`) + say(hour(i), 427, 14, String((3 + 3 * i) % 24).padStart(2, '0'), 'middle')) + path('line', 'M70.4 409.8H472.6');
  s += path('line', `M${NOW} 71V208.4M${NOW} 257V409.8`) + paper(188, 192, 22, 10) + say(209, 201, 10, 'NOW', 'end') + paper(337, 77, 21, 10) + say(338, 85, 10, 'WED');
  s += smooth('edge', [[70.4, 129], [93.4, 142.300], [112, 151], [137, 159], [164, 159], [196, 151.500], [NOW, 143.400], [251, 133.200], [279, 133.200], [304, 139.600], [334.7, 156.300], [369.5, 176.700], [404, 196], [425, 202], [452, 202], [472.6, 197.600]]) + ring('solid', NOW, 143.4, 3.4);
  s += smooth('edge', [[70.4, 354], [86, 361.400], [104, 363.600], [127, 360.400], [162, 343], [196.500, 320.600], [NOW, 312], [234, 306], [244, 305], [266, 309], [300, 327], [334.7, 348.500], [346, 354.500], [359, 353], [369.5, 356], [384.500, 357], [404, 354], [438, 335.700], [472.6, 313.700]]) + ring('solid', NOW, 335.7, 3.4);
  for (const [i, y, t, kind] of [[3, 0, '1°', 'both'], [4, -8.6, '2°', 'both'], [5, -1, '1°', 'cloud'], [6, 18.9, '−1°', 'cloud'], [7, 39.7, '−4°', 'snow'], [8, 41.9, '−4°', 'snow'], [9, 33.8, '−3°', 'cloud'], [10, 14, '−1°', 'sun']]) {
    const x = hour(i) + 11;                            // the middle of its three hours
    s += paper(x - t.length * 4.2 - 1, 262 + y, t.length * 8.4 + 2, 13) + ring('paper', x, 291.5 + y, 10) + say(x, 274 + y, 14, t, 'middle');
    s += (kind === 'sun' ? sun(x, 291.5 + y, 5, 2, 2.5) : kind === 'both' ? sun(x - 3, 289.5 + y, 3.6, 1.6, 2.2) + cloud(x + 2.5, 294 + y, 0.8) : cloud(x, 292 + y, 0.9)) + (kind === 'snow' ? [-5, 0, 5].map((d) => ring('solid', x + d, 301.500 + y, 1.3)).join('') : '');
  }
  s += many(6, (i) => box('solid', n2(335.500 + i * 11.500), 399.600, 9.2, 10.2, 0)) + [[340, 372], [352, 378], [364, 370], [375, 380], [387, 373], [398, 379]].map(([x, y]) => path('thin', `M${x} ${y}l-2 7`)).join('');
  return s;
}

module.exports = { sizes, tonight, daylight, waves, levels, graphs };
