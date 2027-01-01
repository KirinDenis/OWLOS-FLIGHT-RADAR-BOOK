// What is on the CYD's screen, drawn in lines over the real screen's own places: the desk of the 320 by 240 one in points of a
// third, of the 480 by 320 one in points of a half (both 960 wide), and the pages a new board begins with, in its own points.
const { plane, say, ring, path, box, at, ticks, wrap, owl } = require('../7in/glass.js');

/* --- the little pictures on the desk's plates, round 0 0 --- */

const ICONS = {
  RADAR: () => ring('line', 0, 0, 57) + ring('thin', 0, 0, 38, '4 4') + ring('thin', 0, 0, 19, '4 4') + ticks(0, 0, 57, 30, () => 5) + path('line', 'M0 0H57') + [-7, -14, -21].map((d) => path('thin', `M0 0L${at(0, 0, 57, 90 + d).join(' ')}`, '6 5')).join('')
    + plane(-22, -22, 40, 0.9) + plane(14, 26, 290, 0.9) + plane(24, -34, 160, 0.9),
  MAP: () => path('thin', 'M-46-52L-20-30L18-56L52-60M-20-30L-34 4L-10 30L-36 58M-34 4L-56-6M18-56L26-14L-10 30L34 48M26-14L56-24M-10 30L-56 34') + path('line', 'M-56 26C-40 34-26 22-12 34S22 52 54 40M-56 33C-40 41-26 29-12 41S22 59 54 47') + path('line white', 'M0 24C-14 4-18-3-18-12A18 18 0 1 1 18-12C18-3 14 4 0 24Z') + ring('solid', 0, -12, 6),
  'WIFI SCAN': () => path('line', 'M-24 60L-3-14H3L24 60M-19 42L13 20M19 42L-13 20M-10 10H10M-24 60H24M-16 32H16') + ring('solid', 0, -20, 7) + [18, 28, 38].map((r) => path('line', `M${at(0, -20, r, 50).join(' ')}A${r} ${r} 0 0 1 ${at(0, -20, r, 130).join(' ')}M${at(0, -20, r, 230).join(' ')}A${r} ${r} 0 0 1 ${at(0, -20, r, 310).join(' ')}`)).join(''),
  WEATHER: () => ring('line white', -16, -14, 17) + ticks(-16, -14, 22, 45, () => 11) + path('line white', 'M-22 30C-40 30-40 6-22 6C-20-10 4-16 12 0C26-8 40 2 36 14C48 18 44 30 34 30Z'),
  SKY: () => { const p = [[-52, -4], [-34, -30], [-4, -36], [22, -28], [46, -20], [40, 6], [10, 10], [-10, -6], [22, 32], [24, 58]]; return path('line', `M${p.slice(0, 6).join('L')}L${p[6]}L${p[7]}L${p[0]}M${p[2]}L${p[7]}M${p[3]}L${p[6]}M${p[6]}L${p[8]}L${p[9]}`) + p.map(([x, y]) => ring('solid', x, y, 4.6)).join(''); },
  SHIPS: () => path('line white', 'M-30 0L0-10L30 0L22 34H-22ZM-18-4V-22H18V-4M-8-22V-36H8V-22') + path('line', 'M0-10V34') + [42, 52].map((y) => path('line', `M-50 ${y}q8-8 16 0t16 0t16 0t16 0t16 0t16 0`)).join(''),
};

/* --- the desk --- */

