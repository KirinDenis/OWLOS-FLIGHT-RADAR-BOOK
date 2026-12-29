// The little drawings of the reading pages, one column wide: 82 mm of the paper, drawn in its millimetres
const { figure } = require('../sheet.js');
const { plane, ring, path, box, at } = require('./glass.js');

const W = 82;
const n2 = (v) => +v.toFixed(2);
const go = (...p) => p.map((q) => q.map(n2).join(' ')).join('L');
const line = (cls, ...p) => path(cls, `M${go(...p)}`);
const say = (x, y, text, side = 'start', size = 2.9, weight = 400) => `<text x="${n2(x)}" y="${n2(y)}" text-anchor="${side}" style="fill: #000; stroke: none; font: ${weight} ${size}px Arial, Helvetica, sans-serif">${text}</text>`;
const bold = (x, y, text, side = 'start', size = 2.9) => say(x, y, text, side, size, 700);
const many = (from, to, step, f) => { let s = ''; for (let v = from; v <= to + 1e-9; v += step) { s += f(v); } return s; };
// an arrow: a line and its head at the end of it
function arrow(x0, y0, x1, y1, cls = 'line', head = 1.7) {
  const a = Math.atan2(y1 - y0, x1 - x0);
  const [c, s] = [Math.cos(a), Math.sin(a)];
  const back = (k, w) => [x1 - k * c - w * s, y1 - k * s + w * c];
  return line(cls, [x0, y0], back(head * 0.8, 0)) + path('solid', `M${go([x1, y1], back(head, head * 0.36), back(head, -head * 0.36))}Z`);
}
const cloud = (x, y, w, cls = 'line white') => { const k = w / 20; return path(cls, `M${n2(x - 9 * k)} ${n2(y)}a${n2(3.6 * k)} ${n2(3.6 * k)} 0 0 1 ${n2(1.6 * k)} ${n2(-6.6 * k)}a${n2(4.6 * k)} ${n2(4.6 * k)} 0 0 1 ${n2(8.4 * k)} ${n2(-2.4 * k)}a${n2(3.6 * k)} ${n2(3.6 * k)} 0 0 1 ${n2(6 * k)} ${n2(3.4 * k)}a${n2(2.9 * k)} ${n2(2.9 * k)} 0 0 1 ${n2(1.6 * k)} ${n2(5.6 * k)}Z`); };
const sun = (x, y, r) => ring('line white', x, y, r) + many(0, 359, 45, (d) => line('line', at(x, y, r * 1.4, d), at(x, y, r * 1.9, d)));
const draw = (h, inside) => figure([0, 0, W, h], 1, inside);
// a scale from left to right: its ticks and its figures
function ruler(y, x0, x1, lo, hi, step, big, unit, shown = (v) => v, down = false) {
  const x = (v) => x0 + (x1 - x0) * (v - lo) / (hi - lo);
  const d = down ? 1 : -1;
  return [line('line', [x0, y], [x1, y]) + many(lo, hi, step, (v) => {
    const b = Math.abs(v / big - Math.round(v / big)) < 1e-6;
    return line(b ? 'line' : 'thin', [x(v), y], [x(v), y + d * (b ? 2.2 : 1.3)]) + (b ? say(x(v), y + (down ? 5.2 : -3.1), String(shown(v)).replace('-', '\u2212'), 'middle', 2.7) : '');
  }) + bold(0, y + (down ? 2.6 : 0), unit, 'start', 2.7), x];
}
const person = (x, y) => ring('line white', x, y - 7.4, 1.1) + path('line', `M${x} ${y - 6.3}V${y - 2.8}M${x} ${y - 2.8}l-1.3 2.800M${x} ${y - 2.8}l1.3 2.800M${x - 1.7} ${y - 3.6}L${x} ${y - 5.600}L${x + 1.7} ${y - 3.6}`);
const mast = (x, y, h = 9) => path('line', `M${x - 2} ${y}L${x} ${y - h}L${x + 2} ${y}M${x - 1.35} ${y - h * 0.33}H${x + 1.35}M${x - 0.7} ${y - h * 0.66}H${x + 0.7}`) + ring('solid', x, y - h, 0.6);
const waves = (x, y, a, r = [2.2, 3.8, 5.4]) => r.map((q) => path('thin', `M${go(at(x, y, q, a - 32))}A${q} ${q} 0 0 1 ${go(at(x, y, q, a + 32))}`)).join('');
const radar = (x, y) => box('edge white', x, y, 15, 9.4, 0.7) + box('line', x + 1.3, y + 1.2, 12.4, 7, 0.3) + ring('thin', x + 5.4, y + 4.7, 2.8) + ring('thin', x + 5.4, y + 4.7, 1.4) + path('thin', `M${x + 9.6} ${y + 2.8}h3M${x + 9.6} ${y + 4.4}h3M${x + 9.6} ${y + 6}h2`);
const house = (x, y, w = 11) => path('line white', `M${x} ${y}V${y - w * 0.55}L${x + w / 2} ${y - w}L${x + w} ${y - w * 0.55}V${y}Z`);
const server = (x, y) => [0, 1, 2].map((k) => box('line white', x, y + k * 3.6, 12, 3, 0.4) + ring('solid', x + 1.8, y + k * 3.6 + 1.5, 0.45) + path('thin', `M${x + 4} ${y + k * 3.6 + 1.5}h6.400`)).join('');
const ship = (x, y, k = 1, cls = 'line white') => path(cls, `M${n2(x)} ${n2(y)}l${n2(-1.6 * k)} ${n2(-2.6 * k)}h${n2(2 * k)}v${n2(-3.4 * k)}h${n2(3 * k)}v${n2(3.4 * k)}h${n2(10.6 * k)}l${n2(3 * k)} ${n2(-0.8 * k)}l${n2(-2 * k)} ${n2(3.4 * k)}Z`) + path('thin', `M${n2(x + 5 * k)} ${n2(y - 2.6 * k)}v${n2(-1.7 * k)}h${n2(8 * k)}v${n2(1.7 * k)}`);
const sea = (y, x0 = 0, x1 = W) => path('thin', `M${x0} ${y}${many(0, (x1 - x0) / 4 - 1, 1, (i) => `q1 ${i % 2 ? 0.7 : -0.7} 2 0q1 ${i % 2 ? -0.7 : 0.7} 2 0`)}`);

