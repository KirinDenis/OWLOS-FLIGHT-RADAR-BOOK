// What is done with the e-paper board, and which of its screens are taken. It has no touch: its keys are pressed
const P = { up: 1, down: 2, ok: 3, okLong: 4, menu: 5, menuLong: 6, exit: 7 };

const press = async (g, key, ms = 9000) => {
  g.m._twin_key(key, g.t);
  await g.run(ms);
};
const jobs = {
  start: async (g, { take }) => {
    g.app('RADAR');
    await g.run(12000);
    g.held('', (at) => g.m._book_net(0, at));          // right before: the twin tells its own every few seconds
    await take('demo');
  },
  home: async (g, { take }) => {
    g.app('DESK');
    await g.run(9000);
    await take('desk-home');
  },
  desk: async (g, { take, P }) => {
    g.app('DESK');
    await g.run(3300);
    await take('desk');
    await press(g, P.down, 3000);
    await press(g, P.down, 3000);
    await take('desk-scan');
    await press(g, P.menu, 6000);
    await take('about');
  },
  radar: async (g, { take, P }) => {
    g.app('RADAR');
    await g.run(12000);
    await take('radar');
    await press(g, P.ok);
    await take('radar-picked');
    g.m._twin_key(P.down, g.t);
    await g.run(700);
    await take('radar-gather');
  },
  map: async (g, { take, P }) => {
    g.apply({ range: 10 });
    g.app('MAP');
    await g.run(12000);
    await take('map');
    await press(g, P.ok);
    await take('map-picked');
  },
  weather: async (g, { take, P }) => {
    g.app('WEATHER');
    await g.run(12000);
    await take('weather');
    for (const n of [2, 3]) {
      await press(g, P.down);
      await take(`weather-${n}`);
    }
  },
  ships: async (g, { take, P }) => {
    g.app('SHIPS');
    await g.run(12000);
    await take('ships');
    await press(g, P.ok);
    await take('ships-picked');
  },
  sky: async (g, { take, P }) => {
    g.app('SKY');
    await g.run(12000);
    await take('sky');
    await press(g, P.down);
    await take('sky-sun');
    await press(g, P.down);
    await take('sky-moon');
    await press(g, P.down);
    await press(g, P.ok);
    await take('sky-picked');
  },
  scan: async (g, { take, P }) => {
    g.app('SCAN');
    await g.run(12000);
    await take('scan');
    await press(g, P.down);
    await take('scan-waves');
    await press(g, P.down);
    await take('scan-list');
    await press(g, P.ok);
    await take('scan-picked');
    await press(g, P.ok);
    await take('scan-find');
  },
};
jobs.home.home = { lat: 40.67, lon: -74.05, place: 'NEW YORK', country: 'US' };   // where a new board looks
jobs.sky.utc = Date.UTC(2026, 11, 29, 20, 30) / 1000;     // a sky with stars in it
module.exports = [{ board: 5, jobs, help: { press }, what: { P, NETS: [] } }];
