// What is on the board's screen, drawn in lines over the real screen's own places: 800 by 480 points. The planes and the
// ships are made up. Pens are in points here: mm says how many of them a millimetre of the paper is.
const { esc } = require('../sheet.js');

const PLANE = 'M0-10 C1.2-10 1.7-8 1.7-6 L1.7-3 L10 3 L10 5 L1.7 2.6 L1.3 7 L4 9 L4 10.4 L0 9.4 L-4 10.4 L-4 9 L-1.3 7 L-1.7 2.6 L-10 5 L-10 3 L-1.7-3 L-1.7-6 C-1.7-8-1.2-10 0-10Z';
const plane = (x, y, deg, s = 1, cls = 'solid') => `<path class="${cls}" transform="translate(${x} ${y}) rotate(${deg}) scale(${s})" d="${PLANE}"/>`;
const say = (x, y, size, text, side = 'start', gap = 0) => `<text class="glass" x="${x}" y="${y}" font-size="${size}" text-anchor="${side}"${gap ? ` letter-spacing="${gap}"` : ''}>${esc(text)}</text>`;
const ring = (cls, x, y, r, dash = '') => `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const path = (cls, d, dash = '') => `<path class="${cls}" d="${d}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const box = (cls, x, y, w, h, r) => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
const at = (x, y, r, deg) => [x + r * Math.sin(deg * Math.PI / 180), y - r * Math.cos(deg * Math.PI / 180)];
const ticks = (x, y, r, step, len) => Array.from({ length: 360 / step }, (_, i) => path('thin', `M${at(x, y, r, i * step).join(' ')}L${at(x, y, r + len(i * step), i * step).join(' ')}`)).join('');
const wrap = (inside, mm) => `<g style="--mm: ${mm}px">${inside}</g>`;

/* --- the window RADAR --- */

function radar(mm) {
  const [cx, cy, R] = [247, 240, 223];
  let s = ring('line', cx, cy, R) + ring('thin', cx, cy, 166) + ring('thin', cx, cy, 83) + ticks(cx, cy, R, 10, (a) => (a % 30 ? 4 : 10));
  // the beam, and what it leaves behind
  for (let i = 0; i < 9; i++) {
    const [x, y] = at(cx, cy, R, 318 - i * 4.2);
    s += path(i ? 'thin' : 'line', `M${cx} ${cy}L${x} ${y}`, i ? `${13 - i} ${2 + i * 1.7}` : '');
  }
  s += say(cx, 13, 14, 'N', 'middle') + say(cx, 479, 14, 'S', 'middle') + say(12, 245, 14, 'W', 'middle') + say(482, 245, 14, 'E', 'middle');
  s += `<rect class="paper" x="${cx + 1}" y="66" width="52" height="17"/>${say(cx + 5, 79, 14, '20 KM')}<rect class="paper" x="${cx + 1}" y="149" width="24" height="17"/>${say(cx + 5, 162, 14, '10')}`;
  for (const [x, y, d, a, b] of [[338, 118, 40, 'OWL9J', '280 42'], [300, 200, 100, 'OWL733', '370 47'], [186, 330, 20, 'OWL412', '240 40'], [372, 300, 300, 'OWL501', 'GND 01'], [268, 362, 200, 'OWLG21', '046 05'], [384, 208, 250, 'OWLR44', '012 09']]) {
    const [ax, ay] = at(x, y, 13, d);
    const [bx, by] = at(x, y, 38, d);
    s += path('thin', `M${ax} ${ay}L${bx} ${by}`) + `<rect class="paper" x="${x + 14}" y="${y - 12}" width="56" height="29"/>` + plane(x, y, d, 1.15) + say(x + 16, y, 14, a) + say(x + 16, y + 14, 14, b);
  }
  s += `<path class="solid" transform="translate(${at(cx, cy, R - 7, 253).join(' ')}) rotate(253)" d="M0-7L6 6H-6Z"/>`;
  s += box('line', 494, 202, 18, 75, 5) + [231, 240, 249].map((y) => ring('solid', 503, y, 2.2)).join('');
  const [L, M] = [520, 792];
  const key = (x, y, w, h, t) => box('line', x, y, w, h, 5) + (t ? say(x + w / 2, y + h / 2 + 6.5, 18, t, 'middle') : '');
  s += say(L, 41, 30, '13:26') + say(714, 41, 18, '12 PLANES', 'end') + say(L, 68, 18, 'TRENCIN') + key(728, 16, 64, 56, 'HOME');
  s += say(L, 105, 17, 'FOUND BY THE BEAM') + say(L, 153, 46, 'OWL501') + say(L, 180, 18, 'A319  OW-AFG') + plane(768, 137, 20, 2.2, 'line');
  s += say(L, 228, 30, '0') + say(L, 250, 17, 'FEET') + say(690, 228, 30, '14', 'end') + say(708, 250, 17, 'KNOTS', 'end') + say(M, 228, 30, '12.1', 'end') + say(M, 250, 17, 'KM', 'end');
  s += path('thin', `M${L} 266H${M}`) + say(L, 298, 17, 'NEAREST') + say(714, 298, 17, 'FEET', 'end') + say(M, 298, 17, 'KM', 'end');
  [['OWL620', '34,000', '7.5', 230], ['OWL77H', '39,000', '9.1', 45], ['OWL205', '6,700', '9.7', 120]].forEach(([a, b, c, d], i) => {
    const y = 326 + 29 * i;
    s += plane(L + 9, y - 6, d, 0.9) + say(L + 26, y, 18, a) + say(714, y, 18, b, 'end') + say(M, y, 18, c, 'end');
  });
  s += box('line', L, 408, 60, 55, 5) + say(L + 30, 438, 17, 'PAGE', 'middle') + Array.from({ length: 5 }, (_, i) => path(i ? 'thin' : 'line', `M${526 + i * 10} 450h7`)).join('');
  s += box('line', 590, 408, 132, 55, 5) + say(607, 443, 28, '−', 'middle') + say(705, 443, 28, '+', 'middle') + say(656, 437, 27, '26', 'middle') + say(656, 456, 15, 'KM', 'middle') + key(732, 408, 60, 55, 'SET');
  return wrap(s, mm);
}

