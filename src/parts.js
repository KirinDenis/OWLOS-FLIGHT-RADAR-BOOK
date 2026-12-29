// What a board is made of, in millimetres: the parts that every board has, drawn from above
const { esc } = require('./sheet.js');

const box = (cls, x, y, w, h, r = 0) => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}"${r ? ` rx="${r}"` : ''}/>`;
const ring = (cls, x, y, r) => `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}"/>`;
const path = (cls, d) => `<path class="${cls}" d="${d}"/>`;
const silk = (x, y, size, text, side = 'middle', turn = 0) => `<text class="silk" transform="translate(${x} ${y})${turn ? ` rotate(${turn})` : ''}" font-size="${size}" text-anchor="${side}">${esc(text)}</text>`;
const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

// a small part with its two ends: lying, or upright
const bit = (x, y, lying = true, l = 1.7, w = 0.95) => (lying
  ? box('thin white', x - l / 2, y - w / 2, l, w) + path('thin', `M${x - l * 0.24} ${y - w / 2}v${w}M${x + l * 0.24} ${y - w / 2}v${w}`)
  : box('thin white', x - w / 2, y - l / 2, w, l) + path('thin', `M${x - w / 2} ${y - l * 0.24}h${w}M${x - w / 2} ${y + l * 0.24}h${w}`));
const row = (x, y, n, step, lying = false) => times(n, (i) => bit(x + i * step, y, lying));
const column = (x, y, n, step, lying = true) => times(n, (i) => bit(x, y + i * step, lying));
// a chip with n legs on each of two sides
const legs = (x, y, w, h, n, upright = true) => times(n, (i) => {
  const at = ((upright ? h : w) * (i + 0.5)) / n;
  return upright ? box('thin white', x - 1, y + at - 0.24, w + 2, 0.48) : box('thin white', x + at - 0.24, y - 1, 0.48, h + 2);
}) + box('line white', x, y, w, h, 0.2) + ring('thin', x + 0.8, y + 0.8, 0.3);
const flat = (x, y, s) => times(7, (i) => path('thin', `M${x - 0.35} ${y + s * (i + 1) / 8}h${s + 0.7}M${x + s * (i + 1) / 8} ${y - 0.35}v${s + 0.7}`)) + box('line white', x, y, s, s, 0.15) + ring('thin', x + 0.7, y + 0.7, 0.25);
const diode = (x, y, w, h) => (h > w
  ? box('thin white', x + w * 0.2, y - 0.7, w * 0.6, h + 1.4) + box('line white', x, y, w, h, 0.2) + path('thin', `M${x} ${y + 1.1}h${w}`)
  : box('thin white', x - 0.7, y + h * 0.2, w + 1.4, h * 0.6) + box('line white', x, y, w, h, 0.2) + path('thin', `M${x + 1.1} ${y}v${h}`));
const coil = (x, y, s) => box('line white', x, y, s, s, 0.7) + ring('thin', x + s / 2, y + s / 2, s * 0.36);
const small3 = (x, y) => box('thin white', x - 1.3, y - 1.4, 0.7, 2.8) + box('thin white', x + 0.6, y - 1.4, 0.7, 2.8) + box('thin white', x - 1.5, y - 0.75, 3, 1.5, 0.1);
// a plug's socket open to the edge: n pins one under another. to: -1 its mouth looks left, 1 right
const socket = (x, y, w, h, n, to) => box('line white', x, y, w, h, 0.3) + box('thin', x + (to < 0 ? 0.5 : 1.4), y + 0.8, w - 1.9, h - 1.6, 0.2)
  + times(n, (i) => path('thin', `M${to < 0 ? x + 0.9 : x + w - 0.9} ${y + h * (i + 0.5) / n + (n > 1 ? 0 : 0)}h${to < 0 ? w - 0.2 : -(w - 0.2)}`));
// a screw's head
const screw = (x, y) => ring('line white', x, y, 3.3) + ring('line', x, y, 2.3) + path('thin', `M${x - 1.1} ${y - 0.35}h0.75v-0.75h0.7v0.75h0.75v0.7h-0.75v0.75h-0.7v-0.75h-0.75Z`);

module.exports = { box, ring, path, silk, times, bit, row, column, legs, flat, diode, coil, small3, socket, screw };
