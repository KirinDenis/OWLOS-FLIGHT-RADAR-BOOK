// The 7" board's own screens as ink on paper, each shape by its outline, into pics/: its windows' sides, their pages and settings, the pictures that
// are lines already. The rest is drawn by hand: glass.js, windows.js, instruments.js, pages.js, setup.js. node src/7in/screens.js [radar ships ...]
const fs = require('fs');
const path = require('path');
const site = require('../site.js');
const browser = require('../browser.js');

const PICS = path.join(__dirname, 'pics');
const PORT = Number(process.env.PORT ?? 8875);          // another one for each run beside another
const PAGE = [550, 435];
const SET = [762, 435];
const NEXT = [702, 435];

// each: what is done with the radar (g, twin.js), and what is taken: side(name), left(name), part(name, box)
const JOBS = {
  radar: async (g, { side, tap }) => {
    g.look(1);
    g.app('RADAR');
    await g.run(7000);
    side('radar-1');
    for (const n of [2, 3, 4, 5]) {
      await tap(PAGE, 1500);
      side(`radar-${n}`);
    }
    await tap(PAGE, 500);
    await tap([620, 320], 900);
    side('radar-picked');
    await tap(SET, 900);
    side('radar-set-1', true);
    for (const n of [2, 3, 4]) {
      await tap(PAGE, 900);
      side(`radar-set-${n}`, true);
    }
  },
  ships: async (g, { side, left, tap }) => {
    g.look(1);
    g.app('SHIPS');
    await g.run(9000);
    await tap([297, 200], 900);                        // OWL TUG
    side('ships-1');
    await tap([297, 200], 500);
    for (const n of [2, 3]) {
      await tap(PAGE, 1500);
      side(`ships-${n}`);
    }
  },
  weather: async (g, { side, left, tap }) => {
    g.look(1);
    g.app('WEATHER');
    await g.run(5000);
    side('weather-1');
    for (const n of [2, 3]) {
      await tap(PAGE, 1500);
      side(`weather-${n}`);
    }
    await tap(SET, 900);
    side('weather-set-1', true);
    await tap(PAGE, 900);
    side('weather-set-2', true);
    await tap(SET, 500);
    await tap(NEXT, 1500);
    left('weather-graphs', { wide: 6 });
  },
  sky: async (g, { side, left, tap }) => {
    g.look(1);
    g.app('SKY');
    await g.run(5000);
    side('sky-1');
    left('sky');
    for (const n of [2, 3, 4, 5]) {
      await tap(PAGE, 1500);
      side(`sky-${n}`);
    }
    await tap(PAGE, 500);
    await tap([620, 320], 1200);
    side('sky-picked');
    await tap(SET, 900);
    side('sky-set', true);
  },
  scan: async (g, { side, left, tap }) => {
    g.look(1);
    g.app('SCAN');
    await g.run(5000);
    side('scan-1');
    for (const n of [2, 3, 4, 5]) {
      await tap(PAGE, 1500);
      side(`scan-${n}`);
    }
    await tap(PAGE, 500);
    for (const n of ['waves', 'list', 'find']) {
      await tap(NEXT, 2500);
      left(`scan-${n}`);
      side(`scan-${n}-side`);
    }
  },
};

(async () => {
  fs.mkdirSync(PICS, { recursive: true });
  const only = process.argv.slice(2);
  const server = await site(PORT);
  const b = await browser(PORT + 600);
  try {
    await b.size(1000, 700);
    await b.open(`http://127.0.0.1:${PORT}/twin.html`);
    for (let i = 0; i < 100 && !(await b.run('return !!(window.Glass && window.Twin9);')); i++) {
      await b.wait(100);
    }
    for (const [name, job] of Object.entries(JOBS)) {
      if (only.length && !only.includes(name)) {
        continue;
      }
      const said = await b.run(`window.pics = {}; const g = new Glass(); await g.start(${name === 'sky' ? '{ utc: Date.UTC(2026, 11, 29, 20, 30) / 1000 }' : ''});
        const { outline } = await import('/vector.js');
        const take = (n, box, o) => { pics[n] = g.drawn(box, o, outline); };
        const [PAGE, SET, NEXT] = ${JSON.stringify([PAGE, SET, NEXT])};
        const job = ${job.toString()};
        await job(g, { tap: ([x, y], ms) => g.tap(x, y, ms), part: take, left: (n, o) => take(n, [0, 0, 492, 480], o),
          side: (n, set) => take(n, [514, 0, 286, 480], { light: set ? [[733, 409, 58, 54]] : [], floor: set ? 0.17 : 0.12, wide: 5, crumbs: 30, leave: [[522, 445, 56, 9], [594, 445, 124, 9].slice(0, /scan|weather|sky/.test(n) ? 4 : 0), [524, 404, 52, 6], [594, 404, 124, 6], [736, 404, 52, 6], [732, 12, 56, 6]].filter((b) => b.length) }) });
        return JSON.stringify({ names: Object.keys(pics), words: g.words ?? [] });`);
      const { names, words } = JSON.parse(said);
      for (const n of names) {
        fs.writeFileSync(path.join(PICS, `${n}.svg`), await b.run(`return pics['${n}'];`));
      }
      console.log(name, names.length, words.join(' | '));
    }
  } finally {
    await b.close();
    server.close();
  }
})().then(() => process.exit(0), (e) => {
  console.log(e.message);
  process.exit(1);
});
