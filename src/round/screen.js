// A screen of the round boards as a drawing: screen('radar', mm). What the radar paints point by point is not on its list and is
// drawn here: the rings of the scope, the weather's dial, the moon. Units: the screen's own points, 240 by 240
const fs = require('fs');
const path = require('path');
const { strokes } = require('../strokes.js');
const { ring, path: line, ticks } = require('../7in/glass.js');
const W7 = require('../7in/windows.js');
const { scope, dial, white, ringOfClouds, moon, says } = require('../cyd/screen.js');
const { ICONS, grown } = require('../cyd/glass.js');

let ids = 0;
const within = (r, inside) => {
  const id = `disc${++ids}`;
  return `<clipPath id="${id}"><circle cx="120" cy="120" r="${r}"/></clipPath><g clip-path="url(#${id})">${inside}</g>`;
};
// the town and its roads, home in the middle, in the circle inside the compass
const compass = () => ring('line', 120, 120, 108) + ring('line', 120, 120, 88) + ticks(120, 120, 108, 5, (a) => (a % 30 ? -2 : -5));
const land = () => within(88, `<g transform="translate(120 120) scale(0.926) translate(-247 -240)">${W7.land().replace(/font-size="(\d+)"/g, (_, n) => `font-size="${(n * 0.66 / 0.926).toFixed(1)}"`)}</g>`) + compass();
// the weather's graphs, a made-up forecast: 14 hours back and a day ahead
const AXES = { pressure: (v) => 82 + (1024 - v) * 6.83, warmth: (v) => 110.7 - v * 5 };
const graph = (what) => line('edge', 'M' + Array.from({ length: 150 }, (_, k) => k / 4 - 14.4).filter((i) => i <= 22.6).map((i) => `${(114.3 + i * 3.65).toFixed(1)} ${AXES[what](says[what](i)).toFixed(1)}`).join('L'));

const clouds = (mm, list) => ({ under: dial(1, 120) + ringOfClouds(list), skip: (call, q) => call === 'disc' && white(q, q[3]) && Math.hypot(q[0] - 120, q[1] - 120) > 50, cloud: white });
const pressure = () => ({ under: graph('pressure'), cloud: white });
const warmth = () => ({ under: graph('warmth'), cloud: white });
const SKY = { pale: 0.1, card: (words) => /^[A-Z ]{3,}$/.test(words) && !/^(NOW|SUN|MOON|NORTH UP|DAY)$/.test(words) };
const desk = (mm) => ({ skip: (call, q) => call === 'disc' && q[3] === 9300735, over: grown(118.5, 199.5, 0.2, mm, ICONS.MAP()) });
const HOW = {
  'radar': () => ({ under: scope(1, 334.6, 120) }),
  'radar-row': () => ({ under: scope(1, 15, 120) }),
  'radar-picked': () => ({ under: scope(1, 18, 120) }),
  'demo': () => ({ under: scope(1, 276, 120) }),
  'map': () => ({ under: land() }),
  'map-row': () => ({ under: land() }),
  'map-picked': () => ({ under: land() }),
  'weather': clouds,
  'weather-row': clouds,
  'weather-2': pressure,
  'weather-2-row': pressure,
  'weather-3': warmth,
  'weather-3-row': warmth,
  'sky': () => SKY,
  'sky-row': () => SKY,
  'sky-now': () => SKY,
  'sky-sun': () => SKY,
  'sky-picked': () => SKY,
  'sky-moon': () => ({ ...SKY, over: moon(177, 166, 16, 0.6) }),
  'desk': desk,
  'desk-home': desk,
  'desk-nowifi': desk,
};

// mm: how many of the screen's points a millimetre of the paper is. what: more for strokes(), the hands of this one picture
module.exports = function screen(name, mm, what = {}) {
  const list = fs.readFileSync(path.join(__dirname, 'pics', `4-${name}.txt`), 'utf8');
  const { svg } = strokes(list, { ...(HOW[name]?.(mm, list) ?? {}), ...what });
  return within(120, svg) + ring('line', 120, 120, 121);
};