/* --- the desk: a map with the little windows on it --- */

const owl = (x, y) => ring('line white', x, y, 50) + ring('thin', x, y, 45) + ring('line', x, y, 36)
  + path('line white', `M${x - 25} ${y - 37}L${x - 22} ${y - 14}L${x - 9} ${y - 21}ZM${x + 25} ${y - 37}L${x + 22} ${y - 14}L${x + 9} ${y - 21}Z`)
  + [-12.5, 12.5].map((d) => ring('line white', x + d, y - 1, 11) + ring('thin', x + d, y - 1, 7) + ring('solid', x + d, y - 1, 3.8)).join('') + path('solid', `M${x - 4} ${y + 9}h8l-4 7Z`);

const gear = (x, y) => {
  const p = Array.from({ length: 8 }, (_, i) => [[-9, 7.2], [-6, 10], [6, 10], [9, 7.2]].map(([d, r], k) => `${i || k ? 'L' : 'M'}${at(x, y, r, i * 45 + d).map((v) => v.toFixed(2)).join(' ')}`).join('')).join('');
  return box('line white', x - 17, y - 14, 34, 28, 5) + path('line', `${p}Z`) + ring('line', x, y, 3.4);
};

function desk(mm) {
  let s = '';
  // the map under it: a river, roads, how far it is
  s += path('line', 'M232 330C262 318 270 286 300 282S352 316 380 300S418 250 452 262S520 318 568 300') + path('line', 'M232 342C266 330 276 297 303 293S354 327 384 311S421 262 450 273S518 330 568 312');
  s += path('thin', 'M232 210L310 226L372 212L446 236L568 196M300 0L316 90L310 226L342 420M446 236L470 330L540 480M372 212L402 130L470 60L486 0M232 420L342 420L420 400L470 330L568 372');
  s += ring('thin', 400, 237, 92, '4 5') + ring('thin', 400, 237, 184, '4 5') + ring('line white', 400, 237, 8) + ring('solid', 400, 237, 2.4);
  s += '<rect class="paper" x="452" y="312" width="50" height="18"/>' + say(455, 326, 14, '10 KM');
  for (const [x, y, d, a] of [[468, 170, 60, 'OWL9J 28000'], [300, 254, 320, 'OWL412 24000'], [424, 372, 200, 'OWL77H 39000']]) {
    s += `<rect class="paper" x="${x + 12}" y="${y - 4}" width="${a.length * 7.9 + 4}" height="17"/>` + plane(x, y, d, 1.15) + say(x + 14, y + 9, 13, a);
  }
  s += '<rect class="paper" x="318" y="456" width="164" height="22"/>' + say(400, 473, 14, '© OpenStreetMap', 'middle');
  s += '<rect class="paper" x="0" y="0" width="800" height="42"/>' + say(10, 29, 21, 'TRENCIN', 'start', 0.5) + say(124, 28, 14, '0.19 / 7"') + say(718, 28, 20, '13:26', 'end') + gear(774, 21);
  s += [8, 11, 14, 17].map((h, i) => box('line white', 726 + i * 6, 29 - h, 4, h, 0.8)).join('') + owl(400, 56) + '<rect class="paper" x="366" y="111" width="68" height="18"/>' + say(400, 126, 15, 'OWLOS', 'middle', 1.5);
  const tile = (x, y, name, right, foot) => box('line white', x, y, 224, 206, 15) + say(x + 14, y + 23, 15, name, 'start', 1.5) + say(x + 209, y + 23, 15, right, 'end', 1) + say(x + 209, y + 194, 10, foot, 'end', 1.4);
  const words = (x, y, rows, gap = 38) => rows.map(([a, b], i) => say(x, y + i * gap, 10, a, 'start', 1.4) + say(x, y + 18 + i * gap, 15, b, 'start', 0.4)).join('');
  s += tile(8, 44, 'RADAR', '12 PLANES', 'ADSB.LOL') + ring('line', 89, 162, 64) + ring('thin', 89, 162, 42, '3 3') + ring('thin', 89, 162, 21, '3 3') + ticks(89, 162, 64, 30, () => 5) + say(89, 89, 14, 'N', 'middle');
  s += path('line', `M89 162L${at(89, 162, 64, 285).join(' ')}`) + [265, 272, 279].map((d, i) => path('thin', `M89 162L${at(89, 162, 64, d).join(' ')}`, `${4 + i * 2} ${5 - i}`)).join('') + plane(104, 132, 40, 0.8) + plane(70, 186, 200, 0.8) + plane(122, 176, 280, 0.8);
  s += say(165, 106, 10, 'NEAREST', 'start', 1.4) + [['OWL620', '7.5 KM'], ['OWL77H', '9.1 KM'], ['OWL205', '9.7 KM']].map(([a, b], i) => say(165, 126 + i * 38, 15, a) + say(165, 142 + i * 38, 14, b)).join('');
  s += tile(8, 258, 'SKY', 'SUN 15°', 'ON BOARD') + ring('line', 89, 364, 54) + say(89, 306, 10, 'N', 'middle') + say(89, 430, 10, 'S', 'middle') + say(28, 368, 10, 'E', 'middle') + say(152, 368, 10, 'W', 'middle');
  s += [[70, 336, 82, 344, 92, 338, 104, 346], [108, 366, 118, 376, 112, 388], [56, 372, 66, 380, 76, 374]].map((p) => path('thin', `M${p.join(' ')}`) + p.reduce((o, v, i) => (i % 2 ? o + ring('solid', p[i - 1], v, 1.7) : o), '')).join('') + ring('line white', 79, 408, 5.5) + ticks(79, 408, 7.5, 45, () => 4);
  s += words(165, 320, [['SUNSET', '15:43'], ['SUNRISE', '07:44'], ['DAY', '7:58']]);
  s += tile(568, 44, 'WEATHER', '-2° · 0.6', 'OPEN-METEO') + ring('line', 649, 150, 68) + ring('line', 649, 150, 56) + ticks(649, 150, 56, 15, () => 12) + say(649, 108, 10, '12', 'middle') + say(649, 202, 10, '00', 'middle') + ring('line white', 630, 91, 5) + path('line', 'M649 150L634 104') + say(649, 158, 12, '13:26', 'middle');
  s += words(725, 106, [['FEELS', '-6°'], ['WIND', '14'], ['PRESSURE', '1018']]);
  s += tile(568, 258, 'SHIPS', '9 SHIPS', 'OPEN WATERS') + ring('line', 649, 376, 62) + ring('thin', 649, 376, 41, '3 3') + ring('thin', 649, 376, 20, '3 3') + ticks(649, 376, 62, 30, () => 5) + say(649, 305, 14, 'N', 'middle');
  s += [[668, 352, 40], [630, 398, 120], [676, 392, 300], [628, 356, 200]].map(([x, y, d]) => `<path class="solid" transform="translate(${x} ${y}) rotate(${d})" d="M0-8L3.500-2V6H-3.500V-2Z"/>`).join('') + words(725, 320, [['SHIPS', '9'], ['MOVING', '4'], ['NEAREST', '3.2 KM']]);
  s += box('line white', 317, 424, 51, 30, 7) + say(342.5, 444, 15, 'MAP', 'middle', 0.8) + box('line white', 378, 424, 105, 30, 7) + say(431, 444, 15, 'WIFI SCAN', 'middle', 0.8);
  return wrap(s, mm);
}

module.exports = { radar, desk, plane, say, ring, path, box, at, ticks, wrap, owl };
