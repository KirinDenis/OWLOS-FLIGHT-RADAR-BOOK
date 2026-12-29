// A twin's list of what it draws (inked.js) as an SVG in the pens of the book: what is bright becomes black, what is dark
// becomes the paper, what glows is left out. The words are words, in the letters the radar writes with
const { esc } = require('./sheet.js');

const light = (c) => (Math.max((c >> 16) * 0.95, (c >> 8 & 255), (c & 255) * 0.9)) / 255;
const f = (v) => +(+v).toFixed(2);
let ids = 0;
const CASCADIA = 0.5859;                               // a letter's width to the letters' size

// how: { pale: under this a line is not drawn, thin: under this it is thin, skip(call, numbers, text): true for what is left out,
// card(words): true for words on a paper card of their own,
// cloud(numbers, colour): true for a disc of a cloud, under and over: what is drawn by hand below and above it all }
function strokes(text, { pale = 0.2, thin = 0.62, fill = 0.55, skip = null, cloud = null, card = null, under = '', over = '' } = {}) {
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
  for (const line of lines.slice(1)) {
    const p = line.split(' ');
    if (p.length < 5) {
      continue;
    }
    const [y0, y1] = [Number(p[0]), Number(p[1])];
    const call = p[2];
    const v = p.slice(3);
    if (call === 'text' || call === 'micro') {
      const n = call === 'text' ? 7 : 5;
      const words = v.slice(n).join(' ');
      const q = v.slice(0, n).map(Number);
      const [c, a] = q.slice(-2);
      if (light(c) * a / 256 < pale * 0.8 || !words.trim() || skip?.(call, q, words)) {
        continue;
      }
      const [x, y] = call === 'text' ? [q[0], q[1]] : [q[0], q[1] + 5 * q[2]];
      const adv = call === 'text' ? q[2] : 4 * q[2];
      const size = adv / CASCADIA;
      if (card?.(words)) {
        put(`<rect class="paper" x="${x - 0.5}" y="${f(y - size * 0.7)}" width="${f(words.length * adv + 0.5)}" height="${f(size * 0.78)}"/>`, y0, y1);
      }
      const most = call === 'text' && q[4] ? Math.floor(q[4] / adv) : 999;
      put(`<text class="glass" x="${x}" y="${f(y)}" font-size="${f(size)}" textLength="${f(Math.min([...words].length, most) * adv)}">${esc([...words].slice(0, most).join(''))}</text>`, y0, y1);
      continue;
    }
    const q = v.map(Number);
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

module.exports = { strokes };
