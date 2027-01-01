// A screen of the e-paper board as a drawing: screen('radar', mm). What the radar paints point by point is not on its list and is
// drawn here: the land, the plates of the desk, the night on the graphs. Its two greys are lines across, the closer the darker.
// Units: the screen's own points, 400 by 300
const fs = require('fs');
const path = require('path');
const { strokes, hatched } = require('../strokes.js');
const { box, ring, path: line } = require('../7in/glass.js');
const W7 = require('../7in/windows.js');
const { ICONS, grown } = require('../cyd/glass.js');

const DARK = 0.42;
const LIGHT = 0.85;
const block = (x, y, w, h) => [`M${x} ${y}h${w}v${h}h${-w}Z`, [x, y, w, h]];
const tint = (mm, tone, d, about, rule) => hatched(d, about, mm * tone, rule);
const calls = (list) => list.split('\n').map((l) => l.split(' ')).filter((p) => p.length > 4);

/* --- the strip at the right: what each third of it does, the one that is pressed black --- */

const KEYS = 372;
const blank = (list) => list.replace(/( fill 372 \d+ 28 \d+) 255 255/g, '$1 0 255');   // their grey left out: the words are read
const thirds = [0, 101, 201].map((y) => box('line', KEYS, y + 0.5, 27.5, 98, 0)).join('');

/* --- the land under the planes, drawn from memory: home at x y, so many points a kilometre --- */

function ground(id, shape, x, y, km, letters, names = /./) {
  const all = W7.land().replace(/<text[^>]*>([^<]*)<\/text>/g, (t, n) => (names.test(n) ? t : '')).replace(/font-size="\d+"/g, `font-size="${(letters / km * 9.5).toFixed(1)}"`).replace(/stroke-width: ([\d.]+)/g, (_, n) => `stroke-width: ${(n * 0.75 / km * 9.5).toFixed(1)}`);
  return `<clipPath id="${id}">${shape}</clipPath><g clip-path="url(#${id})"><g transform="translate(${x} ${y}) scale(${(km / 9.5).toFixed(3)}) translate(-233 -240)">${all}</g></g>`;
}

/* --- RADAR and SHIPS --- */

// the shadow of a square in the key and in the list: as far off as the plane is high, 0 to 3 steps
const HIGH = { GND: 0, '<10K': 1, '<25K': 2, HIGH: 3 };
const step = (words) => HIGH[words] ?? (/^FL/.test(words) ? (Number(words.slice(2)) < 250 ? 2 : 3) : 1);
function squares(list, mm) {
  const all = calls(list);
  return all.map((p, i) => {
    if (p[2] !== 'fill' || p[5] !== '7' || p[6] !== '7' || p[7] !== '16711680') {
      return '';
    }
    const [x, y] = [Number(p[3]), Number(p[4])];
    const said = all.slice(i + 1, i + 4).filter((q) => q[2] === 'print').map((q) => q.slice(10).join(' ')).find((w) => /^(GND|<|HIGH|FL\d|\d+$)/.test(w));
    const n = step(said);
    return n ? tint(mm, 0.3, ...block(x + n, y + n, 7, 7)) : '';
  }).join('');
}
const [CX, CY, R] = [144, 150, 118];
const rim = (mm, r = R + 9) => tint(mm, 0.5, `M${CX - r} ${CY}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0ZM${CX - R} ${CY}a${R} ${R} 0 1 0 ${2 * R} 0a${R} ${R} 0 1 0 ${-2 * R} 0Z`, [CX - r, CY - r, 2 * r, 2 * r], ' clip-rule="evenodd"');
const scope = (mm, list) => ({ under: ground('circle', `<circle cx="${CX}" cy="${CY}" r="${R}"/>`, CX, CY, R / 25, 8.5, /Dub/) + rim(mm) + squares(list, mm) });

/* --- MAP: whose the map is --- */

const land = () => ground('sheet', `<rect x="0" y="0" width="${KEYS}" height="300"/>`, 200, 150, 11.6, 8.6);
const whose = `<rect class="paper" x="246" y="286" width="126" height="14"/><text class="bold" x="248" y="297" font-size="10" textLength="122" lengthAdjust="spacingAndGlyphs">\u00a9 OpenStreetMap</text>`;
const coming = (call, q, words) => words === 'MAP COMING' || (call === 'fill' && q[0] < 12 && q[1] > 38 && q[1] < 60);

