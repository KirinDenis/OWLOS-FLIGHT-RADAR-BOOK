// What is done with the small boards, and which of their screens are taken. The places are of the board it is done on: a key of
// the panel by its number, the rest by its name
const WHERE = {
  1: { house: [305, 13], light: [265, 13], ships: [235, 13], dots: [316, 120], keys: [246, 273, 301], two: [257, 301], row: [270, 78], y: 218, gear: [307, 8], tabs: 53, bar: 220, list: [120, 100], away: [284, 13] },
  2: { house: [460, 17], light: [409, 16], ships: [370, 16], dots: [477, 160], keys: [338, 391, 447], two: [390, 460], row: [390, 138], y: 298, gear: [462, 11], tabs: 79, bar: 302, list: [160, 110], away: [430, 17] },
};
const NETS = [['OWL NEST', -48, 0, 1], ['OWL 12', -57, 0, 0], ['OWL CAFE', -66, 0, 0], ['OWL PRINTER', -71, 0, 0], ['OWL GUEST', -74, 1, 0], ['OWL TV', -79, 0, 0]];

const start = async (g, { take, tap }) => {
  g.held('', (at) => g.m._book_net(0, at));
  g.app('RADAR');
  await g.run(4000);
  await take('demo');
};
const jobs = {
  start,
  wifi: async (g, { take, tap, seen, P, k }) => {
    // to a row of SET's DATA, and its key at the right
    const row = async (word) => {
      g.app('DESK');
      await g.run(2500);
      await tap(P.gear, 1000);
      await tap([P.tabs * 1.5, P.bar], 900);
      for (let i = 0; i < 14; i++) {
        const at = await seen(word);
        if (at && at[1] > 40 && at[1] < g.h * 0.8) {
          return tap([g.w - 40, at[1] + 6], 1500);
        }
        await g.drag([100 * k, g.h * 0.6], [100 * k, g.h * 0.42], 900);
        await g.run(1200);
      }
      return null;
    };
    await row('WIFI');
    g.held('', (at) => g.m._book_ap(at, 0, 0, 0));
    await g.run(300);
    await take('wifi');
    await tap(await seen('OWL 12'), 1200);
    await take('wifi-keys');
    await row('HOME');
    await take('home-keys');
    await row('ABOUT');
    await take('about');
  },
  home: async (g, { take, tap }) => {
    g.app('DESK');
    await g.run(3000);
    await take('desk-home');
    g.held('', (at) => g.m._book_net(0, at));
    await g.run(500);
    await take('desk-nowifi');
  },
  desk: async (g, { take, tap, P }) => {
    g.app('DESK');
    await g.run(2200);                                   // both within four seconds: then the twin has traffic of its own
    await take('desk');
    await tap([g.w / 2, g.h / 2], 1000);
    await take('desk-owl');
  },
  radar: async (g, { take, tap, P }) => {
    g.app('RADAR');
    await g.run(5000);
    await take('radar');
    await tap(P.row, 1200);
    await take('radar-picked');
  },
  list: async (g, { take, tap, P }) => {
    g.app('RADAR');
    await g.run(5000);
    await tap([P.two[0], P.y], 1200);
    await take('radar-list');
  },
  map: async (g, { take, tap, P }) => {
    g.apply({ range: 10 });
    g.app('MAP');
    await g.run(5000);
    await take('map');
    await tap(P.dots, 1500);
    await take('map-panel');
    await tap(P.row, 1500);
    await take('map-picked');
  },
  mapships: async (g, { take, tap, P }) => {
    g.apply({ range: 10 });
    g.app('MAP');
    await g.run(5000);
    await tap(P.ships, 5000);
    await take('map-ships');
    await tap(P.light, 1500);
    await take('map-light');
  },
  weather: async (g, { take, tap, P }) => {
    g.app('WEATHER');
    await g.run(5000);
    await take('weather');
    await tap([g.w / 2, g.h / 2], 2500);
    await take('weather-2');
    await tap([g.w / 2, g.h / 2], 2500);
    await take('weather-3');
    await tap([g.w / 2, g.h / 2], 2500);
    await tap(P.dots, 2500);
    await take('weather-panel');
  },
  ships: async (g, { take, tap, P }) => {
    g.app('SHIPS');
    await g.run(9000);
    await tap(P.dots, 2000);
    await take('ships');
    await tap(P.row, 1500);
    await take('ships-picked');
  },
  sky: async (g, { take, tap, P }) => {
    g.app('SKY');
    await g.run(5000);
    await take('sky');
    await tap([P.keys[1], P.y], 2500);
    await take('sky-sun');
    await tap([P.keys[2], P.y], 2500);
    await take('sky-moon');
    await tap([P.keys[0], P.y], 1500);
    await tap(P.row, 1500);
    await take('sky-picked');
  },
  scan: async (g, { take, tap, P }) => {
    g.app('SCAN');
    await g.run(9000);
    await take('scan');
    await tap([P.keys[1], P.y], 2500);
    await take('scan-waves');
    await tap([P.keys[2], P.y], 2500);
    await take('scan-list');
    await tap([g.w * 0.3, g.h * 0.15], 2500);
    await take('scan-picked');
    await tap([P.keys[0], P.y], 3000);
    await take('scan-find');
  },
  set: async (g, { take, tap, P, k }) => {
    g.app('DESK');
    await g.run(3000);
    await tap(P.gear, 1000);
    for (const [i, n] of ['view', 'data', 'units', 'radar', 'led'].entries()) {
      await tap([P.tabs * (i + 0.5), P.bar], 900);
      await take(`set-${n}`);
      for (const page of [2, 3, 4]) {
        await g.drag([100 * k, g.h * 0.77], [100 * k, g.h * 0.15], 900);
        await g.run(1200);
        await take(`set-${n}-${page}`);
      }
    }
  },
};
jobs.home.home = { lat: 40.67, lon: -74.05, place: 'NEW YORK', country: 'US' };   // where a new board looks
jobs.sky.utc = Date.UTC(2026, 11, 29, 20, 30) / 1000;     // a sky with stars in it
module.exports = [1, 2].map((board) => ({ board, jobs, what: { P: WHERE[board], NETS } }));