// each plate: its edge, where its words begin, where its little picture is; the right ones are the left ones in a mirror
const D28 = {
  size: [960, 720], letters: [40, 30], owl: [481, 388, 2.1], foot: [481, 666, 696, 'ALL OK'],
  bar: [['0.19', 40], ['UP 2:14', 165], ['IN 9.1M', 345], ['OUT 1.2M', 525], ['13:26', 722]], bars: 832, gear: 921, wires: [103, 126, 0],
  plates: [
    ['RADAR', 'M62 68H135L146 62H232L242 70L378 73L371 242L352 268L50 262V140L44 130L50 85Z', 187, 143, ['ADSB.LOL', '12 PLANES'], [120, 168, 1]],
    ['MAP', 'M32 288L340 297L343 318L331 470L318 490H264L255 496H170L160 490L22 487L10 470L8 362L14 350L17 305Z', 148, 361, ['OSM TILES', '200'], [78, 388, 1]],
    ['WIFI SCAN', 'M64 509L362 514L378 530L369 690L350 706H216L206 716H126L116 709L62 704L46 690V602L41 590V560L50 526Z', 187, 583, ['OWN RADIO', '6 HEARD'], [116, 602, 0.92]],
    ['WEATHER', 0, 615, 143, ['OPEN-METEO', '-2\u00b0'], [848, 160, 1]],
    ['SKY', 1, 652, 361, ['ON BOARD', 'MOON 71%'], [882, 382, 1]],
    ['SHIPS', 2, 615, 581, ['OPEN WATERS', '9 SHIPS'], [858, 600, 0.86]],
  ],
};
const D35 = {
  size: [960, 640], letters: [27, 20], owl: [481, 345, 1.94], foot: [481, 597, 622, 'ALL ANSWERING'],
  bar: [['0.19', 33], ['3.5"', 146], ['UP 2:14', 250], ['IN 9.1M', 418], ['OUT 1.2M', 575], ['13:26', 748]], bars: 846, gear: 926, wires: [141, 178, 1],
  plates: [
    ['RADAR', 'M58 60H120L130 54H210L220 62L340 65L333 215L318 240L50 236V126L45 116L50 76Z', 168, 131, ['ADSB.LOL', '12 PLANES'], [109, 149, 0.88]],
    ['MAP', 'M24 255L300 261L304 280L293 412L280 430H236L226 438H152L142 434L20 432L8 416L6 318L11 306L14 272Z', 132, 325, ['OSM TILES', '200 \u00b7 0.8 S'], [64, 340, 0.9]],
    ['WIFI SCAN', 'M58 450L322 454L340 470L333 612L316 626H200L190 634H114L104 628L56 624L45 610V530L40 520V494L46 466Z', 168, 521, ['OWN RADIO', '6 HEARD'], [107, 538, 0.84]],
    ['WEATHER', 0, 648, 131, ['OPEN-METEO', '-2\u00b0 PARTLY'], [860, 138, 0.86]],
    ['SKY', 1, 687, 325, ['ON BOARD', 'MOON 71%'], [886, 338, 0.9]],
    ['SHIPS', 2, 648, 521, ['OPEN WATERS', '9 SHIPS'], [854, 536, 0.86]],
  ],
};

// what keeps its pens as they are when it is drawn larger or smaller
const grown = (x, y, k, mm, inside) => `<g transform="translate(${x} ${y}) scale(${k})" style="--mm: ${mm / k}px">${inside}</g>`;
const gear = (x, y) => path('line', `${Array.from({ length: 8 }, (_, i) => [[-9, 12], [-6, 17], [6, 17], [9, 12]].map(([d, r], k) => `${i || k ? 'L' : 'M'}${at(x, y, r, i * 45 + d).map((v) => v.toFixed(1)).join(' ')}`).join('')).join('')}Z`) + ring('line', x, y, 6);