/* --- the units --- */

const miles = () => {
  const K = 40;
  return draw(27, [[1, '1 KILOMETRE', '1000 m'], [1.609344, '1 MILE, on land', '1609 m'], [1.852, '1 NAUTICAL MILE', '1852 m']].map(([v, name, m], i) => {
    const y = 6 + i * 9;
    return box('line white', 0, y - 1.6, v * K, 3.2, 0) + many(0, v * 10 - 0.01, 1, (k) => line('thin', [k * K / 10, y - 1.6], [k * K / 10, y - (k % 5 ? 0.6 : -1.6)])) + bold(0, y - 2.9, name, 'start', 2.7) + say(v * K, y - 2.9, m, 'end', 2.7);
  }).join(''));
};

const minute = () => {
  const [x, y, r] = [27, 28, 25];
  const p = (lat) => [x + r * Math.cos(lat * Math.PI / 180), y - r * Math.sin(lat * Math.PI / 180)];
  const wide = (lat) => path('thin', `M${n2(x - r * Math.cos(lat * Math.PI / 180))} ${n2(p(lat)[1])}A${n2(r * Math.cos(lat * Math.PI / 180))} ${n2(r * Math.cos(lat * Math.PI / 180) * 0.16)} 0 0 0 ${go(p(lat))}`);
  return draw(56, ring('edge', x, y, r) + [-60, -30, 0, 30, 60].map(wide).join('') + line('line', [x, y], p(40)) + line('line', [x, y], p(50)) + line('thin', [x, y], [x + r, y])
    + path('edge', `M${go(p(40))}A${r} ${r} 0 0 0 ${go(p(50))}`) + line('lead', [p(45)[0] + 0.6, p(45)[1] - 0.6], [54, 10], [56, 10])
    + bold(57, 9, 'one degree') + say(57, 12.6, '60 minutes,') + say(57, 16.2, '60 nautical miles') + say(57, 25, 'one minute:') + bold(57, 28.6, 'one nautical mile') + say(x + r + 1.5, y + 7, 'the equator, 0\u00b0', 'start', 2.7) + say(x, 1.6, 'the pole, 90\u00b0', 'middle', 2.7));
};

