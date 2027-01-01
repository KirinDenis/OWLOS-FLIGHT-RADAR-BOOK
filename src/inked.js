// The screens of a small board as drawings: a twin that tells what it draws (record.js) is worked like the board itself,
// and its lists become SVGs here. node src/inked.js cyd [name ...] does the jobs of cyd/screens.js, into cyd/pics
const fs = require('fs');
const path = require('path');
const site = require('./site.js');
const browser = require('./browser.js');

const one = async (folder, { board, jobs, what, help = {} }, only, port) => {
  const server = await site(port);
  const b = await browser(port + 600);
  const lists = path.join(__dirname, 'out/lists');
  const pics = path.join(__dirname, folder, 'pics');
  fs.mkdirSync(pics, { recursive: true });
  fs.mkdirSync(lists, { recursive: true });
  try {
    await b.size(1000, 700);
    await b.open(`http://127.0.0.1:${port}/twin.html`);
    for (let i = 0; i < 100 && !(await b.run('return !!window.Glass;')); i++) {
      await b.wait(100);
    }
    await b.run(`await new Promise((r, x) => { const s = document.createElement('script'); s.src = '/rec/rec${board}.js'; s.onload = r; s.onerror = x; document.head.append(s); }); window.Twin9 = window.Rec${board};`);
    for (const [name, job] of Object.entries(jobs)) {
      if (only.length && !only.includes(name)) {
        continue;
      }
      const out = JSON.parse(await b.run(`const g = new Glass(); const pics = {}; await g.start(${JSON.stringify({ utc: job.utc, home: job.home })}); const k = g.w / 320; const { P, NETS } = ${JSON.stringify(what)}; g.held('OWL NEST', (at) => g.m._book_net(1, at)); NETS.forEach((n) => g.held(n[0], (at) => g.m._book_ap(at, n[1], n[2], n[3])));
        const take = async (n) => {
          if (g.m._book_draw) { g.m._twin_due(g.t); await g.run(33); g.m._rec_on(1); g.m._book_draw(); g.m._twin_glass(); } else { g.m._rec_on(1); await g.run(1); }
          g.m._rec_on(0); pics[n] = [g.w, g.h, g.m.UTF8ToString(g.m._rec_said()), g.picture().toDataURL()]; };
        const seen = async (word) => {                       // where a word stands on the screen now
          g.m._rec_on(1); await g.run(1); g.m._rec_on(0);
          for (const l of g.m.UTF8ToString(g.m._rec_said()).split('\\n')) {
            const q = l.split(' ');
            const n = q[2] === 'text' ? 10 : q[2] === 'micro' ? 8 : 0;
            if (n && q.slice(n).join(' ') === word) { return [+q[3], +q[4] - (q[2] === 'text' ? 5 : 0)]; }
          }
          return null;
        };
        ${Object.entries(help).map(([n, f]) => `const ${n} = ${f.toString()};`).join(' ')}
        const job = ${job.toString()};
        await job(g, { take, seen, tap: ([x, y], ms) => g.tap(x, y, ms), k, P });
        return JSON.stringify(pics);`));
      for (const [n, [w, h, list, png]] of Object.entries(out)) {
        fs.writeFileSync(path.join(pics, `${board}-${n}.txt`), `${w} ${h}\n${list}`);
        fs.writeFileSync(path.join(lists, `${folder}-${board}-${n}.png`), Buffer.from(png.split(',')[1], 'base64'));
      }
      console.log(board, name, Object.keys(out).join(' '));
    }
  } finally {
    await b.close();
    server.close();
  }
};

const [folder, ...only] = process.argv.slice(2);
Promise.all(require(path.join(__dirname, folder, 'screens.js')).map((what, i) => one(folder, what, only, Number(process.env.PORT ?? 8860) + i * 7))).then(() => process.exit(0), (e) => {
  console.log(e.message);
  process.exit(1);
});
