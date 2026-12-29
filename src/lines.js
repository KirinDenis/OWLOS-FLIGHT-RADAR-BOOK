// The panel as a line drawing, as an owner's manual has it: each part's outline heavy, its edges fine, no tone. Drawn from
// the panel's own model: its shapes give a normal and a depth at every point, and where either breaks there is a line.
import * as THREE from '/map/vendor/three/three.module.min.js';
import { textPath } from '/cockpit/letters.js';
import { outline } from '/vector.js';
import { edges } from '/edges.js';

const NEAR = 60;                    // mm over the plate, and under it: what the picture reaches
const FAR = 16;
const LEAN = 0.085;                 // the same as on the page: what stands up shows its side

const shape = new THREE.ShaderMaterial({
  side: THREE.DoubleSide,
  uniforms: { id: { value: 0 }, flat_: { value: 0 } },
  vertexShader: 'varying vec3 n; void main() { n = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: 'varying vec3 n; uniform float id; uniform float flat_; void main() { vec3 q = flat_ > 0.5 ? vec3(0.0, 0.0, 1.0) : normalize(n); if (q.z < 0.0) { q = -q; } gl_FragColor = vec4(q * 0.5 + 0.5, id); }',
});
const depth = new THREE.ShaderMaterial({
  side: THREE.DoubleSide,
  uniforms: { map: { value: null }, has: { value: 0 }, dark: { value: 0 }, lo: { value: 0 }, hi: { value: 1 }, off: { value: new THREE.Vector4(1, 1, 0, 0) } },
  vertexShader: 'varying float z; varying vec2 u; uniform vec4 off; void main() { vec4 w = modelMatrix * vec4(position, 1.0); z = w.z; u = uv * off.xy + off.zw; gl_Position = projectionMatrix * viewMatrix * w; }',
  fragmentShader: `varying float z; varying vec2 u; uniform sampler2D map; uniform float has; uniform float dark; uniform float lo; uniform float hi;
    void main() { float d = clamp((z + ${FAR.toFixed(1)}) / ${(NEAR + FAR).toFixed(1)}, 0.0, 1.0) * 255.0; vec4 t = has > 0.5 ? texture2D(map, u) : vec4(0.0); t.rgb = mix(t.rgb * 12.92, 1.055 * pow(max(t.rgb, vec3(0.0001)), vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), t.rgb)); float l = dot(t.rgb, vec3(0.3, 0.6, 0.1)) * t.a; l = clamp((l - lo) / (hi - lo), 0.0, 1.0); if (dark > 0.5) { l = 1.0 - l; } gl_FragColor = vec4(floor(d) / 255.0, fract(d), has > 0.5 ? l : 0.0, 1.0); }`,
});

let renderer = null;
const seen = (m) => { for (let o = m; o; o = o.parent) { if (!o.visible) { return false; } } return true; };

// the engraver's line for a word, as a path's text: the letters are made with Path2D, so for a moment that is one that writes
function cut(q) {
  const own = window.Path2D;
  const f = (v) => String(Math.round(v * 1000) / 1000);
  window.Path2D = class {
    constructor(d = '') { this.d = d; }

    addPath(p, { a, d, e, f: g }) {
      let [x, y] = [0, 0];
      let [sx, sy] = [0, 0];
      for (const [, c, v] of p.d.matchAll(/([MLHVACZ])([^MLHVACZ]*)/g)) {
        const n = (v.match(/-?\d*\.?\d+/g) ?? []).map(Number);
        const size = { M: 2, L: 2, H: 1, V: 1, A: 7, C: 6, Z: 0 }[c];
        if (c === 'Z') {
          this.d += 'Z';
          [x, y] = [sx, sy];
        }
        for (let i = 0; size && i < n.length; i += size) {
          const m = n.slice(i, i + size);
          x = c === 'V' ? x : m[size - (c === 'H' ? 1 : 2)];
          y = c === 'H' ? y : m[size - 1];
          [sx, sy] = c === 'M' && !i ? [x, y] : [sx, sy];
          const to = `${f(x * a + e)} ${f(y * d + g)}`;
          this.d += c === 'A' ? `A${f(m[0] * a)} ${f(m[1] * d)} 0 ${m[3]} ${m[4]} ${to}`
            : c === 'C' ? `C${f(m[0] * a + e)} ${f(m[1] * d + g)} ${f(m[2] * a + e)} ${f(m[3] * d + g)} ${to}` : `${c === 'M' && !i ? 'M' : 'L'}${to}`;
        }
      }
    }
  };
  try {
    return textPath(q.text, q.x, q.y, q.cap, q.align, 2.4, q.narrow).d;
  } finally {
    window.Path2D = own;
  }
}

