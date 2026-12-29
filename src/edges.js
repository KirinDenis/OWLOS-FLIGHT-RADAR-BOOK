// Runs in the page: the lines of a thing taken from its own model, not from a picture of it. Where a face turns away, where
// two faces make an edge, where one part goes into another, there is a line, at the model's own places. What another part
// hides is left out by the depths of the picture. Round things come out as arcs, the rest as straight lines and smooth ones.

const f3 = (v) => String(Math.round(v * 1000) / 1000);
const CREASE = Math.cos(37 * Math.PI / 180);           // two faces that turn more than this make an edge
const SOFT = Math.cos(33 * Math.PI / 180);             // a line that turns less than this at a point is a bent one, no corner
const ROUND = 0.05;                                    // mm a point may stand off the arc it belongs to
const TRUE = 0.012;                                    // and off a straight line

/* --- the model's triangles, seen from the front with the page's lean: x right, y down, z to the eye --- */

function trianglesOf(m, lean) {
  const at = m.geometry.attributes.position;
  const { index } = m.geometry;
  const e = m.matrixWorld.elements;
  const n = index ? index.count : at.count;
  const ids = new Map();
  const v = [];
  const point = (i) => {
    const [a, b, c] = [at.getX(i), at.getY(i), at.getZ(i)];
    const x = e[0] * a + e[4] * b + e[8] * c + e[12];
    const y = e[1] * a + e[5] * b + e[9] * c + e[13];
    const z = e[2] * a + e[6] * b + e[10] * c + e[14];
    const key = `${Math.round(x * 500)} ${Math.round(y * 500)} ${Math.round(z * 500)}`;
    let id = ids.get(key);
    if (id === undefined) {
      id = v.length;
      ids.set(key, id);
      v.push([x, -(y + lean * z), z]);
    }
    return id;
  };
  const all = Array.from({ length: at.count }, (_, i) => point(i));
  const t = [];
  for (let i = 0; i + 2 < n; i += 3) {
    const [a, b, c] = index ? [all[index.getX(i)], all[index.getX(i + 1)], all[index.getX(i + 2)]] : [all[i], all[i + 1], all[i + 2]];
    if (a === b || b === c || a === c) {
      continue;
    }
    const [p, q, r] = [v[a], v[b], v[c]];
    // the angle between two faces is the model's, so the lean is taken out again
    const [ux, uy, uz] = [q[0] - p[0], q[1] - p[1] + lean * (q[2] - p[2]), q[2] - p[2]];
    const [wx, wy, wz] = [r[0] - p[0], r[1] - p[1] + lean * (r[2] - p[2]), r[2] - p[2]];
    const [nx, ny, nz] = [uy * wz - uz * wy, uz * wx - ux * wz, ux * wy - uy * wx];
    const long = Math.hypot(nx, ny, nz);
    if (long < 1e-9) {
      continue;
    }
    const seen = (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);   // its area as the eye has it
    t.push({ a, b, c, n: [nx / long, ny / long, nz / long], front: seen / long });
  }
  return { v, t };
}

// what was put into one mesh and hangs together nowhere is several things
function apart({ v, t }) {
  const up = v.map((_, i) => i);
  const root = (i) => { while (up[i] !== i) { up[i] = up[up[i]]; i = up[i]; } return i; };
  t.forEach((f) => { up[root(f.a)] = root(f.b); up[root(f.b)] = root(f.c); });
  const all = new Map();
  t.forEach((f) => { const r = root(f.a); const g = all.get(r); if (g) { g.push(f); } else { all.set(r, [f]); } });
  return [...all.values()].map((list) => ({ v, t: list }));
}

