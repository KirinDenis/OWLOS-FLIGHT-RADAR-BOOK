// A twin's list of what it draws (inked.js) as an SVG in the pens of the book: what is bright becomes black, what is dark
// becomes the paper, what glows is left out. The words are words, in the letters the radar writes with
const { esc } = require('./sheet.js');

const light = (c) => (Math.max((c >> 16) * 0.95, (c >> 8 & 255), (c & 255) * 0.9)) / 255;
const f = (v) => +(+v).toFixed(2);
let ids = 0;
const CASCADIA = 0.5859;                               // a letter's width to the letters' size
const BOLD = { 11: 10.06, 14: 12.93, 21: 20.12, 35: 34.49, 63: 63.24 };   // the e-paper's letters: a line's height to their size

/* the e-paper's four inks, a channel each (core/paper.h): black is black, white is the paper, and its two greys are lines
 * across, close together for the dark one, further apart for the light one */
const SHADE = 7;                                       // and a plane's shadow: every other point of the paper's
const INK = (c) => (c === SHADE ? 'shade' : (c >> 16 & 255) >= 90 ? 'black' : (c >> 8 & 255) >= 128 ? 'dark' : (c & 255) >= 128 ? 'light' : 'white');
// lines across a shape. d: its outline, [x, y, w, h] round it, gap: from line to line, in the screen's points
function hatched(d, [x, y, w, h], gap, rule = '') {
  const id = `shade${++ids}`;
  const from = Math.ceil((x - y - h) / gap);
  const n = Math.ceil((w + h) / gap) + 1;
  return `<clipPath id="${id}"><path${rule} d="${d}"/></clipPath><g clip-path="url(#${id})"><path class="thin" d="${Array.from({ length: n }, (_, i) => `M${f((from + i) * gap + y)} ${f(y)}l${f(h)} ${f(h)}`).join('')}"/></g>`;
}