// one plate as a drawing, SVG in mm of the plate; k: points to a millimetre it is looked at with. fine, bold: the lines'
// widths, mm. skip(mesh): not to be drawn. view: which part of it, left, top, right, bottom in mm; without it all of it and a
// millimetre round. merge, least: lines closer than this are one, shorter ones are nothing
export function linesOf(plate, k, { fine = 0.2, bold = 0.42, skip = () => false, letters = true, view = null, merge = 0.28, least = 0.8, pen = 1, crumbs = 6 } = {}) {
  renderer ??= new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true });
  const { group } = plate;
  const [x0, y0, x1, y1] = view ?? [-1, -1, plate.w + 1, plate.h + 1];
  const [W, H] = [Math.round((x1 - x0) * k), Math.round((y1 - y0) * k)];
  const scene = new THREE.Scene();
  scene.background = null;
  const home = group.parent;
  const [px, py, was] = [group.position.x, group.position.y, group.visible];
  scene.add(group);
  group.position.set(0, 0, 0);
  group.visible = true;
  group.updateMatrixWorld(true);
  const cam = new THREE.OrthographicCamera(x0, x1, -y0, -y1, 0, NEAR + FAR);
  // straight from the front but for the lean: y moves with the height, x stays
  cam.position.set(0, 0, NEAR);
  cam.updateMatrixWorld();
  cam.updateProjectionMatrix();
  const lean = new THREE.Matrix4().set(1, 0, 0, 0, 0, 1, LEAN * 2.2, 0, 0, 0, 1, 0, 0, 0, 0, 1);
  cam.projectionMatrix.multiply(new THREE.Matrix4().makeTranslation(0, 0, -NEAR)).multiply(lean).multiply(new THREE.Matrix4().makeTranslation(0, 0, NEAR));

  const parts = [];
  group.traverse((m) => {
    const t = m.material;
    if (m.isMesh && seen(m) && !skip(m) && !(t.transparent && t.opacity < 0.9) && !t.isShaderMaterial) {
      parts.push(m);
    }
  });
  const old = parts.map((m) => m.material);
  // a face's darkest and lightest, and which of them its ground is: the words are the other
  const faces = new Map();
  const light = (map) => {
    if (!faces.has(map)) {
      const { width: a, height: b } = map.image;
      const s = document.createElement('canvas');
      s.width = Math.min(256, a);
      s.height = Math.min(256, b);
      const q = s.getContext('2d');
      q.drawImage(map.image, 0, 0, s.width, s.height);
      const d = q.getImageData(0, 0, s.width, s.height).data;
      const l = [];
      for (let i = 0; i < d.length; i += 4) { l.push((d[i] * 0.3 + d[i + 1] * 0.6 + d[i + 2] * 0.1) * d[i + 3] / 65025); }
      l.sort((x, y) => x - y);
      const [lo, hi] = [l[Math.floor(l.length * 0.002)], l[Math.floor(l.length * 0.996)]];
      const mean = l.reduce((x, y) => x + y, 0) / l.length;
      faces.set(map, { lo, hi: Math.max(hi, lo + 0.02), ground: mean > (lo + hi) / 2, plain: hi - lo < 0.06 });
    }
    return faces.get(map);
  };
  const hidden = [];
  group.traverse((m) => { if (m.isMesh && !parts.includes(m) && m.visible) { hidden.push(m); m.visible = false; } });

  const T = 2048;                                      // a tile's side
  const N = new Uint8Array(W * H * 4);
  const D = new Uint8Array(W * H * 4);
  const target = new THREE.WebGLRenderTarget(T, T, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
  const row = new Uint8Array(T * T * 4);
  const shot = (into) => {
    for (let ty = 0; ty < H; ty += T) {
      for (let tx = 0; tx < W; tx += T) {
        const full = cam.projectionMatrix.clone();
        // the tile's own part of the whole picture
        const [sx, sy] = [W / T, H / T];
        const m = new THREE.Matrix4().set(sx, 0, 0, sx - 1 - 2 * tx / T, 0, sy, 0, 1 - sy + 2 * ty / T, 0, 0, 1, 0, 0, 0, 0, 1);
        cam.projectionMatrix.premultiply(m);
        cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
        renderer.setRenderTarget(target);
        renderer.setClearColor(0x000000, 0);
        renderer.clear();
        renderer.render(scene, cam);
        renderer.readRenderTargetPixels(target, 0, 0, T, T, row);
        cam.projectionMatrix.copy(full);
        const [tw, th] = [Math.min(T, W - tx), Math.min(T, H - ty)];
        for (let y = 0; y < th; y++) {
          const from = (T - 1 - y) * T * 4;
          into.set(row.subarray(from, from + tw * 4), ((ty + y) * W + tx) * 4);
        }
      }
    }
  };
  parts.forEach((m, i) => { m.material = shape.clone(); m.material.uniforms.id.value = (40 + (i * 47) % 211) / 255; });
  shot(N);
  parts.forEach((m, i) => {
    m.material.dispose();
    const d = depth.clone();
    const map = old[i].map ?? old[i].emissiveMap;
    if (map && map !== plate.paint?.map && old[i] !== plate.mat && map.image?.width > 32 && map.wrapS !== THREE.RepeatWrapping) {
      d.uniforms.map.value = map;
      const { lo, hi, ground, plain } = light(map);
      d.uniforms.has.value = plain ? 0 : 1;
      d.uniforms.dark.value = ground ? 1 : 0;
      d.uniforms.lo.value = lo;
      d.uniforms.hi.value = hi;
      d.uniforms.off.value.set(map.repeat.x, map.repeat.y, map.offset.x, map.offset.y);
    }
    m.material = d;
  });
  shot(D);
  parts.forEach((m, i) => { m.material.dispose(); m.material = old[i]; });
  hidden.forEach((m) => { m.visible = true; });
  target.dispose();

  /* --- the lines --- */
  const z = new Float32Array(W * H);
  for (let i = 0; i < W * H; i++) {
    z[i] = (D[i * 4] + D[i * 4 + 1] / 255) / 255 * (NEAR + FAR) - FAR;
  }
  const [thin, thick] = edges(parts, z, W, H, k, { x0, y0, lean: LEAN * 2.2, merge, least, whole: !view, foot: plate.h + 0.5 });
  home.add(group);
  group.position.set(px, py, 0);
  group.visible = was;
  group.updateMatrixWorld(true);
  const light_ = new Float32Array(W * H);              // what is light on a dark face is ink on a white one
  for (let i = 0; i < W * H; i++) {
    light_[i] = D[i * 4 + 2] / 255;
  }
  const ink = outline(light_, W, H, k, { x0, y0, level: 0.4, least: crumbs });
  const f = (v) => String(Math.round(v * 1000) / 1000);
  let s = `<g fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="${fine}" d="${thin}"/><path stroke-width="${bold}" d="${thick}"/>`;
  for (const q of letters ? plate.cuts.list : []) {
    const width = `stroke-width="${f(Math.max(0.1, q.w * pen))}"`;
    if (q.text) {
      s += `<path ${width} d="${cut(q)}"/>`;
    } else if (q.arc) {
      const [x, y, r, a0, a1] = q.arc;
      const at_ = (a) => `${f(x + r * Math.sin(a * Math.PI / 180))} ${f(y - r * Math.cos(a * Math.PI / 180))}`;
      s += `<path ${width} d="${a1 - a0 >= 360 ? `M${at_(0)}A${r} ${r} 0 1 1 ${at_(180)}A${r} ${r} 0 1 1 ${at_(0)}Z` : `M${at_(a0)}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${at_(a1)}`}"/>`;
    } else {
      s += `<path ${width} d="M${Array.from({ length: q.pts.length / 2 }, (_, n) => `${f(q.pts[n * 2])} ${f(q.pts[n * 2 + 1])}`).join('L')}"/>`;
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${f(x0)} ${f(y0)} ${f(x1 - x0)} ${f(y1 - y0)}">${s}</g><path style="fill: #000; stroke: none" fill-rule="evenodd" d="${ink}"/></svg>`;
}