// the edges that show as lines: pairs of points of v
function features({ v, t }) {
  const pairs = new Map();
  for (const f of t) {
    for (const [a, b] of [[f.a, f.b], [f.b, f.c], [f.c, f.a]]) {
      const key = a < b ? a * 1e7 + b : b * 1e7 + a;
      const has = pairs.get(key);
      if (has) {
        has.push(f);
      } else {
        pairs.set(key, [f]);
      }
    }
  }
  const out = [];
  for (const [key, faces] of pairs) {
    let line = faces.length === 1;
    if (faces.length === 2) {
      const [p, q] = faces;
      const dot = p.n[0] * q.n[0] + p.n[1] * q.n[1] + p.n[2] * q.n[2];
      const turns = (p.front > 1e-5) !== (q.front > 1e-5);          // a face seen edge on is one that is turned away
      line = dot < CREASE || (turns && dot < 0.99999);
    }
    if (line) {
      const b = key % 1e7;
      out.push([(key - b) / 1e7, b]);
    }
  }
  return out;
}

/* --- where one part goes into another --- */

function meet(P, Q) {
  const cell = 2;
  const box = ({ v }, f) => {
    const [a, b, c] = [v[f.a], v[f.b], v[f.c]];
    return [0, 1, 2].flatMap((i) => [Math.min(a[i], b[i], c[i]), Math.max(a[i], b[i], c[i])]);
  };
  const near = (g, r) => g.t.filter((f) => { const b = box(g, f); return b[0] < r[1] && b[1] > r[0] && b[2] < r[3] && b[3] > r[2] && b[4] < r[5] && b[5] > r[4]; });
  const both = [0, 2, 4].flatMap((i) => [Math.max(P.box[i], Q.box[i]) - 0.01, Math.min(P.box[i + 1], Q.box[i + 1]) + 0.01]);
  const [ps, qs] = [near(P, both), near(Q, both)];
  if (!ps.length || !qs.length || ps.length * qs.length > 3e7) {
    return [];
  }
  const grid = new Map();
  qs.forEach((f) => {
    const b = box(Q, f).map((c, i) => (i < 4 ? Math.floor(Math.min(both[i | 1], Math.max(both[i & ~1], c)) / cell) : c));
    for (let y = b[2]; y <= b[3]; y++) {
      for (let x = b[0]; x <= b[1]; x++) {
        const key = `${x} ${y}`;
        grid.get(key)?.push(f) ?? grid.set(key, [f]);
      }
    }
  });
  const flat = (g, f) => {                             // its plane, in the seen coordinates
    const [a, b, c] = [g.v[f.a], g.v[f.b], g.v[f.c]];
    const [u, w] = [b.map((s, i) => s - a[i]), c.map((s, i) => s - a[i])];
    const n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
    const l = Math.hypot(...n) || 1;
    const m = n.map((s) => s / l);
    return [...m, -(m[0] * a[0] + m[1] * a[1] + m[2] * a[2])];
  };
  const plane = new Map();
  const of = (g, f) => { let p = plane.get(f); if (!p) { p = flat(g, f); plane.set(f, p); } return p; };
  // where the plane cuts the triangle: two points, or none
  const cut = (g, f, [a, b, c, d]) => {
    const p = [g.v[f.a], g.v[f.b], g.v[f.c]];
    const s = p.map((q) => { const h = a * q[0] + b * q[1] + c * q[2] + d; return Math.abs(h) < 1e-6 ? 1e-6 : h; });
    if (s.every((h) => h > 0) || s.every((h) => h < 0)) {
      return null;
    }
    const out = [];
    for (let i = 0; i < 3; i++) {
      const j = (i + 1) % 3;
      if (s[i] * s[j] < 0) {
        const k = s[i] / (s[i] - s[j]);
        out.push(p[i].map((q, n) => q + (p[j][n] - q) * k));
      }
    }
    return out.length === 2 ? out : null;
  };
  const out = [];
  for (const f of ps) {
    const b = box(P, f).map((c, i) => (i < 4 ? Math.floor(Math.min(both[i | 1], Math.max(both[i & ~1], c)) / cell) : c));
    const done = new Set();
    for (let y = b[2]; y <= b[3]; y++) {
      for (let x = b[0]; x <= b[1]; x++) {
        for (const g of grid.get(`${x} ${y}`) ?? []) {
          if (done.has(g)) {
            continue;
          }
          done.add(g);
          const [fn, gn] = [f.n, g.n];
          if (Math.abs(fn[0] * gn[0] + fn[1] * gn[1] + fn[2] * gn[2]) > 0.95) {
            continue;                                  // one laid on the other
          }
          const s = cut(P, f, of(Q, g));
          const r = s && cut(Q, g, of(P, f));
          if (!r) {
            continue;
          }
          const way = s[1].map((c, i) => c - s[0][i]);
          const l = way[0] ** 2 + way[1] ** 2 + way[2] ** 2;
          if (l < 1e-10) {
            continue;
          }
          const t = r.map((p) => ((p[0] - s[0][0]) * way[0] + (p[1] - s[0][1]) * way[1] + (p[2] - s[0][2]) * way[2]) / l);
          const [lo, hi] = [Math.max(0, Math.min(...t)), Math.min(1, Math.max(...t))];
          if (hi - lo > 1e-6) {
            out.push([lo, hi].map((h) => s[0].map((c, i) => c + way[i] * h)));
          }
        }
      }
    }
  }
  return out;
}

