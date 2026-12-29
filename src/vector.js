// Runs in the page: a shape of ink becomes its outline. What was straight on it is straight, what was round is an arc.

const f2 = (v) => String(Math.round(v * 1000) / 1000);

/* --- points to straight lines and arcs --- */

function straight(p, i, j) {
  const n = j - i + 1;
  let [mx, my, xx, xy, yy] = [0, 0, 0, 0, 0];
  for (let k = i; k <= j; k++) {
    mx += p[k][0];
    my += p[k][1];
  }
  mx /= n;
  my /= n;
  for (let k = i; k <= j; k++) {
    const [a, b] = [p[k][0] - mx, p[k][1] - my];
    xx += a * a;
    xy += a * b;
    yy += b * b;
  }
  const t = 0.5 * Math.atan2(2 * xy, xx - yy);
  let [ux, uy] = [Math.cos(t), Math.sin(t)];
  let off = 0;
  for (let k = i; k <= j; k++) {
    off = Math.max(off, Math.abs((p[k][0] - mx) * uy - (p[k][1] - my) * ux));
  }
  const long = Math.hypot(p[j][0] - p[i][0], p[j][1] - p[i][1]);
  if (Math.abs(uy) * long < 1) {                       // level, or upright, but for a point
    [ux, uy] = [1, 0];
  } else if (Math.abs(ux) * long < 1) {
    [ux, uy] = [0, 1];
  }
  return { off, put: ([x, y]) => { const s = (x - mx) * ux + (y - my) * uy; return [mx + s * ux, my + s * uy]; } };
}

function round(p, i, j) {
  const n = j - i + 1;
  let [mx, my] = [0, 0];
  for (let k = i; k <= j; k++) {
    mx += p[k][0];
    my += p[k][1];
  }
  mx /= n;
  my /= n;
  let [uu, vv, uv, uuu, vvv, uvv, vuu] = [0, 0, 0, 0, 0, 0, 0];
  for (let k = i; k <= j; k++) {
    const [u, v] = [p[k][0] - mx, p[k][1] - my];
    uu += u * u;
    vv += v * v;
    uv += u * v;
    uuu += u * u * u;
    vvv += v * v * v;
    uvv += u * v * v;
    vuu += v * u * u;
  }
  const det = uu * vv - uv * uv;
  if (Math.abs(det) < 1e-6) {
    return null;
  }
  const [a, b] = [(uuu + uvv) / 2, (vvv + vuu) / 2];
  const [cu, cv] = [(a * vv - b * uv) / det, (b * uu - a * uv) / det];
  const r = Math.sqrt(cu * cu + cv * cv + (uu + vv) / n);
  const [cx, cy] = [cu + mx, cv + my];
  let off = 0;
  for (let k = i; k <= j; k++) {
    off = Math.max(off, Math.abs(Math.hypot(p[k][0] - cx, p[k][1] - cy) - r));
  }
  return { off, cx, cy, r, put: ([x, y]) => { const d = Math.hypot(x - cx, y - cy) || 1; return [cx + (x - cx) * r / d, cy + (y - cy) * r / d]; } };
}

// the steps of the points taken out of a line, to see where it turns
function smooth(p, loop) {
  const n = p.length;
  let q = p;
  for (let pass = 0; pass < 4; pass++) {
    q = q.map(([x, y], i) => {
      if (!loop && (i === 0 || i === n - 1)) {
        return [x, y];
      }
      const [a, b] = [q[(i + n - 1) % n], q[(i + 1) % n]];
      return [(a[0] + 2 * x + b[0]) / 4, (a[1] + 2 * y + b[1]) / 4];
    });
  }
  return q;
}

