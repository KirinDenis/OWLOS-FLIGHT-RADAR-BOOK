// Runs in the page: the 7" board's own radar (its twin), with a clock of ours and made-up planes, ships, networks and
// weather round Trencin. A finger is put on it, and its screen read.
import { Sky, HOME as SKY_AT } from '/cockpit/sky.js';
import { Sea } from '/cockpit/sea.js';
import { ink } from '/ink.js';

const HOME = { lat: 48.8945, lon: 18.0444, place: 'TRENCIN', country: 'SK' };
const PORT = { lat: 51.955, lon: 4.05, place: 'ROTTERDAM', country: 'NL' };   // where the ships are: Trencin has none
let UTC = Date.UTC(2026, 11, 29, 12, 26) / 1000;
const NETS = [                                         // number, channel, side, lock, generation, devices, load, level, slow, share, first, last
  [1, 6, 0, 4, 6, 7, 61, -480, -485, 90, 60000, 200, 'OWL NEST'], [2, 1, 0, 3, 4, 3, 40, -570, -568, 40, 60000, 300, 'OWL 12'],
  [3, 11, 0, 4, 6, 12, 117, -660, -655, 160, 60000, 400, 'OWL CAFE'], [4, 1, 0, 3, 5, 2, 22, -710, -712, 30, 60000, 500, 'OWL PRINTER'],
  [5, 9, 0, 0, 4, 5, 50, -735, -730, 60, 60000, 300, 'OWL GUEST'], [6, 11, 0, 3, 4, 1, 12, -790, -788, 20, 60000, 700, 'OWL TV'],
];

let clock = 60000;                                     // the radar asks the page what time it is: it is ours
performance.now = () => clock;

const turn = (n, f) => Array.from({ length: n }, (_, i) => f(i));

// Open-Meteo's three answers in its own words
function weather(m) {
  const hour0 = UTC - UTC % 3600;
  const temp = (i) => -1.5 - 3.5 * Math.cos((i - 1) / 24 * 2 * Math.PI + 2.6) + (i > 12 ? 0.8 : 0);
  const pres = (i) => 1018 - 0.12 * i + 1.6 * Math.sin(i / 4);
  const hours = {
    time: turn(24, (i) => hour0 + i * 3600), temperature_2m: turn(24, (i) => +temp(i).toFixed(1)), weather_code: turn(24, (i) => (i < 6 ? 2 : i < 11 ? 3 : i < 17 ? 73 : i < 20 ? 3 : 1)),
    cloud_cover: turn(24, (i) => (i < 6 ? 45 : i < 20 ? 95 : 25)), precipitation: turn(24, (i) => (i > 10 && i < 17 ? 0.6 : 0)), pressure_msl: turn(24, (i) => +pres(i).toFixed(1)),
    wind_speed_10m: turn(24, (i) => 14 + (i % 7)), wind_direction_10m: turn(24, (i) => 300 + i), wind_gusts_10m: turn(24, (i) => 26 + (i % 7)), uv_index: turn(24, (i) => (i < 3 ? 0.6 : 0)),
  };
  const forecast = {
    utc_offset_seconds: 3600, elevation: 211, current: { time: UTC, temperature_2m: -1.6, apparent_temperature: -6.1, relative_humidity_2m: 78, weather_code: 2, pressure_msl: 1018.2, wind_speed_10m: 14, wind_direction_10m: 305, wind_gusts_10m: 27, uv_index: 0.6 },
    hourly: hours, daily: { time: turn(5, (i) => hour0 - 13 * 3600 + i * 86400), weather_code: [2, 73, 3, 1, 61], temperature_2m_max: [-1, 0, 2, 3, 5], temperature_2m_min: [-6, -7, -4, -3, 1] },
  };
  const air = { current: { time: UTC, european_aqi: 38, pm2_5: 11 }, hourly: { time: hours.time, european_aqi: turn(24, (i) => 34 + (i % 9)) } };
  const past = { hourly: { time: turn(25, (i) => hour0 + (i - 24) * 3600), pressure_msl: turn(25, (i) => +pres(i - 24).toFixed(1)), temperature_2m: turn(25, (i) => +temp(i - 24).toFixed(1)), weather_code: turn(25, () => 3), precipitation: turn(25, () => 0) } };
  const at = [forecast, air, past].map((o) => m.stringToNewUTF8(JSON.stringify(o)));
  m._twin_weather(...at);
  at.forEach((p) => m._free(p));
}