/* --- pieces to lines as long as they go --- */

function chained(v, pairs) {
  const ways = new Map();
  const add = (a, n) => { const w = ways.get(a); if (w) { w.push(n); } else { ways.set(a, [n]); } };
  pairs.forEach(([a, b], n) => { add(a, n); add(b, n); });
  const used = new Uint8Array(pairs.length);
  const dir = (a, b) => { const [p, q] = [v[a], v[b]]; const d = [q[0] - p[0], q[1] - p[1], q[2] - p[2]]; const l = Math.hypot(...d) || 1; return d.map((c) => c / l); };
  const grow = (c) => {                                // on from its last point, as straight as it goes
    for (;;) {
      const [a, b] = [c[c.length - 2], c[c.length - 1]];
      const d = dir(a, b);
      let [best, to, by] = [-0.2, -1, -1];
      for (const n of ways.get(b)) {
        if (!used[n]) {
          const o = pairs[n][0] === b ? pairs[n][1] : pairs[n][0];
          const e = dir(b, o);
          const s = d[0] * e[0] + d[1] * e[1] + d[2] * e[2];
          if (s > best) {
            [best, to, by] = [s, o, n];
          }
        }
      }
      if (by < 0) {
        return;
      }
      used[by] = 1;
      c.push(to);
      if (to === c[0]) {
        return;
      }
    }
  };
  const out = [];
  pairs.forEach(([a, b], n) => {
    if (used[n]) {
      return;
    }
    used[n] = 1;
    const c = [a, b];
    grow(c);
    if (c[0] !== c[c.length - 1]) {
      c.reverse();
      grow(c);
    }
    out.push(c.map((i) => v[i]));
  });
  return out;
}

/* --- points to straight lines, arcs and smooth ones --- */

function circle(p, i, j) {
  const n = j - i + 1;
  let [mx, my] = [0, 0];
  for (let k = i; k <= j; k++) {
    mx += p[k][0] / n;
    my += p[k][1] / n;
  }
  let [uu, vv, uv, a, b] = [0, 0, 0, 0, 0];
  for (let k = i; k <= j; k++) {
    const [u, v] = [p[k][0] - mx, p[k][1] - my];
    uu += u * u;
    vv += v * v;
    uv += u * v;
    a += (u * u * u + u * v * v) / 2;
    b += (v * v * v + v * u * u) / 2;
  }
  const det = uu * vv - uv * uv;
  if (Math.abs(det) < 1e-9) {
    return null;
  }
  const [cu, cv] = [(a * vv - b * uv) / det, (b * uu - a * uv) / det];
  const r = Math.sqrt(cu * cu + cv * cv + (uu + vv) / n);
  const [cx, cy] = [cu + mx, cv + my];
  let off = 0;
  for (let k = i; k <= j; k++) {
    off = Math.max(off, Math.abs(Math.hypot(p[k][0] - cx, p[k][1] - cy) - r));
  }
  return { cx, cy, r, off };
}