const logline = () => {
  const y = 20;
  const rope = (t) => [23 + 45 * t, y - 7 + 7.6 * Math.sin(t * Math.PI / 2) ** 0.8 + 0.6 * Math.sin(t * 9)];
  const pts = Array.from({ length: 46 }, (_, i) => rope(i / 45));
  return draw(30, path('edge white', `M0 ${y + 3}V${y - 10}H20L23 ${y - 8}L20 ${y + 3}`) + path('line', `M0 ${y - 7}H21.500M8 ${y - 10}V${y - 20}M8 ${y - 19}Q16 ${y - 16} 17 ${y - 11}`) + person(17.4, y - 10) + sea(y + 3, 0, 80)
    + line('line', ...pts) + [0.2, 0.36, 0.52, 0.68, 0.84].map((t) => ring('solid', ...rope(t), 0.85)).join('') + path('edge white', `M67 ${y - 3.5}L73 ${y + 3}H63Z`)
    + bold(43, y - 12, 'the knots', 'middle') + line('lead', [43, y - 11], [rope(0.36)[0], rope(0.36)[1] - 1.4]) + line('lead', [43, y - 11], [rope(0.52)[0], rope(0.52)[1] - 1.4]) + say(68, y - 6, 'a piece of wood', 'middle') + arrow(16, y + 8, 4, y + 8) + say(18, y + 9, 'the ship goes on, the wood stays'));
};

const degrees = () => {
  const [a, x] = ruler(9, 9, 80, -40, 50, 2, 10, '\u00b0C');
  let b = line('line', [9, 12.5], [80, 12.5]) + bold(0, 14.6, '\u00b0F', 'start', 2.7);
  b += many(-40, 120, 5, (f) => { const q = x((f - 32) * 5 / 9); const big = f % 20 === 0; return line(big ? 'line' : 'thin', [q, 12.5], [q, 12.5 + (big ? 2.2 : 1.3)]) + (big ? say(q, 17.7, String(f).replace('-', '\u2212'), 'middle', 2.7) : ''); });
  const note = (c, text, y) => line('lead', [x(c), 12.5], [x(c), 9]) + line('lead', [x(c), 19], [x(c), y - 2.8]) + say(x(c), y, text, 'middle', 2.7);
  return draw(26, a + b + note(0, 'water freezes', 23) + note(20, 'a room', 23) + note(37, 'your body', 23) + say(x(-40), 23, 'the same', 'start', 2.7));
};

const pressures = () => {
  const [a, x] = ruler(8, 13, 79, 960, 1060, 5, 20, 'hPa');
  const other = (y, from, to, step, big, k, unit, dp = 0) => line('line', [13, y], [79, y]) + many(0, Math.round((to - from) / step), 1, (i) => { const v = from + i * step; const q = x(v / k); const b = Math.abs(v / big - Math.round(v / big)) < 1e-6; return line(b ? 'line' : 'thin', [q, y], [q, y - (b ? 2.2 : 1.3)]) + (b ? say(q, y - 3.1, v.toFixed(dp), 'middle', 2.7) : ''); }) + bold(0, y, unit, 'start', 2.7);
  return draw(38, a + other(19, 720, 795, 5, 20, 0.750062, 'mmHg') + other(30, 28.4, 31.3, 0.1, 0.5, 0.02953, 'inHg', 1) + line('lead', [x(1013.25), 9], [x(1013.25), 13]) + line('lead', [x(1013.25), 20], [x(1013.25), 24]) + line('lead', [x(1013.25), 31], [x(1013.25), 33.4]) + say(x(1013.25), 36.6, 'the average at the sea: 1013, 760, 29.92', 'middle', 2.7));
};

const mercury = () => {
  const y = 44;
  const h = 32;
  const level = y - 3 - h;
  return draw(50, path('edge', `M10 ${y - 6}V${y + 3}H42V${y - 6}`) + path('line', `M10 ${y - 3}H23.500M28.500 ${y - 3}H42`) + many(12, 40, 2, (x) => (x > 22 && x < 30 ? '' : path('thin', `M${x} ${y - 3}V${y + 3}`)))
    + path('edge', `M23.500 ${y}V${level - 6}Q23.500 ${level - 8.500} 26 ${level - 8.500}T28.500 ${level - 6}V${y}`) + line('line', [23.5, level], [28.5, level]) + many(level + 1.2, y, 1.2, (v) => line('thin', [23.5, v], [28.5, v]))
    + [14, 19, 33, 38].map((x) => arrow(x, y - 16, x, y - 4)).join('') + say(16.5, y - 24, 'air', 'middle') + say(16.5, y - 20.6, 'presses', 'middle')
    + line('lead', [29.5, level], [47, level]) + line('lead', [42.8, y - 3], [47, y - 3]) + line('lead', [45, y - 3], [45, level]) + path('solid', `M45 ${level}l-0.5 1.700h1Z M45 ${y - 3}l-0.5 -1.700h1Z`)
    + bold(48.5, level + 12, '760 mm') + say(48.5, level + 15.8, 'or 29.92 inches') + say(48.5, level + 19.6, 'of mercury') + say(30.5, level - 4.4, 'nothing in here', 'start', 2.7) + line('lead', [30, level - 5.2], [26, level - 4.4]));
};

