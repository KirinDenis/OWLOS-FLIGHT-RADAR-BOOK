// What is done with the round board, and which of its screens are taken. A thing is tapped by its place on the glass
const P = { sky: [120, 41], radar: [41, 120], weather: [199, 120], map: [120, 199], gear: [186, 54], owl: [120, 120], row: [48, 96, 144, 192], y: 167, empty: [120, 60], card: [120, 170] };

// the keys come with a tap on a spot with nothing on it
const row = async (g, { seen, tap }) => {
  for (const at of [[120, 40], [60, 80], [180, 70], [70, 150], [120, 95], [170, 100]]) {
    await tap(at, 400);
    if (await seen('SET')) {
      return;
    }
    g.m._twin_pick(0);
    await g.run(300);
  }
  throw new Error('no row of keys');
};
const nearest = (g) => {
  const [p] = [...g.sky.planes].filter((q) => !q.ground).sort((a, b) => Math.hypot(a.x, a.y) - Math.hypot(b.x, b.y));
  g.m._twin_pick(parseInt(JSON.parse(g.sky.line(p)).hex, 16));
};
const jobs = {
  start: async (g, { take }) => {
    g.held('', (at) => g.m._book_net(0, at));
    g.app('RADAR');
    await g.run(4000);
    await take('demo');
  },
  home: async (g, { take }) => {
    g.app('DESK');
    await g.run(3000);
    await take('desk-home');
    g.held('', (at) => g.m._book_net(0, at));
    await g.run(500);
    await take('desk-nowifi');
  },
  desk: async (g, { take, tap }) => {
    g.app('DESK');
    await g.run(2200);
    await take('desk');
    await tap([120, 120], 1000);
    await take('desk-owl');
  },
  radar: async (g, { take, seen, tap }) => {
    g.app('RADAR');
    await g.run(5000);
    await take('radar');
    await row(g, { seen, tap });
    await take('radar-row');
    await tap([P.row[2], P.y], 1200);
    await take('radar-list');
  },
  picked: async (g, { take }) => {
    g.app('RADAR');
    await g.run(5000);
    nearest(g);
    await g.run(700);
    await take('radar-picked');
  },
  map: async (g, { take, seen, tap }) => {
    g.apply({ range: 10 });
    g.app('MAP');
    await g.run(5000);
    await take('map');
    nearest(g);
    await g.run(700);
    await take('map-picked');
    g.m._twin_pick(0);
    await g.run(300);
    await row(g, { seen, tap });
    await take('map-row');
    await tap([P.row[1], P.y], 1500);
    await g.run(6000);
    await take('map-light');
  },
  weather: async (g, { take, tap }) => {
    g.app('WEATHER');
    await g.run(5000);
    await take('weather');
    for (const n of [2, 3]) {
      await tap([120, 60], 700);
      await take(`weather-${n}-row`);
      await g.run(6000);
      await take(`weather-${n}`);
    }
  },
  sky: async (g, { take, tap }) => {
    g.app('SKY');
    await g.run(5000);
    await take('sky');
    await tap([14, 120], 500);
    await take('sky-row');
    for (const [i, n] of ['now', 'sun', 'moon'].entries()) {
      await tap([P.row[1 + i], P.y], 900);
      await take(`sky-${n}`);
      await tap([14, 120], 700);
      await tap([14, 120], 700);
    }
    await tap([P.row[1], P.y], 900);
  },
  star: async (g, { take, tap, seen }) => {
    g.app('SKY');
    await g.run(5000);
    for (const w of ['JUPITER', 'SATURN', 'CAPELLA', 'VEGA', 'MARS']) {
      const at = await seen(w);
      if (at) {
        await tap([at[0] - 5, at[1]], 900);
        await take('sky-picked');
        return;
      }
    }
    await tap([120, 100], 900);
    await take('sky-picked');
  },
  set: async (g, { take, tap }) => {
    g.app('DESK');
    await g.run(3000);
    await tap(P.gear, 1000);
    for (const [i, n] of ['view', 'data'].entries()) {
      await tap([[86, 122][i], 210], 900);
      for (const page of [1, 2, 3, 4, 5, 6, 7, 8]) {
        await take(`set-${n}-${page}`);
        await g.drag([90, 170], [90, 60], 900);
        await g.run(1000);
      }
    }
  },
  // the last rows of the two lists, and the page behind the last of them
  about: async (g, { take, tap, seen }) => {
    g.app('DESK');
    await g.run(3000);
    await tap(P.gear, 1000);
    for (const [x, name] of [[86, 'set-view-9'], [122, 'about']]) {
      await tap([x, 210], 900);
      for (let i = 0; i < 12; i++) {
        await g.drag([90, 170], [90, 60], 500);
      }
      await g.run(1000);
      if (name === 'about') {
        await tap([165, (await seen('ABOUT'))[1] + 6], 1500);
      }
      await take(name);
    }
  },
};
jobs.home.home = { lat: 40.67, lon: -74.05, place: 'NEW YORK', country: 'US' };   // where a new board looks
jobs.sky.utc = jobs.star.utc = Date.UTC(2026, 11, 29, 20, 30) / 1000;     // a sky with stars in it
module.exports = [{ board: 4, jobs, help: { row, nearest }, what: { P, NETS: [] } }];