export class Glass {
  async start({ map = false, utc = Date.UTC(2026, 11, 29, 12, 26) / 1000, home = HOME } = {}) {
    UTC = utc;
    this.home = home;
    const m = await window.Twin9();
    this.m = m;
    this.t = clock = 60000;
    this.map = map;
    m._twin_init(this.t);
    m._twin_board(1);
    [this.w, this.h] = [m._twin_width(), m._twin_height()];
    this.canvas = document.createElement('canvas');
    [this.canvas.width, this.canvas.height] = [this.w, this.h];
    this.sky = new Sky();
    this.sea = new Sea();
    this.cfg = { range: 25, up: 0, theme: 0, look: 0, map: 1, ground: 1, dist_unit: 0, alt_unit: 0, labels: 0 };
    this.apply({});
    this.held('sk', (at) => m._twin_units(0, 0, 0, 0, at));
    this.held(PORT.place, (at) => this.held(PORT.country, (cc) => m._twin_sea_at(1, PORT.lat, PORT.lon, at, cc)));
    weather(m);
    this.nets(true);
    this.news();
    await this.run(500);
  }

  held(text, fn) {
    const at = this.m.stringToNewUTF8(text);
    fn(at);
    this.m._free(at);
  }

  apply(change) {
    const c = Object.assign(this.cfg, change);
    this.held(this.home.place, (at) => this.held(this.home.country, (cc) => this.m._twin_cfg(this.home.lat, this.home.lon, at, cc, c.range, c.up, c.theme, c.look, c.map, c.ground, c.dist_unit, c.alt_unit, c.labels)));
  }

  app(word) {
    this.held(word, (at) => this.m._twin_app(at));
  }

  // what the board hears of planes, ships and its own WiFi: every few seconds
  news() {
    const { m, sky, sea, t } = this;
    this.held('ADSB.LOL', (at) => m._twin_sky_begin(t, at));
    for (const p of sky.planes) {
      const say = JSON.parse(sky.line(p));
      say.lat += this.home.lat - SKY_AT.lat;
      say.lon = this.home.lon + p.x / (111.32 * Math.cos(this.home.lat * Math.PI / 180));
      this.held(JSON.stringify(say), (at) => m._twin_sky_plane(at));
    }
    m._twin_sky_end(t, sky.planes.length);
    m._twin_sea_begin(t, 0, PORT.lat, PORT.lon);
    for (const s of sea.ships) {
      const say = JSON.parse(sea.line(s));
      say.geometry.coordinates = [PORT.lon + s.x / (111.32 * Math.cos(PORT.lat * Math.PI / 180)), PORT.lat + s.y / 110.574];
      say.properties.seen = `${new Date((UTC + (t - 60000) / 1000) * 1000).toISOString().slice(0, 19)}Z`;
      this.held(JSON.stringify(say), (at) => m._twin_sea_ship(at));
    }
    m._twin_sea_end(t);
    this.held(`1 1 0 -57 482000000 31000000 ${turn(8, () => '200 800 1400 600').join(' ')}`, (at) => m._twin_net(t, at));
  }

  nets(first) {
    const { m, t } = this;
    const all = (f) => turn(13, (i) => f(i + 1)).join(' ');
    const hear = (line) => this.held(line, (at) => m._twin_air(t, at));
    const share = (c) => 60 + 420 * Math.exp(-((c - 6) ** 2) / 3) + 300 * Math.exp(-((c - 1) ** 2) / 2) + 560 * Math.exp(-((c - 11) ** 2) / 2.4);
    if (first) {
      hear('NEW 60000');
      for (let r = 0; r < 24; r++) {
        hear(`ROW ${all((c) => Math.round(share(c) * (0.7 + 0.3 * Math.sin(r * 0.9 + c)) / 4))}`);
      }
    }
    NETS.forEach((n) => hear(`NET ${n.join(' ')}`));
    hear(`NOW 6 1 5120 1 ${all((c) => `${Math.round(share(c) * 0.6)} ${Math.round(share(c))}`)}`);
  }