const heights = () => {
  const y = (ft) => 60 - ft / 45000 * 58;
  return draw(64, line('edge', [0, 60], [W, 60]) + bold(14, 64, 'feet', 'end', 2.7) + bold(W - 12, 64, 'metres', 'start', 2.7) + many(0, 40000, 10000, (f) => (f ? line('thin', [15, y(f)], [W - 13, y(f)]) : '') + say(14, y(f) + 1, f ? f.toLocaleString('en-US') : '', 'end', 2.7) + say(W - 12, y(f) + 1, f ? Math.round(f * 0.3048).toLocaleString('en-US') : '', 'start', 2.7))
    + path('line white', `M17 60L24 ${y(17000)}L27 ${y(15500)}L33 ${y(29032)}L38 ${y(20000)}L40 ${y(21500)}L49 60`) + path('thin', `M33 ${y(29032)}L31 ${y(23000)}L34 ${y(20000)}L32 ${y(15000)}`) + say(35.8, y(26600), 'Everest', 'start', 2.7)
    + plane(57, y(37000), 90, 0.36) + bold(52, y(37000) + 1, 'jets', 'end') + plane(65, y(5800), 90, 0.25) + say(61.5, y(5800) + 1, 'small ones', 'end', 2.7) + cloud(57, y(14500), 10));
};

/* --- the sky --- */

const dome = (under = 'a figure with UNDER') => {
  const [x, y, r] = [34, 38, 31];
  const star = at(x, y, r, 43);
  return draw(45, path('edge', `M${x - r} ${y}A${r} ${r} 0 0 1 ${x + r} ${y}`) + line('edge', [0, y], [70, y]) + person(x, y) + line('line', [x, y - 4], star) + line('thin', [x, y - 4], [x, y - r]) + ring('solid', ...star, 1.1)
    + path('thin', `M${x + 14} ${y - 4}A14 14 0 0 0 ${go([x + 14 * Math.sin(43 * Math.PI / 180) + 0.4, y - 4 - 14 * Math.cos(43 * Math.PI / 180)])}`) + say(x + 14.4, y - 9, '47\u00b0', 'start') + say(x, y - r - 1.6, 'over your head: 90\u00b0', 'middle') + say(x + r + 1.4, y - 1.6, 'horizon: 0\u00b0') + say(star[0] + 2, star[1], 'the star') + say(x, y + 4.6, `under the horizon: ${under}`, 'middle', 2.7) + line('thin', [x, y - 4], [x + 15, y - 4]));
};

const sundown = () => {
  const [x, y] = [18, 9];
  const L = 60;
  const s = 2.2;                                       // the angles drawn larger, or nobody would see them
  const ray = (d) => [x + L * Math.cos(d * s * Math.PI / 180), y + L * Math.sin(d * s * Math.PI / 180)];
  const along = (d, text, w = 400) => `<g transform="translate(${x} ${y}) rotate(${d * s})">${say(23, 1, text, 'start', 2.8, w)}</g>`;
  return draw(56, line('edge', [0, y], [W, y]) + person(x, y) + [6, 12, 18].map((d) => line('thin', [x, y], ray(d)) + say(ray(d)[0] + 1, ray(d)[1] + 1.4, `${d}\u00b0`, 'start', 2.7)).join('')
    + say(W, y - 2, 'the sun is up: DAY', 'end', 2.8) + along(3.2, 'light enough to read outside') + along(9, 'the first stars come out') + along(15, 'the west is still pale') + along(21.5, 'DARK, the night sky', 700) + say(0, y + 4.2, 'horizon', 'start', 2.7));
};

const month = (first = '1ST QTR') => {
  const [x, y, r] = [34, 34, 21];
  const NAME = ['NEW', 'WAXING', first, 'WAXING', 'FULL', 'WANING', 'LAST QTR', 'WANING'];
  let s = ring('thin', x, y, r) + ring('edge white', x, y, 3.4) + say(x, y + 7, 'the Earth', 'middle', 2.7) + many(14, 54, 8, (v) => arrow(81, v, 74, v, 'thin')) + say(81, 9.5, 'light of the sun', 'end', 2.7);
  // the sun at the right: the moon between is new; it goes round against the clock, seen from the north
  NAME.forEach((name, k) => {
    const a = k * 45 * Math.PI / 180;
    const [mx, my] = [x + r * Math.cos(a), y - r * Math.sin(a)];
    s += ring('line white', mx, my, 2.5) + path('solid', `M${n2(mx)} ${n2(my - 2.5)}A2.5 2.5 0 0 0 ${n2(mx)} ${n2(my + 2.5)}Z`);
    const [tx, ty] = [x + (r + 5) * Math.cos(a), y - (r + 5) * Math.sin(a)];
    s += say(tx + (k === 0 ? -0.6 : 0), ty + 1 + (k === 2 ? -0.6 : k === 6 ? 1 : 0), name, k === 0 || k === 1 || k === 7 ? 'start' : k === 2 || k === 6 ? 'middle' : 'end', 2.6);
  });
  return draw(66, s);
};