const turn = (a, b, c) => {
  const [x0, y0, x1, y1] = [b[0] - a[0], b[1] - a[1], c[0] - b[0], c[1] - b[1]];
  return (x0 * x1 + y0 * y1) / ((Math.hypot(x0, y0) * Math.hypot(x1, y1)) || 1);
};

export function drawn(points, loop) {
  let p = points.filter((q, i) => !i || Math.hypot(q[0] - points[i - 1][0], q[1] - points[i - 1][1]) > 0.004);
  if (p.length < 2) {
    return '';
  }
  if (loop) {
    if (Math.hypot(p[0][0] - p[p.length - 1][0], p[0][1] - p[p.length - 1][1]) < 0.01) {
      p.pop();
    }
    const whole = p.length > 9 ? circle(p, 0, p.length - 1) : null;
    if (whole && whole.off < Math.min(ROUND, whole.r * 0.03)) {
      const { cx, cy, r } = whole;
      return `M${f3(cx - r)} ${f3(cy)}A${f3(r)} ${f3(r)} 0 0 1 ${f3(cx + r)} ${f3(cy)}A${f3(r)} ${f3(r)} 0 0 1 ${f3(cx - r)} ${f3(cy)}Z`;
    }
    // it begins at a corner, or where its longest straight piece does
    const n = p.length;
    let [best, from] = [2, 0];
    p.forEach((q, i) => { const c = turn(p[(i + n - 1) % n], q, p[(i + 1) % n]); if (c < best - 1e-6) { [best, from] = [c, i]; } });
    if (best > SOFT) {
      let long = -1;
      p.forEach((q, i) => { const o = p[(i + 1) % n]; const l = Math.hypot(o[0] - q[0], o[1] - q[1]); if (l > long + 1e-6) { [long, from] = [l, i]; } });
    }
    p = [...p.slice(from), ...p.slice(0, from), p[from]];
  }
  const n = p.length;
  let d = `M${f3(p[0][0])} ${f3(p[0][1])}`;
  const long = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1]));
  // it turns there, or a straight piece meets a bent one
  const corner = (i) => i === 0 || i === n - 1 || turn(p[i - 1], p[i], p[i + 1]) < SOFT || long[i] > long[i - 1] * 2.5 || long[i - 1] > long[i] * 2.5;
  for (let i = 0; i < n - 1;) {
    let j = i + 1;                                     // as far as it is straight
    for (let k = i + 2; k < n; k++) {
      const [ax, ay] = p[i];
      const [bx, by] = p[k];
      const l = Math.hypot(bx - ax, by - ay) || 1;
      let ok = turn(p[k - 2], p[k - 1], p[k]) > 0;      // a line that comes back on itself is two
      for (let q = i + 1; q < k && ok; q++) {
        ok = Math.abs((p[q][0] - ax) * (by - ay) - (p[q][1] - ay) * (bx - ax)) / l < TRUE;
      }
      if (!ok) {
        break;
      }
      j = k;
    }
    let far = i + 1;                                   // as far as it has no corner
    while (far < n - 1 && !corner(far)) {
      far++;
    }
    let [to, arc] = [j, null];
    let round = 0;
    for (let k = i + 1; k <= far; k++) {
      round += k > i + 1 ? Math.acos(Math.min(1, turn(p[k - 2], p[k - 1], p[k]))) : 0;
      if (k < i + 3) {
        continue;
      }
      if (round > 5) {                                 // nearly all the way round: two arcs
        break;
      }
      const c = circle(p, i, k);
      if (!c || c.off > Math.min(ROUND, c.r * 0.03) || c.r > 400) {
        if (arc) {
          break;
        }
        continue;
      }
      if (k > j + 1) {
        [to, arc] = [k, c];
      }
    }
    if (arc) {
      const mid = p[(i + to) >> 1];
      const [a, b] = [p[i], p[to]];
      const side = (b[0] - a[0]) * (mid[1] - a[1]) - (b[1] - a[1]) * (mid[0] - a[0]);
      let sweep = 0;
      for (let k = i; k < to; k++) {
        const [q, w] = [p[k], p[k + 1]];
        sweep += Math.atan2((q[0] - arc.cx) * (w[1] - arc.cy) - (q[1] - arc.cy) * (w[0] - arc.cx), (q[0] - arc.cx) * (w[0] - arc.cx) + (q[1] - arc.cy) * (w[1] - arc.cy));
      }
      const big = Math.abs(sweep) > Math.PI ? 1 : 0;
      const r = Math.max(arc.r, Math.hypot(b[0] - a[0], b[1] - a[1]) / 2);
      d += `A${f3(r)} ${f3(r)} 0 ${big} ${big ? (sweep > 0 ? 1 : 0) : side < 0 ? 1 : 0} ${f3(b[0])} ${f3(b[1])}`;
      i = to;
    } else if (j === i + 1 && far > j) {               // bent, but no circle: smooth through its points
      const tan = (k) => (k === i && corner(i) ? null : k <= 0 || k >= n - 1 || (k === far && corner(far)) ? null : [(p[k + 1][0] - p[k - 1][0]) / 6, (p[k + 1][1] - p[k - 1][1]) / 6]);
      const [a, b] = [p[i], p[j]];
      const third = [(b[0] - a[0]) / 3, (b[1] - a[1]) / 3];
      const [s, e] = [tan(i) ?? third, tan(j) ?? third];
      const l = Math.hypot(...third);
      const held = ([x, y]) => { const m = Math.hypot(x, y); return m > l * 1.2 ? [x * l * 1.2 / m, y * l * 1.2 / m] : [x, y]; };
      const [s1, e1] = [held(s), held(e)];
      d += `C${f3(a[0] + s1[0])} ${f3(a[1] + s1[1])} ${f3(b[0] - e1[0])} ${f3(b[1] - e1[1])} ${f3(b[0])} ${f3(b[1])}`;
      i = j;
    } else {
      d += `L${f3(p[j][0])} ${f3(p[j][1])}`;
      i = j;
    }
  }
  return loop ? `${d}Z` : d;
}