function desk({ size: [W, H], letters: [big, small], owl: [ox, oy, k], foot, bar, bars, gear: gx, wires: [far, side, bent], plates }, mm) {
  const R = 60 * k;
  let s = ring('thin', ox, oy, 470, '9 7');
  for (const [i, dy] of [[1, -0.95], [-1, -0.95], [1, 0.95], [-1, 0.95]]) {
    const from = [ox + i * far, oy + dy * R * 1.86];
    s += path('line', `M${from.join(' ')}C${from[0] - i * 58} ${from[1]} ${ox + i * R * 0.18} ${oy + dy * R * 1.35} ${ox + i * R * 0.46} ${oy + dy * R * 0.94}`);
  }
  s += [-1, 1].map((i) => path('line', bent ? `M${ox + i * side} ${oy}C${ox + i * (side - 26)} ${oy} ${ox + i * R * 1.12} ${oy - R * 0.2} ${ox + i * R * 0.86} ${oy - R * 0.38}` : `M${ox + i * side} ${oy}H${ox + i * R * 0.94}`)).join('') + ring('edge white', ox, oy, R * 0.94) + ring('thin', ox, oy, R * 0.76, '5 5') + grown(ox, oy, k * 0.72, mm, owl(0, 0));
  s += say(ox, foot[1], big * 0.94, 'OWLOS', 'middle') + say(ox, foot[2], small * 0.92, foot[3], 'middle');
  for (const [name, edge, x, y, lines, [px, py, pk]] of plates) {
    s += typeof edge === 'string' ? path('line white', edge) : `<g transform="translate(${W} 0) scale(-1 1)">${path('line white', plates[edge][1])}</g>`;
    s += say(x, y, name === 'WIFI SCAN' && big > 30 ? small : big, name) + lines.map((t, i) => say(x, y + big * 0.98 + i * small * 1.28, small, t)).join('') + grown(px, py, pk, mm, ICONS[name]());
  }
  s += `<rect class="paper" width="${W}" height="${big + 14}"/>` + path('thin', `M0 ${big + 14}H${W}`) + bar.map(([t, x]) => say(x, big * 0.9, small, t)).join('') + [8, 14, 21, 28].map((h, i) => box(i < 3 ? 'solid' : 'thin', bars + i * 11, big * 0.95 - h * big / 40, 7, h * big / 40, 0)).join('') + gear(gx, big * 0.68);
  return wrap(s, mm);
}
const desk28 = (mm) => desk(D28, mm);
const desk35 = (mm) => desk(D35, mm);

/* --- the first pages, 320 by 240 points --- */

const small = (x, y, text, size = 8.4) => say(x, y, size, text, 'middle');
const cross = (x, y, now) => path(now ? 'edge' : 'thin', `M${x - 14} ${y}h28M${x} ${y - 14}v28`, now ? '' : '2 2') + ring(now ? 'edge' : 'thin', x, y, 6) + (now ? ring('thin', x, y, 17) : '');
const CROSSES = [[30, 30], [290, 30], [290, 210], [30, 210], [160, 120]];

// the page that asks for the crosses: the first of them lit, the places of the others dotted, each with its number
function crosses(mm, name = 'ILI9341 V2') {
  let s = CROSSES.map(([x, y], i) => cross(x, y, i === 0) + say(x + (x > 200 ? -22 : 22), y + 4, 13, `${i + 1}`, 'middle')).join('');
  s += small(160, 158, 'TOUCH ALIGNMENT', 15) + small(160, 174, 'PRESS AND HOLD THE CENTRE OF THE CROSS') + small(160, 188, 'POINT 1 OF 5') + small(160, 202, 'SCREEN WRONG? PRESS BOOT') + small(160, 213, `NOW ${name}   HOLD BOOT: SKIP`);
  return wrap(s, mm);
}

// the card of the first eight seconds, on the desk
function card(mm, name = 'ILI9341 V2') {
  const [x, y, w, h] = [82, 160, 156, 32];
  return `${desk(D28, mm * 3).replace('<g ', '<g transform="scale(0.33333)" ')}${wrap(path('edge white', `M${x + 6} ${y}H${x + w}V${y + h - 6}L${x + w - 6} ${y + h}H${x}V${y + 6}Z`) + small(160, y + 13, 'SCREEN WRONG? PRESS BOOT') + small(160, y + 23.5, `NOW ${name}`) + path('line', `M${x + 8} ${y + h - 4.5}h92`), mm)}`;
}

module.exports = { ICONS, grown, desk28, desk35, crosses, card, small, cross, ring, path, box, say, wrap, D28, D35 };