/* --- WEATHER: under the line it is grey, darker by night --- */

const NIGHTS = [[37, 113], [185, 322]];
function graph(mm, list, foot) {
  const xy = [];
  for (const p of calls(list)) {
    if (p[2] === 'line' && Number(p[4]) > 134 && Number(p[7]) > 1.5 && Math.abs(Number(p[5]) - Number(p[3])) < 6 && Number(p[5]) > Number(p[3])) {
      xy.push([Number(p[3]), Number(p[4])], [Number(p[5]), Number(p[6])]);
    }
  }
  const d = `M${xy[0][0]} ${foot}L${xy.map((q) => q.join(' ')).join('L')}V${foot}Z`;
  const [x0, x1] = [xy[0][0], xy[xy.length - 1][0]];
  const night = (from, to) => `<clipPath id="n${from}"><rect x="${from}" y="136" width="${to - from}" height="150"/></clipPath><g clip-path="url(#n${from})">${tint(mm, 0.62, d, [x0, 136, x1 - x0, foot - 136])}</g>`;
  const rows = calls(list).filter((p) => p[2] === 'print' && Number(p[3]) < 34 && Number(p[4]) > 140 && /^-?\d+$/.test(p[10])).map((p) => `M${x0} ${Number(p[4]) - 4}H${x1}`).join('');
  return tint(mm, 1.24, d, [x0, 136, x1 - x0, foot - 136]) + NIGHTS.map(([a, b]) => night(a, b)).join('') + `<path class="thin" stroke-dasharray="1 3" d="${rows}"/>`;
}

/* --- the desk --- */

const TW = 130;
const TH = 85;
const PLATES = [['RADAR', 19, 26, 1], ['MAP', 3, 119, 1], ['WIFI SCAN', 19, 212, 1], ['WEATHER', 225, 26, 0], ['SKY', 240, 119, 0], ['SHIPS', 225, 212, 0]];
// a frame of two black rules with a grey one between them, black at its corners. on: the one the dial is at
function plate(mm, x, y, left, on) {
  const cut = left ? [7, 3, 7, 3] : [3, 7, 3, 7];      // its corners are cut, two of them more
  const edge = (i) => {
    const [a, b, c, d] = cut.map((n) => n - i * 0.41);
    return `M${x + i + a} ${y + i}H${x + TW - i - b}L${x + TW - i} ${y + i + b}V${y + TH - i - c}L${x + TW - i - c} ${y + TH - i}H${x + i + d}L${x + i} ${y + TH - i - d}V${y + i + a}Z`;
  };
  const [w, h] = [TW - 34, TH - 34];
  const sides = `M${x + 17} ${y - 1}h${w}v${TH + 2}h${-w}ZM${x - 1} ${y + 17}h${TW + 2}v${h}h${-TW - 2}Z`;
  const id = `side${x}${y}`;
  return `<path class="solid" d="${edge(0)}"/><clipPath id="${id}"><path d="${sides}"/></clipPath><g clip-path="url(#${id})"><path class="paper" d="${edge(1)}"/></g><path class="solid" d="${edge(3)}"/><path class="paper" d="${edge(on ? 6 : 4)}"/>`;
}
const little = (mm) => `<clipPath id="bit"><rect x="8" y="144" width="35" height="36"/></clipPath><g clip-path="url(#bit)">${tint(mm, LIGHT, 'M8 144H43V152L37 158L41 166L38 172L41 180H20L22 171L8 168Z', [8, 144, 35, 36])}${line('fine', 'M43 152L37 158L41 166L38 172L41 180M20 180L22 171L8 168')}</g>`
  + grown(41, 254.5, 0.26, mm, ICONS['WIFI SCAN']()) + grown(333, 254, 0.27, mm, ICONS.SHIPS());