// three figures of real stars: hours and degrees of each, and how bright it is
const PLOUGH = [[11.062, 61.75, 1.8], [11.031, 56.38, 2.3], [11.897, 53.69, 2.4], [12.257, 57.03, 3.3], [12.9, 55.96, 1.8], [13.399, 54.93, 2.2], [13.792, 49.31, 1.9]];
const HUNTER = [[5.919, 7.41, 0.5], [5.419, 6.35, 1.6], [5.533, -0.3, 2.2], [5.604, -1.2, 1.7], [5.679, -1.94, 1.8], [5.796, -9.67, 2.1], [5.242, -8.2, 0.1]];
const SWAN = [[20.69, 45.28, 1.3], [20.37, 40.26, 2.2], [19.512, 27.96, 3.1], [20.77, 33.97, 2.5], [19.75, 45.13, 2.9]];
const star = ([x, y], mag) => ring('solid', x, y, Math.max(0.42, 1.3 - 0.27 * mag));
const joined = (at, ...ks) => ks.slice(1).map((k, i) => line('thin', at[ks[i]], at[k])).join('');

// facing north on an autumn evening: the pole over the horizon, the Plough under it
const plough = () => {
  const [x, y, s] = [50, 6, 0.95];
  const to = ([h, d]) => [x - (90 - d) * s * Math.sin((0.2 - h) * Math.PI / 12), y - (90 - d) * s * Math.cos((0.2 - h) * Math.PI / 12)];
  const at = PLOUGH.map(to);
  const pole = to([2.53, 89.26]);
  const five = [1, 2, 3, 4].map((k) => [at[0][0] + (pole[0] - at[0][0]) * k / 5, at[0][1] + (pole[1] - at[0][1]) * k / 5]);
  return draw(56, line('edge', [0, y + 47], [W, y + 47]) + say(x, y + 50.6, 'north', 'middle', 2.7) + say(0, y + 50.6, 'horizon', 'start', 2.7)
    + joined(at, 0, 1, 2, 3, 0) + joined(at, 3, 4, 5, 6) + line('lead', at[0], pole) + five.map(([a, b]) => line('line', [a - 1, b], [a + 1, b])).join('')
    + at.map((p, k) => star(p, PLOUGH[k][2])).join('') + star(pole, 0.6) + bold(pole[0] + 3, pole[1] + 1, 'the Pole Star') + say(five[1][0] + 4.4, five[1][1] + 0.6, 'five times') + say(five[1][0] + 4.4, five[1][1] + 4.1, 'the distance') + say(at[0][0] + 3, at[0][1] + 1, 'the front') + say(at[4][0] - 1, at[4][1] - 3.4, 'the handle', 'end') + person(8, y + 47));
};

// facing south: east at the left
const south = (h0, d0, s, x, y) => ([h, d]) => {
  const [a, b, c] = [(h - h0) * Math.PI / 12, d * Math.PI / 180, d0 * Math.PI / 180];
  const k = s * 360 / Math.PI / (1 + Math.sin(c) * Math.sin(b) + Math.cos(c) * Math.cos(b) * Math.cos(a));
  return [x - k * Math.cos(b) * Math.sin(a), y - k * (Math.cos(c) * Math.sin(b) - Math.sin(c) * Math.cos(b) * Math.cos(a))];
};

const orion = () => {
  const to = south(5.6, 0, 1.15, 42, 23);
  const at = HUNTER.map(to);
  const [dog, bull] = [to([6.752, -16.72]), to([4.599, 16.51])];
  return draw(48, joined(at, 0, 1, 2, 3, 4, 0) + joined(at, 4, 5, 6, 2) + line('lead', at[4], dog) + line('lead', at[2], bull) + at.map((p, k) => star(p, HUNTER[k][2])).join('') + star(dog, -1.4) + star(bull, 0.9)
    + bold(dog[0] - 3, dog[1] + 1, 'Sirius', 'end') + say(bull[0] + 2.4, bull[1] + 1, 'Aldebaran') + say(at[0][0] - 2.4, at[0][1] + 1, 'Betelgeuse, red', 'end') + say(at[6][0] + 2.4, at[6][1] + 1, 'Rigel, white') + say(at[2][0] + 3, at[2][1] + 2, 'the belt'));
};