  // so many ms of its life, a finger on it or none
  async run(ms, finger = null) {
    const { m } = this;
    for (const end = this.t + ms; this.t < end;) {
      this.t += 33;
      clock = this.t;
      this.sky.step(0.033);
      this.sea.step(0.033);
      this.beat = (this.beat ?? 0) + 1;
      if (this.beat % 150 === 0) {
        this.news();
        this.nets(false);
      }
      if (m._twin_print) {                             // the e-paper prints when it has something to print
        m._twin_print(this.t, UTC + Math.floor((this.t - 60000) / 1000));
        this.p = m._twin_glass();
        continue;
      }
      this.p = m._twin_frame(this.t, UTC + Math.floor((this.t - 60000) / 1000), finger ? 1 : 0, finger?.[0] ?? 0, finger?.[1] ?? 0);
      if (this.map && this.beat % 20 === 0) {
        await this.tiles();
      }
    }
  }

  async tiles() {
    const { m } = this;
    const n = m._twin_map_wanted();
    if (!n) {
      return;
    }
    for (let k = 0; k < n; k++) {
      const [z, x, y] = m.UTF8ToString(m._twin_map_url(k)).replace(/\.png.*/, '').split('/').slice(-3);
      const r = await fetch(`/tiles/${z}_${x}_${y}.png`);
      if (r.ok) {
        const b = new Uint8Array(await r.arrayBuffer());
        const at = m._malloc(b.length);
        m.HEAPU8.set(b, at);
        m._twin_map_tile(k, at, b.length);
        m._free(at);
      } else {
        this.missing = (this.missing ?? new Set()).add(`${z}_${x}_${y}`);
      }
    }
    m._twin_map_end();
  }

  async tap(x, y, after = 700) {
    await this.run(100, [x, y]);
    await this.run(after);
  }

  async drag(from, to, ms = 600) {
    const n = 12;
    for (let i = 0; i <= n; i++) {
      await this.run(ms / n, [from[0] + (to[0] - from[0]) * i / n, from[1] + (to[1] - from[1]) * i / n]);
    }
    await this.run(400);
  }

  // how the windows are drawn: 0 CLASSIC, 1 DIGITAL, 2 SOFT; all that can be shown is
  look(n) {
    this.m._twin_tube(this.t, n, 1, 1, 1, 1, 0, 0, 7, 0, 0, 0);
  }

  log(text) {
    (this.words ??= []).push(text);
  }

  pixels() {
    return new Uint8ClampedArray(this.m.HEAPU8.buffer, this.p, this.w * this.h * 4).slice();
  }

  // so many ms, and of each point the darkest it was: what sweeps over the picture is gone, what stands still stays
  async still(ms) {
    let least = this.pixels();
    for (const end = this.t + ms; this.t < end;) {
      await this.run(150);
      const now = this.pixels();
      least = least.map((v, i) => Math.min(v, now[i]));
    }
    this.kept = least;
  }

  picture() {
    this.canvas.getContext('2d').putImageData(new ImageData(this.kept ?? this.pixels(), this.w, this.h), 0, 0);
    this.kept = null;
    return this.canvas;
  }

  // a part of the screen, [x, y, w, h], as ink: four points to one of its own
  inked([x, y, w, h], how) {
    const all = ink(this.picture(), how);
    const k = all.width / this.w;
    const c = document.createElement('canvas');
    [c.width, c.height] = [w * k, h * k];
    c.getContext('2d').drawImage(all, -x * k, -y * k);
    return c;
  }

  // the same as an SVG: the ink's outlines, in the screen's own points
  drawn(box, how, outline) {
    const c = this.inked(box, how);
    const px = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
    const v = new Float32Array(c.width * c.height);
    for (let i = 0; i < v.length; i++) {
      v[i] = px[i * 4 + 3] / 255;
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${box[2]} ${box[3]}"><path style="fill: #000; stroke: none" fill-rule="evenodd" d="${outline(v, c.width, c.height, c.width / box[2])}"/></svg>`;
  }
}