// how: { pale: under this a line is not drawn, thin: under this it is thin, skip(call, numbers, text): true for what is left out,
// card(words): true for words on a paper card of their own,
// dots: words that are too long end in three of them,
// inks(x): true where the picture is in the e-paper's inks, mm: the screen's points to a millimetre of the paper,
// cloud(numbers, colour): true for a disc of a cloud, under and over: what is drawn by hand below and above it all }
function strokes(text, { pale = 0.2, thin = 0.62, fill = 0.55, skip = null, cloud = null, card = null, inks = null, dots = false, mm = 4, under = '', over = '' } = {}) {
  const lines = text.split('\n');
  const [W, H] = lines[0].split(' ').map(Number);
  const out = [under];
  let heap = [];                                       // the discs of a cloud: their common edge is drawn, not each one
  const rain = () => {
    if (heap.length) {
      out.push(heap.map((h) => h.replace('/>', ' class="edge"/>')).join('') + heap.map((h) => h.replace('/>', ' class="paper"/>')).join(''));
      heap = [];
    }
  };
  let code = null;                                     // a code to scan: dark points on a light card, on paper as on the screen
  const scan = () => {
    if (code?.runs.length) {                           // every point across and down, in one piece: no seams between them
      const p = Math.min(...code.runs.map((r) => r[3]));
      const lit = new Set(code.runs.flatMap(([x, y, w]) => Array.from({ length: Math.round(w / p) }, (_, i) => `${x + i * p} ${y}`)));
      const across = code.runs.map(([x, y, w, h]) => `M${x} ${y}h${w}v${h}h${-w}Z`);
      const down = [...lit].map((k) => k.split(' ').map(Number)).filter(([x, y]) => !lit.has(`${x} ${y - p}`)).map(([x, y]) => {
        let n = 1;
        while (lit.has(`${x} ${y + n * p}`)) {
          n++;
        }
        return `M${x} ${y}h${p}v${n * p}h${-p}Z`;
      });
      out.push(`<path class="solid" d="${across.join('')}${down.join('')}"/>`);
    }
    code = null;
  };
  const put = (s, y0, y1) => out.push(y0 > 0 || y1 < H ? `<g clip-path="url(#${rows(y0, y1)})">${s}</g>` : s);
  const known = {};                                    // a list's rows stop at its first and last line
  const rows = (y0, y1) => {
    const key = `${y0} ${y1}`;
    if (!known[key]) {
      known[key] = `rows${++ids}`;
      out.push(`<clipPath id="${known[key]}"><rect x="0" y="${y0}" width="${W}" height="${y1 - y0}"/></clipPath>`);
    }
    return known[key];
  };
  // a thing in the inks
  const printed = (call, q, y0, y1) => {
    const ink = INK(q[q.length - 2]);
    if (q[q.length - 1] < 90) {
      return;
    }
    const face = (d, box) => put(ink === 'black' ? `<path class="solid" d="${d}"/>` : `<path class="paper" d="${d}"/>${ink === 'white' ? '' : hatched(d, box, mm * { dark: 0.42, light: 0.85, shade: 0.3 }[ink])}`, y0, y1);
    const round = (x, y, r) => `M${f(x - r)} ${f(y)}a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0Z`;
    const pen = (w) => (ink === 'white' ? ` style="stroke: #fff; stroke-width: ${f(w)}"` : w > 1.7 && ink === 'black' ? ` style="stroke-width: ${f(w)}"` : '');
    const kind = (w) => (ink !== 'black' ? 'thin' : w < 1.15 ? 'fine' : 'line');
    if (call === 'fill') {
      const [x, y, w, h] = q;
      if (w > 0 && h > 0 && !(w >= W && h >= H)) {
        if (Math.min(w, h) <= 1.5 && ink !== 'white') {
          put(`<path class="${kind(1)}" d="${h <= 1.5 ? `M${x} ${y + 0.5}h${w}` : `M${x + 0.5} ${y}v${h}`}"/>`, y0, y1);
        } else {
          face(`M${x} ${y}h${w}v${h}h${-w}Z`, [x, y, w, h]);
        }
      }
    } else if (call === 'line') {
      put(`<path class="${kind(q[4])}"${pen(q[4])} d="M${q[0]} ${q[1]}L${q[2]} ${q[3]}"/>`, y0, y1);
    } else if (call === 'ring') {
      put(`<circle class="${kind(q[3])}"${pen(q[3])} cx="${q[0]}" cy="${q[1]}" r="${q[2]}"/>`, y0, y1);
    } else if (call === 'disc') {
      const [x, y, r] = q;
      face(round(x, y, r), [x - r, y - r, 2 * r, 2 * r]);
    } else if (call === 'poly') {
      const xy = q.slice(1, 1 + 2 * q[0]);
      const [xs, ys] = [xy.filter((_, i) => i % 2 === 0), xy.filter((_, i) => i % 2)];
      const [x, y] = [Math.min(...xs), Math.min(...ys)];
      face(`M${xy.map((n, i) => (i % 2 ? n : `${i ? 'L' : ''}${n}`)).join(' ')}Z`, [x, y, Math.max(...xs) - x, Math.max(...ys) - y]);
    } else if (call === 'arc') {
      const at = (d) => `${f(q[0] + q[2] * Math.sin(d * Math.PI / 180))} ${f(q[1] - q[2] * Math.cos(d * Math.PI / 180))}`;
      const turn = q[4] - q[3];
      put(`<path class="${kind(q[5])}"${pen(q[5])} d="M${at(q[3])}A${q[2]} ${q[2]} 0 ${Math.abs(turn) > 180 ? 1 : 0} ${turn > 0 ? 1 : 0} ${at(q[4])}"/>`, y0, y1);
    } else if (call === 'hatch') {
      const [x, y, w, h] = q;
      put(hatched(`M${x} ${y}h${w}v${h}h${-w}Z`, [x, y, w, h], mm * 0.6), y0, y1);
    }
  };
  for (const line of lines.slice(1)) {
    const p = line.split(' ');
    if (p.length < 5) {
      continue;
    }
    const [y0, y1] = [Number(p[0]), Number(p[1])];
    const call = p[2];
    const v = p.slice(3);
    if (call === 'print' || call === 'down') {         // the e-paper's bold letters, and those of its keys, which stand on end
      const n = call === 'print' ? 7 : 6;
      const words = v.slice(n).join(' ');
      const q = v.slice(0, n).map(Number);
      if (skip?.(call, q, words)) {
        continue;
      }
      const [size, wide] = [BOLD[q[2]], q[3]];
      const ink = INK(q[n - 2]) === 'white' ? 'bold paper' : 'bold';
      const most = call === 'print' && q[4] ? q[4] : 0;
      let said = words;
      const long = () => wide * (said.length - (said.endsWith('...') ? 1.4 : 0)) / words.length;
      while (most && said.length > 4 && long() > most) {   // too long: its end is three dots, which are narrower
        said = `${said.replace(/\.*$/, '').slice(0, -1).trimEnd()}...`;
      }
      const w = f(long());
      put(`<text class="${ink}" ${call === 'print' ? `x="${q[0]}" y="${q[1]}"` : `transform="translate(${q[0]} ${q[1]}) rotate(90)"`} font-size="${f(size * 0.985)}" textLength="${w}" lengthAdjust="spacingAndGlyphs">${esc(said)}</text>`, y0, y1);
      continue;
    }
    if (call === 'text' || call === 'micro') {
      const n = call === 'text' ? 7 : 5;
      const words = v.slice(n).join(' ');
      const q = v.slice(0, n).map(Number);
      const [c, a] = q.slice(-2);
      const white = inks?.(q[0]) && INK(c) === 'white';
      if ((light(c) * a / 256 < pale * 0.8 && !white) || !words.trim() || skip?.(call, q, words)) {
        continue;
      }
      const [x, y] = call === 'text' ? [q[0], q[1]] : [q[0], q[1] + 5 * q[2]];
      const adv = call === 'text' ? q[2] : 4 * q[2];
      const size = adv / CASCADIA;
      if (card?.(words)) {
        put(`<rect class="paper" x="${x - 0.5}" y="${f(y - size * 0.7)}" width="${f(words.length * adv + 0.5)}" height="${f(size * 0.78)}"/>`, y0, y1);
      }
      const most = call === 'text' && q[4] ? Math.floor(q[4] / adv) : 999;
      const cut = dots && [...words].length > most ? '\u2026' : '';
      put(`<text class="${white ? 'glass paper' : 'glass'}" x="${x}" y="${f(y)}" font-size="${f(size)}" textLength="${f(Math.min([...words].length, most) * adv)}">${esc([...words].slice(0, most - cut.length).join('') + cut)}</text>`, y0, y1);
      continue;
    }
    const q = v.map(Number);
    if (inks?.(call === 'poly' ? q[1] : q[0])) {
      rain();
      scan();
      if (!skip?.(call, q)) {
        printed(call, q, y0, y1);
      }
      continue;
    }
    const [c, a] = q.slice(-2);
    const lit = light(c) * Math.min(a, 256) / 256;
    if (call === 'disc' && cloud?.(q, c)) {
      heap.push(`<circle cx="${q[0]}" cy="${q[1]}" r="${q[2]}"/>`);
      continue;
    }
    if (call === 'fill' && heap.length && lit > pale) {   // the flat foot of the cloud
      heap.push(`<rect x="${q[0]}" y="${q[1]}" width="${q[2]}" height="${q[3]}"/>`);
      continue;
    }
    rain();
    if (call === 'fill') {
      const [x, y, w, h] = q;
      if (w === h && w > 60 && light(c) > 0.9) {
        scan();
        code = { x, y, w, runs: [] };
        out.push(`<rect class="paper" x="${x}" y="${y}" width="${w}" height="${h}"/>`);
        continue;
      }
      if (code && light(c) < 0.3 && x >= code.x && y >= code.y && x + w <= code.x + code.w && y + h <= code.y + code.w) {
        code.runs.push([x, y, w, h]);
        continue;
      }
    }
    scan();
    if (skip?.(call, q)) {
      continue;
    }
    const pen = lit < thin ? 'thin' : 'line';
    const face = (d) => {
      if (light(c) < 0.3) {
        if (a > 110) {
          put(`<path class="paper" d="${d}"/>`, y0, y1);
        }
      } else if (lit > fill) {
        put(`<path class="solid" d="${d}"/>`, y0, y1);
      }
    };
    if (call === 'fill') {
      const [x, y, w, h] = q;
      if (w > 0 && h > 0 && !(w >= W && h >= H)) {
        if ((h <= 1.5 || w <= 1.5) && light(c) >= 0.3) {
          if (lit >= pale) {
            put(`<path class="${pen}" d="${h <= 1.5 ? `M${x} ${y + 0.5}h${w}` : `M${x + 0.5} ${y}v${h}`}"/>`, y0, y1);
          }
        } else {
          face(`M${x} ${y}h${w}v${h}h${-w}Z`);
        }
      }
    } else if (call === 'line') {
      if (lit >= pale) {
        const wide = q[4] > 2.2 && lit > thin ? ` style="stroke-width: ${q[4]}"` : '';
        put(`<path class="${pen}"${wide} d="M${q[0]} ${q[1]}L${q[2]} ${q[3]}"/>`, y0, y1);
      }
    } else if (call === 'ring') {
      if (lit >= pale) {
        put(`<circle class="${pen}" cx="${q[0]}" cy="${q[1]}" r="${q[2]}"/>`, y0, y1);
      }
    } else if (call === 'arc') {
      if (lit >= pale) {
        const at = (d) => `${f(q[0] + q[2] * Math.sin(d * Math.PI / 180))} ${f(q[1] - q[2] * Math.cos(d * Math.PI / 180))}`;
        const turn = q[4] - q[3];
        put(Math.abs(turn) >= 359.9 ? `<circle class="${pen}" cx="${q[0]}" cy="${q[1]}" r="${q[2]}"/>` : `<path class="${pen}"${q[5] > 2.2 && lit > thin ? ` style="stroke-width: ${q[5]}"` : ''} d="M${at(q[3])}A${q[2]} ${q[2]} 0 ${Math.abs(turn) > 180 ? 1 : 0} ${turn > 0 ? 1 : 0} ${at(q[4])}"/>`, y0, y1);
      }
    } else if (call === 'disc') {
      const [x, y, r] = q;
      face(`M${f(x - r)} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`);
    } else if (call === 'poly') {
      const xy = q.slice(1, 1 + 2 * q[0]);
      face(`M${xy.map((n, i) => (i % 2 ? n : `${i ? 'L' : ''}${n}`)).join(' ')}Z`);
    } else if (call === 'hatch') {
      const [x, y, w, h] = q;
      const id = `hatch${++ids}`;
      put(`<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})"><path class="thin" d="${Array.from({ length: Math.ceil((w + h) / 4) }, (_, i) => `M${x + i * 4} ${y}l${-h} ${h}`).join('')}"/></g>`, y0, y1);
    }
  }
  rain();
  scan();
  return { W, H, svg: out.join('') + over };
}

module.exports = { strokes, hatched };