const triangle = () => {
  const to = south(19.7, 30, 1.1, 40, 24);
  const at = SWAN.map(to);
  const [vega, altair] = [to([18.616, 38.78]), to([19.846, 8.87])];
  return draw(52, line('lead', at[0], vega) + line('lead', vega, altair) + line('lead', altair, at[0]) + joined(at, 0, 1, 2) + joined(at, 3, 1, 4) + at.map((p, k) => star(p, SWAN[k][2])).join('') + star(vega, 0) + star(altair, 0.8)
    + bold(vega[0] + 3, vega[1] + 1, 'Vega') + bold(at[0][0] - 3, at[0][1] + 1, 'Deneb', 'end') + bold(altair[0] - 3, altair[1] + 1, 'Altair', 'end') + say(at[3][0] - 2.4, at[3][1] + 1, 'the Swan', 'end'));
};

const lean = () => {
  // noon in June and in December, seen from the side
  const one = (x, high, name) => { const y = 27; const p = [x + 24 * Math.cos(high * Math.PI / 180), y - 24 * Math.sin(high * Math.PI / 180)]; return line('edge', [x - 7, y], [x + 28, y]) + person(x, y) + line('thin', [x, y - 4], p) + sun(...p, 2) + path('thin', `M${x + 11} ${y}A11 11 0 0 0 ${go([x + 11 * Math.cos(high * Math.PI / 180), y - 11 * Math.sin(high * Math.PI / 180)])}`) + say(x + 12, y - 3, `${high}\u00b0`, 'start', 2.7) + bold(x + 10, y + 5, name, 'middle', 2.7); };
  return draw(34, one(8, 64, 'noon in June') + one(51, 18, 'noon in December'));
};

/* --- the weather --- */

const born = () => {
  const y = 46;
  return draw(50, line('edge', [0, y], [W, y]) + sun(8, 7, 2.6) + many(16, 28, 4, (x) => arrow(x - 4, 14 + (x - 16) * 0.8, x + 5, 27 + (x - 16) * 0.8, 'thin')) + [34, 41, 48].map((x) => arrow(x, y - 2, x, 23, 'line')).join('') + cloud(41, 19, 30, 'edge white') + line('thin', [22, 20.5], [60, 20.5])
    + say(61.5, 21.5, 'here it is cool', 'start', 2.7) + say(61.5, 24.9, 'enough: drops', 'start', 2.7) + say(52, 33.5, 'air goes up, grows', 'start', 2.7) + say(52, 36.9, 'and cools, 1\u00b0', 'start', 2.7) + say(52, 40.3, 'each 100 metres', 'start', 2.7) + say(3, y - 2, 'warm ground', 'start', 2.7));
};

const lows = () => {
  const y = 38;
  return draw(44, line('edge', [0, y], [W, y]) + [14, 20, 26].map((x) => arrow(x, y - 3, x, 15, 'line')).join('') + cloud(20, 13, 26, 'edge white') + many(12, 28, 4, (x) => line('thin', [x, 15.5], [x - 1.4, 19])) + arrow(3, y - 2, 11, y - 2, 'line') + arrow(37, y - 2, 29, y - 2, 'line') + bold(20, y + 5, 'LOW: air goes up, clouds', 'middle', 2.7)
    + [56, 62, 68].map((x) => arrow(x, 12, x, y - 4, 'line')).join('') + sun(62, 6, 2.2) + arrow(53, y - 2, 45, y - 2, 'line') + arrow(71, y - 2, 79, y - 2, 'line') + bold(62, y + 5, 'HIGH: air sinks, clear', 'middle', 2.7));
};

const front = () => {
  const y = 34;
  return draw(41, line('edge', [0, y], [W, y]) + path('line', `M12 ${y}Q40 ${y - 5} 78 ${y - 25}`) + [[70, 9.5, 9], [59, 13.5, 11], [47, 18.5, 14], [33, 24.5, 17]].map(([x, v, w]) => cloud(x, v, w)).join('') + many(22, 40, 3, (x) => line('thin', [x, 26.5 + (x < 30 ? 0.6 : 0)], [x - 1.6, y - 1.4]))
    + arrow(4, y - 10, 13, y - 12.5) + say(0, y - 15.5, 'warm air', 'start', 2.7) + say(60, y - 5, 'cold air', 'middle', 2.7) + person(75, y) + bold(75, y + 4.6, 'you', 'middle', 2.7) + arrow(20, y + 4, 36, y + 4) + say(38, y + 5, 'all of it comes on', 'start', 2.7));
};