// the sharp corners of it
function corners(own, loop, m, sharp) {
  const p = smooth(own, loop);
  const n = p.length;
  const at = (i) => (loop ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  const turn = (i) => {
    const [a, b, c] = [at(i - m), at(i), at(i + m)];
    const [x0, y0, x1, y1] = [b[0] - a[0], b[1] - a[1], c[0] - b[0], c[1] - b[1]];
    return Math.abs(Math.atan2(x0 * y1 - y0 * x1, x0 * x1 + y0 * y1)) * 180 / Math.PI;
  };
  const t = p.map((_, i) => (!loop && (i < 2 || i > n - 3) ? 0 : turn(i)));
  const out = [];
  for (let i = 0; i < n; i++) {
    if (t[i] > sharp) {
      let best = true;
      for (let k = -m; k <= m && best; k++) {
        const j = loop ? (i + k + n) % n : i + k;
        best = !(t[j] > t[i] || (t[j] === t[i] && k < 0 && j !== i));
      }
      if (best) {
        out.push(i);
      }
    }
  }
  return out;
}

// the path of points p; loop: its end is its beginning. far: how many points a line may pass beside them
export function fit(p, loop, { far = 0.8, m = 6, sharp = 34 } = {}) {
  const n = p.length;
  if (loop && n > 8) {
    const whole = round(p, 0, n - 1);
    if (whole && whole.off < far * 1.4) {
      const { cx, cy, r } = whole;
      return { d: [['M', cx - r, cy], ['A', r, 0, 1, cx + r, cy], ['A', r, 0, 1, cx - r, cy], ['Z']], round: true };
    }
  }
  let cut = corners(p, loop, m, sharp);
  let q = p;
  if (loop) {
    const s = cut[0] ?? 0;
    q = [...p.slice(s), ...p.slice(0, s), p[s]];
    cut = cut.map((c) => c - s);
  }
  const stops = [...new Set([0, ...cut, q.length - 1])].sort((a, b) => a - b);
  const parts = [];
  for (let k = 0; k + 1 < stops.length; k++) {
    let i = stops[k];
    const end = stops[k + 1];
    while (i < end) {
      const best = (make, firsts) => {                  // how far one line, or one arc, goes from here
        const good = (j) => { const o = make(q, i, j); return o && o.off <= far ? o : null; };
        let [lo, what] = [i, null];
        for (const n of firsts) {                      // a short piece of a wide circle is straight: a longer one tells
          const o = i + n <= end ? good(i + n) : null;
          if (o) {
            [lo, what] = [i + n, o];
          }
        }
        if (!what) {
          return [i, null];
        }
        let step = 4;
        while (lo < end) {
          const j = Math.min(end, lo + step);
          const o = good(j);
          if (o) {
            [lo, what] = [j, o];
            step *= 2;
          } else if (step > 1) {
            step = Math.floor(step / 2) || 1;
            if (step === 1 && !good(Math.min(end, lo + 1))) {
              break;
            }
          } else {
            break;
          }
        }
        return [lo, what];
      };
      const [jl, line] = best(straight, [1]);
      const [jr, arc] = jl === end ? [0, null] : best((a, b, c) => { const o = round(a, b, c); return o && o.r < 1e4 ? o : null; }, [8, 16, 32, 64, 128, 256]);
      const bow = arc && jr - i > (jl - i) * 1.25;
      parts.push(bow ? { i, j: jr, o: arc } : { i, j: jl, o: line });
      i = bow ? jr : jl;
    }
  }
  // where two meet: between what each of them says
  const joint = parts.map((a, k) => {
    const b = k ? parts[k - 1] : loop ? parts[parts.length - 1] : null;
    const here = a.o.put(q[a.i]);
    if (!b) {
      return here;
    }
    const there = b.o.put(q[b.j]);
    return [(here[0] + there[0]) / 2, (here[1] + there[1]) / 2];
  });
  joint.push(loop ? joint[0] : parts[parts.length - 1].o.put(q[q.length - 1]));
  const d = [['M', ...joint[0]]];
  parts.forEach(({ i, j, o }, k) => {
    const to = joint[k + 1];
    if (!o.r) {
      d.push(['L', ...to]);
      return;
    }
    const mid = q[(i + j) >> 1];
    const from = joint[k];
    const side = (to[0] - from[0]) * (mid[1] - from[1]) - (to[1] - from[1]) * (mid[0] - from[0]);
    const middle = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2];
    const big = Math.hypot(mid[0] - middle[0], mid[1] - middle[1]) > o.r ? 1 : 0;
    d.push(['A', Math.max(o.r, Math.hypot(to[0] - from[0], to[1] - from[1]) / 2), big, side < 0 ? 1 : 0, ...to]);
  });
  if (loop) {
    d.push(['Z']);
  }
  return { d };
}

