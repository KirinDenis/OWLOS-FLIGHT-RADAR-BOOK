// Runs in the page: a picture of the screen as black ink on white. What is thin on it, letters, lines, little planes, comes
// out black however dim it glowed; what is wide, the glow of the beam, a key's face, the dark, stays white.
// Four points of ink to a point of the screen, so the letters keep their round shapes.
const UP = 4;

// the least, or the most, within r points: along the rows, then along the columns
function most(from, w, h, r, sign) {
  const pass = (a, n, m, at) => {
    const out = new Float32Array(a.length);
    const line = new Int32Array(n);
    for (let j = 0; j < m; j++) {
      let head = 0;
      let tail = 0;
      for (let i = 0; i < n + r; i++) {
        if (i < n) {
          const v = a[at(i, j)] * sign;
          while (tail > head && a[at(line[tail - 1], j)] * sign <= v) {
            tail--;
          }
          line[tail++] = i;
        }
        if (i >= r) {
          while (line[head] < i - 2 * r) {
            head++;
          }
          out[at(i - r, j)] = a[at(line[head], j)];
        }
      }
    }
    return out;
  };
  return pass(pass(from, w, h, (i, j) => j * w + i), h, w, (i, j) => i * w + j);
}

// spots of fewer points than this are the screen's own grain: away
function sweep({ data, width, height }, least) {
  const seen = new Uint8Array(width * height);
  for (let i = 0; i < seen.length; i++) {
    if (seen[i] || !data[i * 4 + 3]) {
      continue;
    }
    const spot = [i];
    seen[i] = 1;
    for (let k = 0; k < spot.length; k++) {
      const p = spot[k];
      const x = p % width;
      for (const q of [x ? p - 1 : -1, x < width - 1 ? p + 1 : -1, p - width, p + width]) {
        if (q >= 0 && q < seen.length && !seen[q] && data[q * 4 + 3]) {
          seen[q] = 1;
          spot.push(q);
        }
      }
    }
    if (spot.length < least) {
      spot.forEach((p) => { data[p * 4 + 3] = 0; });
    }
  }
}

/* crumbs: spots smaller than this many points of ink go. wide: what is wider than twice this is no line. near: how far round it the strongest line is looked for. floor: what is
 * dimmer than this is nothing. light: [x, y, w, h] where dark words stand on light. leave: [x, y, w, h] kept white */
export function ink(canvas, { wide = 14, near = 7, floor = 0.07, half = 0.46, light = [], leave = [], reach = 1, crumbs = 0 } = {}) {
  const [w, h] = [canvas.width, canvas.height];
  const px = canvas.getContext('2d').getImageData(0, 0, w, h).data;
  const on = new Uint8Array(w * h);                    // 1: light ground, 2: nothing
  const mark = ([x, y, ww, hh], v) => {
    for (let j = Math.max(0, y); j < Math.min(h, y + hh); j++) {
      on.fill(v, j * w + Math.max(0, x), j * w + Math.min(w, x + ww));
    }
  };
  light.forEach((b) => mark(b, 1));
  const L = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) {
    const v = Math.max(px[i * 4] * 0.9, px[i * 4 + 1], px[i * 4 + 2] * 0.85) / 255;
    const dark = Math.min(px[i * 4], px[i * 4 + 1], px[i * 4 + 2]) * 0.5 + (px[i * 4] * 0.3 + px[i * 4 + 1] * 0.59 + px[i * 4 + 2] * 0.11) * 0.5;
    L[i] = on[i] ? 1 - dark / 255 : v;
  }
  leave.forEach((b) => mark(b, 2));
  const ground = most(most(L, w, h, wide, -1), w, h, wide, 1);
  const D = L.map((v, i) => (on[i] === 2 ? 0 : Math.max(0, v - ground[i])));
  const peak = most(D, w, h, near, 1);
  const g = new OffscreenCanvas(w, h);
  const small = new ImageData(w, h);
  for (let i = 0; i < w * h; i++) {
    const v = peak[i] < floor ? 0 : Math.min(1, D[i] / (peak[i] ** reach * 0.92));
    small.data[i * 4] = small.data[i * 4 + 1] = small.data[i * 4 + 2] = Math.round(v * 255);
    small.data[i * 4 + 3] = 255;
  }
  g.getContext('2d').putImageData(small, 0, 0);
  const big = document.createElement('canvas');
  [big.width, big.height] = [w * UP, h * UP];
  const b = big.getContext('2d', { willReadFrequently: true });
  b.imageSmoothingQuality = 'high';
  b.drawImage(g, 0, 0, big.width, big.height);
  const out = b.getImageData(0, 0, big.width, big.height);
  for (let i = 0; i < out.data.length; i += 4) {
    const a = Math.max(0, Math.min(1, (out.data[i] / 255 - half) * 5 + 0.5));   // a soft edge a point of ink wide
    out.data[i] = out.data[i + 1] = out.data[i + 2] = 0;
    out.data[i + 3] = Math.round(a * 255);
  }
  if (crumbs) {
    sweep(out, crumbs);
  }
  b.putImageData(out, 0, 0);
  return big;
}