/* --- the WiFi --- */

const X = (ch) => 12.5 + 5 * (ch - 1);
const hump = (ch, h, y, cls = 'line', half = 2.2) => path(cls, `M${n2(X(ch - half))} ${y}C${n2(X(ch - half * 0.72))} ${y} ${n2(X(ch - half * 0.78))} ${y - h} ${n2(X(ch - half * 0.42))} ${y - h}H${n2(X(ch + half * 0.42))}C${n2(X(ch + half * 0.78))} ${y - h} ${n2(X(ch + half * 0.72))} ${y} ${n2(X(ch + half))} ${y}`);
const channels = () => draw(57, line('edge', [0, 20], [W, 20]) + [1, 6, 11].map((c) => hump(c, 13, 20) + bold(X(c), 5.6, c, 'middle')).join('') + many(1, 13, 1, (c) => line('thin', [X(c), 20], [X(c), 21.3]) + say(X(c), 24.6, c, 'middle', 2.6))
  + line('edge', [0, 44], [W, 44]) + hump(1, 12, 44) + hump(3, 14, 44) + hump(4, 9, 44) + hump(6, 13, 44) + hump(8, 11, 44) + many(1, 13, 1, (c) => line('thin', [X(c), 44], [X(c), 45.3]) + say(X(c), 48.6, c, 'middle', 2.6)) + bold(X(6), 28.6, 'side by side', 'middle', 2.7) + bold(X(6), 52.8, 'all in each other\u2019s way', 'middle', 2.7));

const loud = () => {
  const [a, x] = ruler(8, 4, 78, -95, -35, 1, 10, '');
  const part = (from, to, name, bars) => { const m = (x(from) + x(to)) / 2; return line('line', [x(to), 10], [x(to), 14]) + [0, 1, 2, 3].map((k) => box(k < bars ? 'solid' : 'thin', m - 3.4 + k * 1.8, 20 - 1.4 * (k + 1), 1.2, 1.4 * (k + 1), 0)).join('') + say(m, 24.2, name, 'middle', 2.7); };
  return draw(26, a + line('line', [x(-95), 12], [x(-35), 12]) + part(-95, -78, 'hardly', 1) + part(-78, -67, 'weak', 2) + part(-67, -55, 'good', 3) + part(-55, -35, 'very good', 4) + line('line', [x(-95), 10], [x(-95), 14]));
};

const talk = () => {
  const [l, r] = [17, 66];
  const step = (k, text, back) => { const y = 14 + k * 5.6; return (back ? arrow(r, y, l, y + 2.6) : arrow(l, y, r, y + 2.6)) + `<rect class="paper" x="${41.5 - text.length * 0.72}" y="${y - 0.7}" width="${text.length * 1.44}" height="4"/>` + say(41.5, y + 2.3, text, 'middle', 2.7); };
  return draw(66, radar(9.5, 1) + server(60, 0.8) + line('thin', [l, 11], [l, 65]) + line('thin', [r, 12], [r, 65])
    + ['Are you there?', 'I am.', 'Let us agree on a secret.', 'Here is who I am, and my half.', 'Here is mine. Agreed.', 'Agreed.'].map((t, k) => step(k, t, k % 2)).join('') + step(6, 'Which planes are near me?') + step(7, 'These.', true) + step(8, 'More of them.', true));
};

const journey = () => {
  const y = 44;
  return draw(50, line('edge', [0, y], [W, y]) + plane(9, 7, 90, 0.4) + waves(13, 10, 140, [2.4, 4.2, 6]) + mast(23, y - 7.5) + house(17.5, y, 11) + say(23, y + 4.2, 'a receiver', 'middle', 2.7) + arrow(28, y - 14, 39.5, 19) + server(41, 7) + say(47, 4.8, 'the server', 'middle', 2.7) + arrow(54.500, 16, 62, 27)
    + house(58, y, 21) + box('line white', 62, y - 5, 5, 1.8, 0.3) + path('line', `M63 ${y - 5}v-2M66 ${y - 5}v-2`) + say(68.5, y + 4.2, 'your home', 'middle', 2.7) + `<g transform="translate(69.500 ${y - 6}) scale(0.5)">${radar(0, 0)}</g>` + say(15.5, 5, 'who, where,', 'start', 2.7) + say(15.5, 8.4, 'how high,', 'start', 2.7) + say(19, 11.8, 'how fast', 'start', 2.7) + say(61.5, 18.5, 'router, WiFi', 'start', 2.7));
};