const FOOT = (mm) => `<path class="solid" d="M155 262H218L221 265V295L218 298H155L152 295V265Z"/><path class="paper" d="M155.5 263.4H217.500L219.600 265.500V294.500L217.500 296.600H155.500L153.400 294.500V265.500Z"/>${line('line', 'M157 265.500H216L217.500 267V293L216 294.500H157L155.500 293V267Z')}`;
function desk(mm, list, name) {
  const at = list.split('\n').findIndex((l) => l.includes(' poly 4 52.74'));   // the ground first, then the plates, then what is on them
  const lines = (name === 'desk-home' ? list.replace(' 459M', ' 459K').replace(' 29.5M', ' 29.5K') : list).split('\n');   // a new board has asked little yet
  const on = name === 'desk-scan' ? 'WIFI SCAN' : 'RADAR';
  const ground = strokes([lines[0], ...lines.slice(1, at)].join('\n'), { inks: () => true, mm }).svg;
  return {
    list: blank([lines[0], ...lines.slice(at)].join('\n')),
    under: ground + PLATES.map(([n, x, y, left]) => plate(mm, x, y, left, n === on)).join('') + little(mm) + FOOT(mm),
  };
}

/* --- WIFI SCAN --- */

const networks = () => ({ under: line('thin', [54, 84, 114, 144, 174, 204].map((y) => `M10 ${y + 0.5}H282`).join(''), '1 2') });
const waves = () => ({ under: line('thin', [43, 64, 86, 107, 129, 151].map((y) => `M26 ${y}H280`).join(''), '1 2') });

/* --- ABOUT: the code to the site in one piece, dark on white, so that a phone reads it off the page too --- */

const inCode = (call, [x, y, w]) => call === 'fill' && x >= 244 && x < 392 && y >= 24 && y < 172 && w <= 148;
function about(mm, list) {
  const d = calls(list).filter((p) => inCode(p[2], p.slice(3, 6).map(Number)) && Number(p[5]) < 148).map(([, , , x, y, w, h]) => `M${x} ${y}h${w}v${h}h-${w}Z`).join('');
  return { skip: inCode, over: `<path class="solid" shape-rendering="crispEdges" d="${d}"/>` };
}

// the moon of that night, 60 percent of it lit: light is black on this paper
const MOON = (mm, x = 330, y = 188, r = 26) => tint(mm, LIGHT, `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`, [x - r, y - r, 2 * r, 2 * r]) + `<path class="solid" d="M${x} ${y - r}A${r} ${r} 0 0 0 ${x} ${y + r}A${r * 0.2} ${r} 0 0 0 ${x} ${y - r}Z"/>` + ring('fine', x, y, r);
const SKY = { inks: (x) => x >= KEYS, pale: 0.1 };
const HOW = {
  'about': about,
  'radar': scope,
  'radar-picked': scope,
  'radar-gather': scope,
  'demo': scope,
  'ships': (mm) => ({ under: rim(mm) }),
  'ships-picked': (mm) => ({ under: rim(mm) }),
  'map': () => ({ under: land(), over: whose, skip: coming }),
  'map-picked': () => ({ under: land(), over: whose, skip: coming }),
  'weather-2': (mm, list) => ({ under: graph(mm, list, 282) }),
  'weather-3': (mm, list) => ({ under: graph(mm, list, 226) }),
  'desk': desk,
  'desk-home': desk,
  'desk-scan': desk,
  'scan-list': networks,
  'scan-picked': networks,
  'scan-find': networks,
  'scan-waves': waves,
  'sky': () => SKY,
  'sky-sun': () => SKY,
  'sky-moon': (mm) => ({ ...SKY, over: MOON(mm) }),
  'sky-picked': () => SKY,
};

// mm: how many of the screen's points a millimetre of the paper is. what: more for strokes(), the hands of this one picture
module.exports = function screen(name, mm, what = {}) {
  const raw = fs.readFileSync(path.join(__dirname, 'pics', `5-${name}.txt`), 'utf8').replace('OPEN WATERS 4294965S', 'OPEN WATERS 3S').replace(/ 143 (0 \d+ 255 OPEN WATERS 3S)/, ' 97 $1');
  const { list = blank(raw), over = '', ...how } = HOW[name]?.(mm, raw, name) ?? {};
  return strokes(list, { inks: () => true, dots: true, mm, ...how, over: over + (name === 'about' ? '' : thirds), ...what }).svg;
};
