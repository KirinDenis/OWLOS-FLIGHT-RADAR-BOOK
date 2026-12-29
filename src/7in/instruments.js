// The six little instruments of page 2, a plane's, a ship's, the weather's and the sky's, drawn at the screen's own places: 800 by 480
// points. Their scales are the radar's own, what they say is what the page beside them says.
const sheet = require('../sheet.js');
const { plane, ring, path, box, at } = require('./glass.js');

const R = 37;                                          // a glass's radius
const place = (k) => [568 + 88 * (k % 3), 164 + 88 * Math.floor(k / 3)];
const xy = (p) => p.map((v) => v.toFixed(2)).join(' ');
const word = (x, y, size, text, weight = 600, turn = 0) => `<text class="glass" style="font-family: Arial, Helvetica, sans-serif; font-weight: ${weight}" x="${x.toFixed(2)}" y="${(y + size * 0.36).toFixed(2)}" font-size="${size}" text-anchor="middle"${turn ? ` transform="rotate(${turn} ${x.toFixed(2)} ${y.toFixed(2)})"` : ''}>${text}</text>`;
const paper = (x, y, w, h) => `<rect class="paper" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
const between = (v, table) => {                        // the angle of a figure, straight between those of the table
  const i = Math.max(1, table.findIndex(([q]) => q >= v));
  const [[a, b], [c, d]] = [table[i - 1], table[i]];
  return b + (v - a) * (d - b) / (c - a);
};

const rim = (k) => ring('line white', ...place(k), R + 4) + ring('thin', ...place(k), R + 0.5);
const tick = (k, deg, big) => path(big ? 'line' : 'thin', `M${xy(at(...place(k), R * (big ? 0.8 : 0.875), deg))}L${xy(at(...place(k), R * 0.935, deg))}`);
const figure = (k, deg, text, size = 8.6, r = 0.63) => word(...at(...place(k), R * r, deg), size, text);
const name = (k, text, down) => word(place(k)[0], place(k)[1] + R * down, 6.2, text, 400);
// a hand: a blade of white with a black edge, its hub
const hand = (k, deg, long = 0.9) => { const [x, y] = place(k); return `<path class="thin white" transform="translate(${x} ${y}) rotate(${deg})" d="M-1.7 0L-1.1 ${-R * long * 0.75}L0 ${-R * long}L1.1 ${-R * long * 0.75}L1.7 0V${R * 0.22}H-1.7Z"/>` + ring('line white', x, y, 3); };
// the other one under it, an arrow
const second = (k, deg) => { const [x, y] = place(k); return `<path class="thin" transform="translate(${x} ${y}) rotate(${deg})" d="M0 ${R * 0.16}V${-R * 0.62}"/><path class="solid" transform="translate(${x} ${y}) rotate(${deg})" d="M-2.6 ${-R * 0.6}H2.6L0 ${-R * 0.84}Z"/>`; };
const drum = (x, y, w, text) => paper(x - w / 2, y - 5.6, w, 11.2) + box('line', x - w / 2, y - 5.6, w, 11.2, 0.8) + word(x, y, 9, text);
const plate = () => box('line', 520.5, 116.5, 271, 184, 5);

// a round scale from lo to hi, three quarters of the way round
const scale = (k, lo, hi, step, big, words, unit) => {
  const a = (v) => -135 + 270 * (v - lo) / (hi - lo);
  let s = rim(k);
  for (let v = lo; v <= hi + 1e-6; v += step) {
    s += tick(k, a(v), Math.abs(v / big - Math.round(v / big)) < 0.01);
  }
  return [s + words.map((v) => figure(k, a(v), String(v).replace('-', '−'), String(v).length > 3 ? 7 : 8.6)).join('') + name(k, unit, 0.64), a];
};
// the compass: the card turned to where it goes, the mark over it
const card = (k, head) => {
  const [x, y] = place(k);
  let s = rim(k);
  for (let d = 0; d < 360; d += 10) {
    s += path(d % 30 ? 'thin' : 'line', `M${xy(at(x, y, R * (d % 30 ? 0.79 : 0.74), d - head))}L${xy(at(x, y, R * 0.85, d - head))}`);
  }
  ['N', '3', '6', 'E', '12', '15', 'S', '21', '24', 'W', '30', '33'].forEach((t, i) => { const d = i * 30 - head; s += word(...at(x, y, R * 0.6, d), 7.4, t, 600, d); });
  return s + `<path class="solid" d="M${x} ${y - R * 0.84}l${-R * 0.08} ${-R * 0.15}h${R * 0.16}Z"/>`;
};
const lamps = (k, words, title, lit = []) => {
  const [x, y] = [place(k)[0] - 44, place(k)[1] - 44];
  return words.map((t, i) => {
    const [bx, by, w, h] = [x + (0.035 + (i % 2) * 0.475) * 88, y + (i < 2 ? 0.12 : 0.31 + ((i - i % 2) / 2 - 1) * 0.185) * 88, 40, i < 2 ? 13.2 : 13.6];
    return box(lit.includes(t) ? 'edge' : 'thin', bx, by, w, h, 0.8) + word(bx + w / 2, by + h / 2, t.length > 6 ? 7.2 : 7.8, t, lit.includes(t) ? 700 : 400);
  }).join('') + name(k, title, 1.02);
};

function flight() {
  const speed = (v) => between(v, [[0, 0], [40, 15], [250, 250], [400, 345]]);
  let s = plate() + rim(0);
  for (let v = 40; v <= 400; v += 10) {
    s += tick(0, speed(v), v % 50 === 0 || v === 40);
  }
  s += [40, 100, 150, 200, 250, 300, 350].map((v) => figure(0, speed(v), v, 7.6, 0.61)).join('') + name(0, 'KNOTS', -0.27) + drum(place(0)[0], place(0)[1] + R * 0.31, 15, '.77') + hand(0, speed(249));
  // the horizon
  const [x, y] = place(1);
  const r = R * 0.72;
  s += rim(1) + ring('line', x, y, r) + path('line', `M${xy([x - Math.sqrt(r * r - 16), y + 4])}H${(x + Math.sqrt(r * r - 16)).toFixed(2)}`);
  for (let d = 7; d < r; d += 3) {                    // the ground
    const w = Math.sqrt(r * r - d * d);
    s += path('thin', `M${(x - w).toFixed(2)} ${y + d}h${(2 * w).toFixed(2)}`);
  }
  s += paper(x - 9, y + 14.5, 18, 8) + path('thin', `M${x - 9} ${y - 11}h18M${x - 4} ${y - 3.500}h8`) + word(x - 15.5, y - 11, 6.6, '10') + word(x + 15.5, y - 11, 6.6, '10') + word(x, y + 18.5, 6.6, '10');
  s += path('edge', `M${x - 20} ${y}h13v3.500M${x + 20} ${y}h-13v3.500`) + ring('solid', x, y, 1.4) + path('edge', `M${x - R * 0.88} ${y}h${R * 0.12}M${x + R * 0.76} ${y}h${R * 0.12}`);
  s += [10, 20, 30, 45, 60].flatMap((b) => [-b, b]).map((b) => path(Math.abs(b) % 30 ? 'thin' : 'line', `M${xy(at(x, y, R * 0.77, 180 + b))}L${xy(at(x, y, R * (Math.abs(b) % 30 ? 0.85 : 0.9), 180 + b))}`)).join('') + path('thin', `M${x} ${y + R * 0.78}l-2.200 4.200h4.400Z`);
  // the height
  s += rim(2);
  for (let i = 0; i < 50; i++) {
    s += tick(2, i * 7.2, i % 5 === 0);
  }
  s += [1, 2, 3, 4, 5, 6, 7, 8, 9].map((v) => figure(2, v * 36, v, 8.6, 0.66)).join('') + word(place(2)[0] - 8, place(2)[1] - R * 0.34, 6.2, 'FT', 400) + drum(place(2)[0], place(2)[1] + R * 0.31, 29, '37000') + hand(2, 0);
  s += lamps(3, ['WARNING', 'CAUTION', '7700', '7500', '7600', 'CLOSE', 'LOST', 'GROUND'], 'ALERTS');
  s += card(4, 199) + plane(...place(4), 0, 1.15);
  // up and down
  const rate = (v) => 270 + Math.sign(v) * between(Math.abs(v), [[0, 0], [500, 40], [1000, 75], [2000, 115], [4000, 150], [6000, 170]]);
  s += rim(5) + tick(5, 270, true);
  for (const v of [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 1500, 2000, 3000, 4000, 5000, 6000]) {
    s += [v, -v].map((q) => tick(5, rate(q), [500, 1000, 2000, 4000].includes(v))).join('');
  }
  for (const [v, t] of [[500, '.5'], [1000, '1'], [2000, '2'], [4000, '4']]) {
    s += figure(5, rate(v), t) + figure(5, rate(-v), t);
  }
  const [vx, vy] = place(5);
  return s + word(vx + 2, vy - R * 0.3, 6.2, 'UP', 400) + word(vx + 2, vy + R * 0.3, 6.2, 'DN', 400) + word(vx + R * 0.38, vy, 6.2, 'V/S', 400) + hand(5, 270);
}

function ship() {
  const knots = (v) => between(v, [[0, -135], [20, 75], [42, 141]]);
  let s = plate() + rim(0);
  for (let v = 0; v <= 40; v += v < 20 ? 1 : 5) {
    s += tick(0, knots(v), v % 5 === 0 && v !== 25 && v !== 35);
  }
  s += [0, 5, 10, 15, 20, 30, 40].map((v) => figure(0, knots(v), v)).join('') + word(place(0)[0] + 3, place(0)[1] - R * 0.26, 6.2, 'KNOTS', 400) + drum(place(0)[0], place(0)[1] + R * 0.68, 20, '07.3') + hand(0, knots(7.3));
  // the lights at night: the sea, a ship going away, its white light astern
  const [x, y] = place(1);
  const w = Math.sqrt(R * R - 100);
  s += rim(1) + path('line', `M${(x - w).toFixed(2)} ${y + 10}H${(x + w).toFixed(2)}`) + [[-18, -17], [-9, -25], [3, -14], [12, -24], [20, -12], [-24, -4], [25, -3]].map(([a, b]) => ring('solid', x + a, y + b, 0.7)).join('');
  s += path('line white', `M${x - 9} ${y + 11}V${y + 7}h5v-4h4v-3h2v3h5v4h2l-1 4Z`) + ring('line white', x - 8, y + 6, 2) + [0, 45, 90, 135, 180, 225, 270, 315].map((d) => path('thin', `M${xy(at(x - 8, y + 6, 3.4, d))}L${xy(at(x - 8, y + 6, 6, d))}`)).join('') + path('thin', `M${x - 10} ${y + 15}h4M${x - 9.500} ${y + 18}h3M${x - 24} ${y + 16}h9M${x + 6} ${y + 18}h12M${x - 14} ${y + 25}h11`);
  // the marks on its bow and the water at them
  const [dx, dy] = place(2);
  const water = dy + 3.5;
  s += rim(2) + [-1, 1].map((q) => `<path class="solid" d="M${dx + q * R * 0.88} ${water}l${q * 5} -3v6Z"/>`).join('');
  for (let q = 12; q <= 26; q++) {
    const at_ = water - (q / 4 - 4.6) * 14;
    if (Math.abs(at_ - dy) < R * 0.86) {
      s += path(q % 4 ? 'thin' : 'line', `M${dx + 5} ${at_.toFixed(2)}h${q % 4 ? 4 : 8}`) + (q % 4 ? '' : word(dx - 6, at_ - 3.5, 8.6, q / 4));
    }
  }
  const half = Math.sqrt((R * 0.86) ** 2 - 12);
  s += path('line', `M${(dx - half).toFixed(2)} ${water}${Array.from({ length: 8 }, (_, i) => `q${(half / 8).toFixed(2)} ${i % 2 ? 1.6 : -1.6} ${(half / 4).toFixed(2)} 0`).join('')}`);
  s += lamps(3, ['MOVING', 'ANCHOR', 'MOORED', 'GROUND', 'NO CMD', 'LIMITED', 'FISHING', 'SILENT'], 'STATUS', ['MOVING']);
  const [cx, cy] = place(4);
  s += card(4, 78) + `<path class="line white" d="M${cx} ${cy - R * 0.42}l3.200 8V${cy + R * 0.32}h-6.400V${cy - R * 0.42 + 8}Z"/><path class="thin" d="M${cx} ${cy - 4}V${cy - R * 0.62}"/><path class="solid" d="M${cx - 2.6} ${cy - R * 0.6}h5.200l-2.600 ${-R * 0.24}Z"/>`;
  // its hull by a ruler
  const [hx, hy] = place(5);
  const [l, b] = [31 * 1.6 * R / 50 / 2, 11 * 1.6 * R / 50 / 2];
  s += rim(5) + path('line', `M${hx - R * 0.42} ${hy - R * 0.8}v${R * 1.6}`) + Array.from({ length: 9 }, (_, i) => path('line', `M${hx - R * 0.42} ${(hy + R * (0.8 - 0.2 * i)).toFixed(2)}h${i % 4 ? -3 : -5.5}`)).join('') + word(hx - R * 0.72, hy, 6.6, '50', 400);
  s += `<path class="line white" d="M${hx} ${hy - l}l${b} ${l * 0.56}V${hy + l}h${-2 * b}V${hy - l * 0.44}Z"/>` + box('thin', hx - b * 0.55, hy - l * 0.25, b * 1.1, l * 0.55, 0.5) + ring('solid', hx + b * 0.35, hy + l * 0.68, 1.3) + word(hx + R * 0.56, hy - R * 0.18, 8.6, '31') + word(hx + R * 0.56, hy + R * 0.13, 6.8, 'X11') + word(hx + R * 0.54, hy + R * 0.42, 6.2, 'M', 400);
  return s;
}

function weather() {
  const [t, warm] = scale(0, -30, 50, 2, 10, [-20, 0, 20, 40], 'DEG C');
  const [p, hpa] = scale(1, 960, 1060, 2, 10, [960, 1000, 1040], 'HPA');
  const [h, damp] = scale(2, 0, 100, 5, 20, [0, 20, 40, 60, 80, 100], 'HUMID %');
  const [w, wind] = scale(3, 0, 120, 5, 20, [0, 20, 40, 60, 80, 100, 120], 'KM/H');
  const [x, y] = place(4);
  const arrow = `<g transform="translate(${x} ${y}) rotate(125)"><path class="edge" d="M0 ${R * 0.4}V${-R * 0.3}"/><path class="solid" d="M0 ${-R * 0.5}L${R * 0.13} ${-R * 0.2}H${-R * 0.13}Z"/><path class="line" d="M0 ${R * 0.3}l${-R * 0.12} ${R * 0.12}M0 ${R * 0.3}l${R * 0.12} ${R * 0.12}M0 ${R * 0.4}l${-R * 0.12} ${R * 0.12}M0 ${R * 0.4}l${R * 0.12} ${R * 0.12}"/></g>`;
  return plate() + t + second(0, warm(-6)) + hand(0, warm(-2)) + p + hand(1, hpa(1018)) + h + hand(2, damp(78)) + w + second(3, wind(27)) + hand(3, wind(14)) + card(4, 0) + arrow
    + lamps(5, ['STORM', 'PRESS', 'AIR', 'GAMMA', 'RAIN', 'SNOW', 'FOG', 'FROST'], 'SIGNS', ['FROST']);
}

function sky() {
  // the sun's clock, noon on top: the light part of the rim is the day
  const [x, y] = place(0);
  const clock = (h) => (h - 12) * 15;
  const cut = (h, cls) => path(cls, `M${xy(at(x, y, R * 0.8, clock(h)))}L${xy(at(x, y, R * 0.94, clock(h)))}`);
  let s = plate() + rim(0) + ring('thin', x, y, R * 0.94) + ring('thin', x, y, R * 0.8) + cut(7.68, 'line') + cut(15.97, 'line');
  for (let h = 16.25; h < 31.6; h += 0.25) {
    s += cut(h, 'thin');
  }
  for (let h = 0; h < 24; h += 2) {
    s += path(h % 6 ? 'thin' : 'line', `M${xy(at(x, y, R * (h % 6 ? 0.72 : 0.66), clock(h)))}L${xy(at(x, y, R * 0.78, clock(h)))}`) + (h % 6 ? '' : word(...at(x, y, R * 0.5, clock(h)), 8.6, h || 24));
  }
  s += hand(0, clock(21.5), 0.86);
  // the moon, and where it is in its month
  const [mx, my] = place(1);
  const m = R * 0.6;
  s += rim(1) + [0, 1, 2, 3, 4, 5, 6, 7].map((k) => path(k % 2 ? 'thin' : 'line', `M${xy(at(mx, my, R * (k % 2 ? 0.86 : 0.8), k * 45))}L${xy(at(mx, my, R * 0.935, k * 45))}`)).join('');
  s += ring('line white', mx, my, m) + `<path class="solid" d="M${mx} ${my - m}A${m} ${m} 0 0 1 ${mx} ${my + m}A${m * 0.2} ${m} 0 0 0 ${mx} ${my - m}Z"/>` + ring('solid', ...at(mx, my, R * 0.87, 259), R * 0.085);
  // the stars' clock
  const [sx, sy] = place(2);
  s += rim(2);
  for (let k = 0; k < 24; k++) {
    s += path(k % 6 ? 'thin' : 'line', `M${xy(at(sx, sy, R * (k % 6 ? (k % 2 ? 0.88 : 0.84) : 0.78), k * 15))}L${xy(at(sx, sy, R * 0.935, k * 15))}`) + (k % 6 ? '' : figure(2, k * 15, k, 8.6, 0.6));
  }
  s += name(2, 'STAR TIME', 0.32) + `<path class="solid" transform="translate(${sx} ${sy}) rotate(63.8)" d="M-1.8 ${R * 0.14}H1.8L1.5 ${-R * 0.5}H-1.5Z"/>` + hand(2, 92, 0.86);
  // how high: the telescope
  const [hx, hy] = place(3);
  s += rim(3) + path('line', `M${hx - R * 0.94} ${hy}H${hx + R * 0.94}`);
  for (let v = -90; v <= 90; v += 10) {
    s += v < 0 && v % 30 ? tick(3, 90 - v, false) : tick(3, 90 - v, v % 30 === 0);
  }
  s += [30, 60, 90].map((v) => figure(3, 90 - v, v, 8, 0.62)).join('') + word(hx - R * 0.42, hy - R * 0.38, 6.2, 'HIGH', 400);
  s += `<g transform="translate(${hx} ${hy}) rotate(67)"><path class="line white" d="M-3 ${R * 0.2}H3L2.4 ${-R * 0.66}H-2.4Z"/><path class="solid" d="M-3.7 ${-R * 0.66}H3.7V${-R * 0.8}H-3.7Z"/></g>` + ring('line white', hx, hy, 4.4);
  // which way
  const [ax, ay] = place(4);
  s += card(4, 0) + `<g transform="translate(${ax} ${ay}) rotate(243)"><path class="edge" d="M0 ${R * 0.44}V${-R * 0.36}"/><path class="solid" d="M0 ${-R * 0.6}L${R * 0.12} ${-R * 0.32}H${-R * 0.12}Z"/></g>` + ring('line white', ax, ay, 2.4);
  return s + lamps(5, ['DAY', 'DARK', 'DUSK', 'MOON', 'CLIMBS', 'SINKS', 'EYE', 'LOW'], 'NOW', ['DARK', 'SINKS', 'EYE']);
}

function scan() {
  // how loud
  const [, near] = scale(0, -95, -35, 5, 20, [], '');
  let s = plate() + rim(0);
  for (let v = -95; v <= -35; v += 5) {
    s += tick(0, near(v), v % 20 === 0 || v === -95);
  }
  s += [-80, -60, -40].map((v) => figure(0, near(v), String(v).replace('-', '\u2212'), 7.6)).join('') + name(0, 'DBM', 0.62) + second(0, near(-54)) + hand(0, near(-50));
  // the last minute, a petal a second
  const [x, y] = place(1);
  s += rim(1);
  for (let k = 0; k < 12; k++) {
    s += tick(1, k * 30, k % 3 === 0);
  }
  for (let k = 0; k < 60; k++) {
    const v = 0.5 + 0.13 * Math.sin(k * 0.31) + 0.07 * Math.sin(k * 1.7) + (k < 22 ? 0.12 : 0);
    s += path('thin', `M${xy(at(x, y, R * 0.4, (k + 0.5) * 6))}L${xy(at(x, y, R * 0.4 + 1 + v * R * 0.36, (k + 0.5) * 6))}`);
  }
  s += path('edge', `M${xy(at(x, y, R * 0.4, 132))}L${xy(at(x, y, R * 0.93, 132))}`) + word(x, y, 9.6, '\u221250');
  // warmer or colder
  const warm = (v) => -90 + 13 * v;
  const [wx, wy] = place(2);
  s += rim(2);
  for (let v = -10; v <= 10; v++) {
    s += tick(2, warm(v), v % 5 === 0) + (v % 5 ? '' : figure(2, warm(v), Math.abs(v), 7.8));
  }
  s += word(wx + R * 0.15, wy - R * 0.27, 6.2, 'WARM', 400) + word(wx + R * 0.15, wy + R * 0.27, 6.2, 'COLD', 400) + word(wx + R * 0.62, wy, 6.2, 'DB', 400) + hand(2, warm(4));
  // its channel, and one's own
  const ch = (v) => -150 + 25 * (v - 1);
  s += rim(3);
  for (let v = 1; v <= 13; v++) {
    s += tick(3, ch(v), [1, 6, 11].includes(v)) + ([1, 6, 11, 13].includes(v) ? figure(3, ch(v), v, v === 13 ? 7 : 8.6) : '');
  }
  s += name(3, 'CH', 0.32) + second(3, ch(3)) + hand(3, ch(9));
  const [b, busy] = scale(4, 0, 100, 5, 20, [0, 20, 40, 60, 80, 100], 'BUSY %');
  return s + b + hand(4, busy(34)) + lamps(5, ['OPEN', 'OLD', 'WPA2', 'WPA3', 'HIDDEN', 'YOURS', 'WIFI6', 'WIDE'], 'IT SAYS', ['WPA2', 'WIFI6']);
}

// one of the six alone, as wide as asked for, mm
const SIX = { flight, ship, weather, sky, scan };
function dial(which, k, wide) {
  const [x, y] = place(k);
  return sheet.figure([x - 43, y - 43, x + 43, y + 43], wide / 86, SIX[which]());
}

module.exports = { dial, 'sky-2': () => paper(516, 112, 280, 192) + sky(),
  'radar-2': () => paper(516, 112, 280, 192) + flight(), 'ships-2': () => paper(516, 112, 280, 192) + ship(), 'weather-2': () => paper(516, 112, 280, 192) + weather() };