/* --- the planes --- */

const curve = () => {
  const [x, r] = [41, 150];
  const g = (dx) => 33 + (r - Math.sqrt(r * r - dx * dx));
  const pts = many(-41, 41, 2, (v) => `${v === -41 ? 'M' : 'L'}${n2(x + v)} ${n2(g(v))}`);
  return draw(43, path('edge', pts) + mast(10, g(-31), 7) + say(10, g(-31) + 4.6, 'receiver', 'middle', 2.7) + line('line', [10, g(-31) - 7], [W, 15.4]) + plane(70, 8, 90, 0.36) + say(66, 5, 'heard', 'end', 2.7) + plane(74, 28, 90, 0.26) + say(70, 28.8, 'not heard', 'end', 2.7) + say(41, 40, 'the Earth is round', 'middle', 2.7));
};

const drift = () => {
  const [x, y] = [18, 33];
  return draw(40, plane(x, y, 62, 0.55) + arrow(x + 4, y - 2, x + 46, y - 24, 'thin') + arrow(x + 4.4, y - 1, x + 50, y - 9, 'line') + [4, 11, 18].map((v) => arrow(v, 6, v + 2.6, 14, 'line')).join('') + bold(4, 4, 'wind') + say(x + 26, y - 21, 'where its nose points', 'middle', 2.7) + bold(x + 26, y + 0.5, 'where it goes: its track', 'middle', 2.7));
};

const levels = () => {
  const lane = (k, fl, east) => { const y = 6 + k * 7.4; return line('thin', [12, y + 2.6], [W - 12, y + 2.6]) + say(0, y + 1, fl, 'start', 2.8) + plane(east ? 30 : 52, y, east ? 90 : 270, 0.3) + arrow(east ? 35 : 47, y, east ? 44 : 38, y, 'thin') + say(W, y + 1, east ? 'east' : 'west', 'end', 2.7); };
  return draw(33, [['FL380', 0], ['FL370', 1], ['FL360', 0], ['FL350', 1]].map(([f, e], k) => lane(k, f, e)).join('') + arrow(18, 16.2, 18, 22.800) + say(20, 20, '1,000 feet', 'start', 2.7));
};

/* --- the ships --- */

const lights = () => {
  const [x, y, r] = [30, 28, 20];
  const arc = (from, to, q, cls) => path(cls, `M${go(at(x, y, q, from))}A${q} ${q} 0 ${to - from > 180 ? 1 : 0} 1 ${go(at(x, y, q, to))}`);
  const cut = (d) => line('thin', at(x, y, 6.6, d), at(x, y, r + 1.4, d));
  return draw(56, path('edge white', `M${x} ${y - 9}L${x + 3} ${y - 4}V${y + 8}H${x - 3}V${y - 4}Z`) + arc(0, 112.5, r, 'edge') + arc(247.5, 360, r, 'edge') + arc(112.5, 247.5, r, 'line') + [0, 112.5, 247.5].map(cut).join('')
    + bold(x + r * 0.72 + 9, y - 13, 'GREEN') + say(x + r * 0.72 + 9, y - 9.6, 'her right side,') + say(x + r * 0.72 + 9, y - 6.2, 'starboard') + bold(0, y - 16, 'RED') + say(0, y - 12.6, 'her left,') + say(0, y - 9.2, 'port') + bold(x, y + r + 4.4, 'WHITE, from behind', 'middle') + say(53, y + 11, 'white on the masts') + say(53, y + 14.4, 'too, from ahead'));
};

const ais = () => {
  const y = 31;
  return draw(37, sea(y, 0, 58) + ship(4, y, 1.3, 'edge white') + waves(15, y - 11, 50, [2.6, 4.6, 6.6]) + path('edge', `M58 ${y}Q60 ${y - 7} 66 ${y - 7}H${W}`) + mast(68, y - 7, 11) + waves(66, y - 18, 290, [2.6, 4.6, 6.6]) + say(W, y - 3, 'a receiver', 'end', 2.7) + say(0, 6, 'name, place, speed, course', 'start', 2.7) + say(0, 9.4, 'every few seconds', 'start', 2.7) + say(29, y + 5, '30 to 60 km over the water', 'middle', 2.7));
};

module.exports = { plough, orion, triangle, miles, minute, logline, degrees, pressures, mercury, heights, dome, sundown, month, lean, born, lows, front, channels, loud, talk, journey, curve, drift, levels, lights, ais };