// in the drawing's own measure: k points to one of it, x0, y0 its corner
const text = (d, k, x0, y0) => d.map(([c, ...v]) => (c === 'Z' ? 'Z' : c === 'A' ? `A${f2(v[0] / k)} ${f2(v[0] / k)} 0 ${v[1]} ${v[2]} ${f2(v[3] / k + x0)} ${f2(v[4] / k + y0)}` : `${c}${f2(v[0] / k + x0)} ${f2(v[1] / k + y0)}`)).join('');

/* the outline of all that is over the level in v, a value to a point: one path, to be filled by the even and odd rule.
 * least: spots smaller than so many square points are nothing */
export function outline(v, W, H, k, { x0 = 0, y0 = 0, level = 0.5, least = 6, far = Math.max(0.4, 0.045 * k), m = Math.max(4, Math.round(0.2 * k)), sharp = 38 } = {}) {
  const at = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? 0 : v[y * W + x]);
  const to = new Map();                                // from a crossing to the next one, ink at the left of the way
  const cross = (x0_, y0_, x1, y1) => { const [a, b] = [at(x0_, y0_), at(x1, y1)]; const t = (level - a) / (b - a); return [x0_ + (x1 - x0_) * t, y0_ + (y1 - y0_) * t]; };
  const spot = new Map();
  const name = (x, y, side) => ((y + 1) * (W + 2) + x + 1) * 2 + side;   // side 0: the crossing right of this point, 1: under it
  for (let y = -1; y < H; y++) {
    for (let x = -1; x < W; x++) {
      const [a, b, c, e] = [at(x, y) > level, at(x + 1, y) > level, at(x + 1, y + 1) > level, at(x, y + 1) > level];
      const s = (a ? 8 : 0) + (b ? 4 : 0) + (c ? 2 : 0) + (e ? 1 : 0);
      if (s === 0 || s === 15) {
        continue;
      }
      const T = name(x, y, 0);
      const R = name(x + 1, y, 1);
      const B = name(x, y + 1, 0);
      const L = name(x, y, 1);
      if (a !== b) { spot.set(T, cross(x, y, x + 1, y)); }
      if (b !== c) { spot.set(R, cross(x + 1, y, x + 1, y + 1)); }
      if (e !== c) { spot.set(B, cross(x, y + 1, x + 1, y + 1)); }
      if (a !== e) { spot.set(L, cross(x, y, x, y + 1)); }
      const go = { 8: [[L, T]], 4: [[T, R]], 2: [[R, B]], 1: [[B, L]], 12: [[L, R]], 6: [[T, B]], 3: [[R, L]], 9: [[B, T]], 14: [[L, B]], 7: [[T, L]], 11: [[R, T]], 13: [[B, R]], 10: [[L, B], [R, T]], 5: [[T, L], [B, R]] }[s];
      go.forEach(([p, q]) => to.set(p, q));
    }
  }
  let d = '';
  while (to.size) {
    const [first] = to.keys();
    const p = [];
    for (let i = first; to.has(i);) {
      p.push(spot.get(i));
      const j = to.get(i);
      to.delete(i);
      i = j;
    }
    let area = 0;
    p.forEach(([x, y], i) => { const [a, b] = p[(i + 1) % p.length]; area += x * b - a * y; });
    if (Math.abs(area) / 2 >= least && p.length > 5) {
      d += text(fit(p.map(([x, y]) => [x + 0.5, y + 0.5]), true, { far, m, sharp }).d, k, x0, y0);
    }
  }
  return d;
}