/* --- all of it --- */

/* parts: the meshes. z: how near each point of the picture is, W by H, k of them to a mm, its corner at x0, y0. lean: how far
 * up a point goes for each mm it stands out. merge: two lines side by side closer than this are one. least: shorter ones are
 * nothing. whole: all of the thing is on the picture. foot: under it nothing is drawn, the plate's own thickness. gives two paths, the fine one and the bold one, which goes round what stands out */
export function edges(parts, z, W, H, k, { x0, y0, lean, merge = 0.28, least = 0.8, step = 1.2, whole = true, foot = Infinity }) {
  const things = parts.flatMap((m) => apart(trianglesOf(m, lean))).map((g) => {
    g.box = [Infinity, -Infinity, Infinity, -Infinity, Infinity, -Infinity];
    g.t.forEach((f) => [f.a, f.b, f.c].forEach((n) => { const p = g.v[n]; for (let i = 0; i < 3; i++) { g.box[i * 2] = Math.min(g.box[i * 2], p[i]); g.box[i * 2 + 1] = Math.max(g.box[i * 2 + 1], p[i]); } }));
    return g;
  }).filter((g) => g.box[1] > x0 && g.box[0] < x0 + W / k && g.box[3] > y0 && g.box[2] < y0 + H / k);
  const lines = things.flatMap((g) => chained(g.v, features(g)));
  const own = lines.length;                            // after these: where one goes into another
  for (let i = 0; i < things.length; i++) {
    for (let j = i + 1; j < things.length; j++) {
      const [a, b] = [things[i].box, things[j].box];
      if (a[0] < b[1] && b[0] < a[1] && a[2] < b[3] && b[2] < a[3] && a[4] < b[5] && b[4] < a[5]) {
        const ids = new Map();
        const v = [];
        const id = (p) => { const key = p.map((c) => Math.round(c * 200)).join(' '); let n = ids.get(key); if (n === undefined) { n = v.length; ids.set(key, n); v.push(p); } return n; };
        const pairs = meet(things[i], things[j]).map(([p, q]) => [id(p), id(q)]).filter(([p, q]) => p !== q);
        lines.push(...chained(v, [...new Map(pairs.map((q) => [q[0] < q[1] ? `${q[0]} ${q[1]}` : `${q[1]} ${q[0]}`, q])).values()]));
      }
    }
  }
  // what of each is seen
  const least_ = (x, y, r) => {
    let m = Infinity;
    for (let b = Math.max(0, y - r); b <= Math.min(H - 1, y + r); b++) {
      for (let a = Math.max(0, x - r); a <= Math.min(W - 1, x + r); a++) {
        m = Math.min(m, z[b * W + a]);
      }
    }
    return m;
  };
  const most_ = (x, y, r) => {
    let m = -Infinity;
    for (let b = Math.max(0, y - r); b <= Math.min(H - 1, y + r); b++) {
      for (let a = Math.max(0, x - r); a <= Math.min(W - 1, x + r); a++) {
        m = Math.max(m, z[b * W + a]);
      }
    }
    return m;
  };
  const runs = [];
  const every = 0.5 / k;
  for (const [number, c] of lines.entries()) {
    const closed = c.length > 3 && c[0] === c[c.length - 1];
    const same = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < 1e-6;
    let run = null;
    const mine = [];
    const put = (p, seen, bold, own, hop) => {
      if (!seen) {
        if (run && ++run.gap > 3) {
          run = null;
        } else if (run) {
          run.dark += hop;
          run.wait.push(...(own ? [p] : []));           // a corner in a short gap is still a corner
        }
        return;
      }
      if (!run) {
        run = { p: [], wait: [], long: 0, bold: 0, dark: 0, gap: 0 };
        mine.push(run);
      }
      run.p.push(...run.wait);
      run.wait = [];
      run.gap = 0;
      run.long += hop;
      run.bold += bold ? hop : 0;
      run.last = p;
      if (own || !run.p.length) {
        run.p.push(p);
        run.last = null;
      }
    };
    for (let i = 0; i + 1 < c.length; i++) {
      const [a, b] = [c[i], c[i + 1]];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const n = Math.max(1, Math.ceil(l / every));
      for (let s = i ? 1 : 0; s <= n; s++) {
        const p = [0, 1, 2].map((q) => a[q] + (b[q] - a[q]) * s / n);
        const [x, y] = [Math.floor((p[0] - x0) * k), Math.floor((p[1] - y0) * k)];
        const inside = x >= 0 && y >= 0 && x < W && y < H;
        // what lies on another thing as thin as paint has no line of its own
        const seen = inside && p[1] < foot && p[2] >= least_(x, y, 1) - 0.06 && (number >= own || Math.max(p[2], most_(x, y, 2)) - least_(x, y, 2) > 0.08);
        const before = run;
        put(p, seen, seen && p[2] - least_(x, y, 2) > step, s === n || (!i && !s), l / n);
        if (before && !run && before.last) {
          before.p.push(before.last);
          before.last = null;
        }
      }
    }
    if (run?.last) {
      run.p.push(run.last);
    }
    const [first, last] = [mine[0], mine[mine.length - 1]];
    if (closed && first && same(first.p[0], c[0])) {
      const end = last.p[last.p.length - 1];
      if (first === last && first.p.length > 2 && same(end, c[0])) {
        first.loop = true;
      } else if (first !== last && same(end, c[0])) {
        mine.pop();
        mine[0] = { p: [...last.p, ...first.p.slice(1)], long: first.long + last.long, bold: first.bold + last.bold, dark: first.dark + last.dark };
      }
    }
    runs.push(...mine.filter((r) => r.dark < r.long * 0.35));   // now seen, now not: it lies under another face
  }
  if (!whole) {                                        // a bit of a neighbour at the picture's edge
    const edge = (p) => Math.min(p[0] - x0, p[1] - y0, x0 + W / k - p[0], y0 + H / k - p[1]) < 0.15;
    for (let i = runs.length - 1; i >= 0; i--) {
      const { p, long } = runs[i];
      if (long < 4 && (edge(p[0]) || edge(p[p.length - 1]))) {
        runs.splice(i, 1);
      }
    }
  }
  // the strong ones first; what goes along beside one that is there is not drawn again
  runs.forEach((r) => { r.heavy = r.bold > r.long * 0.5 && r.long > 6; });
  runs.sort((a, b) => (b.heavy - a.heavy) || b.long - a.long);
  const G = Math.min(20, k);
  const [gw, gh] = [Math.ceil(W / k * G) + 2, Math.ceil(H / k * G) + 2];
  const taken = new Uint8Array(gw * gh);
  const R = Math.max(1, Math.round(merge * G));
  const dots = [];
  for (let y = -R; y <= R; y++) {
    for (let x = -R; x <= R; x++) {
      if (x * x + y * y <= R * R) {
        dots.push([x, y]);
      }
    }
  }
  const cellOf = (p) => { const [x, y] = [Math.round((p[0] - x0) * G), Math.round((p[1] - y0) * G)]; return x >= 0 && y >= 0 && x < gw && y < gh ? y * gw + x : -1; };
  const d = ['', ''];
  for (const r of runs) {
    if (r.long < least && !r.loop) {
      continue;
    }
    // walked in small steps, each free or beside another line
    const walk = [];
    for (let i = 0; i + 1 < r.p.length; i++) {
      const [a, b] = [r.p[i], r.p[i + 1]];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const n = Math.max(1, Math.ceil(l * G));
      for (let s = i ? 1 : 0; s <= n; s++) {
        walk.push({ p: s === n ? b : s ? [a[0] + (b[0] - a[0]) * s / n, a[1] + (b[1] - a[1]) * s / n] : a, own: s === n || !s, hop: s ? l / n : 0 });
      }
    }
    walk.forEach((w) => { const c = cellOf(w.p); w.busy = c < 0 || taken[c]; });
    for (let i = 0; i < walk.length;) {                // only crossed, or met at its end: that is no line beside another
      let [j, long] = [i, 0];
      while (j < walk.length && walk[j].busy === walk[i].busy) {
        long += walk[j].hop;
        j++;
      }
      if (walk[i].busy && long < merge * 3.2 && j - i < walk.length) {
        for (let q = i; q < j; q++) {
          walk[q].free = true;
        }
      }
      i = j;
    }
    const reach = Math.round(merge * G * 1.4);          // a piece goes on to the line it was cut by
    const open = walk.map((w) => !w.busy || w.free);
    const shown = open.map((o, i) => o || open.slice(Math.max(0, i - reach), i + reach + 1).some(Boolean));
    const pieces = [];
    let piece = null;
    walk.forEach((w, i) => {
      if (!shown[i]) {
        if (piece && !walk[i - 1].own) {
          piece.push(walk[i - 1].p);
        }
        piece = null;
        return;
      }
      if (!piece) {
        piece = [w.p];
        pieces.push(piece);
      } else if (w.own) {
        piece.push(w.p);
      }
    });
    const whole = pieces.length === 1 && walk.every((w) => !w.busy || w.free);
    const free = pieces.length > 1 ? Math.max(least, merge * 5) : least;
    const kept = pieces.filter((p) => { let l = 0; p.forEach((q, i) => { l += i ? Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) : 0; }); return l >= free; });
    kept.forEach((p) => { d[r.heavy ? 1 : 0] += drawn(p, !!r.loop && whole); });
    if (kept.length) {
      walk.forEach((w) => {
        if (!w.busy || w.free) {
          const [x, y] = [Math.round((w.p[0] - x0) * G), Math.round((w.p[1] - y0) * G)];
          dots.forEach(([a, b]) => { if (x + a >= 0 && x + a < gw && y + b >= 0 && y + b < gh) { taken[(y + b) * gw + x + a] = 1; } });
        }
      });
    }
  }
  return d;
}
