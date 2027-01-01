// A dashboard's plates and its single controls as line drawings, into a folder: what 7in/draw.js and cyd/draw.js do, each with its own
// lists. The arguments are names of drawings: only those are made, or all of them
const fs = require('fs');
const path = require('path');
const site = require('./site.js');
const browser = require('./browser.js');

const PORT = Number(process.env.PORT ?? 8871);         // another one for each run beside another
const only = process.argv.slice(2);
const wanted = (name) => !only.length || only.includes(name);

// board: its number for site.js. PLATES: the plates that are always there; SMALL: those that stand small on a sheet too; BAYS: the
// panels under them, each with what its dials say: in the page b is its controls by their names; NEAR: single controls
// SAYS: what the plates that are always there are told to show, if they have dials of their own
module.exports = function draw({ PICS, board, PLATES, SMALL, BAYS, NEAR, SAYS = '' }) {
  (async () => {
    fs.mkdirSync(PICS, { recursive: true });
    const server = await site(PORT, board);
    const b = await browser(PORT + 600);
    const take = async (name, plate, k, more) => {
      const n = await b.run(`window.pic = lines.linesOf(C.${plate}, ${k}, ${JSON.stringify(more)}); return pic.length;`);
      let s = '';
      for (let i = 0; i < n; i += 4e6) {
        s += await b.run(`return pic.slice(${i}, ${i + 4e6});`);
      }
      fs.writeFileSync(path.join(PICS, `${name}.svg`), s);
      console.log(name, Math.round(n / 1000), 'KB');
    };
    try {
      await b.size(1500, 1100);
      await b.open(`http://127.0.0.1:${PORT}/book.html?allow=${board}`);
      let up = false;
      for (let i = 0; i < 150 && !up; i++) {
        await b.wait(150);
        up = await b.run('return !!(window.book && book.app.units[0]?.online && book.winOf(book.app.units[0])?.panel);');
      }
      if (!up) {
        throw new Error('no panel came up');
      }
      await b.run(`book.boards.sound.on = false; const w = book.winOf(book.app.units[0]); if (!w.open) { w.q('.set').click(); } window.C = w.panel; window.lines = await import('/lines.js');`);
      await b.wait(1500);
      console.log('the panel under it:', await b.run(`C.twin.app('RADAR'); C.heard(C.twin.cfg()); C.open('board'); await new Promise((r) => setTimeout(r, 1200)); C.open('radar'); return C.bay;`));
      await b.run("const g = C.control('wifi'); g.read({ v: 45 }); g.show = g.read = () => {};");   // the needle between two figures, not over one
      await b.wait(3000);
      if (SAYS) {
        await b.run(`${SAYS} await new Promise((r) => setTimeout(r, 2500));`);
      }
      const pens = { fine: 0.2, bold: 0.45, merge: 0.22 };
      for (const [name, plate] of Object.entries(PLATES).filter(([n]) => wanted(n))) {
        await take(name, plate, 16, pens);
      }
      // the same with heavier pens: they stand small on a sheet
      const called = (plate) => `small-${Object.keys(PLATES).find((n) => PLATES[n] === plate) ?? plate.replace('bays.', '')}`;
      const heavier = { fine: 0.28, bold: 0.6, pen: 1.1, merge: 0.45 };
      const later = (plate) => plate.startsWith('bays.') && !!BAYS[plate.slice(5)];   // one whose dials are told what to say: after that
      for (const plate of SMALL.filter((n) => wanted(called(n)) && !later(n))) {
        await take(called(plate), plate, 16, heavier);
      }
      await b.run('C.needles = () => {};');               // from here on they say what is said here
      for (const [name, values] of Object.entries(BAYS).filter(([n]) => wanted(`bay-${n}`) || (later(`bays.${n}`) && SMALL.includes(`bays.${n}`) && wanted(`small-${n}`)))) {
        await b.run(`C.open('${name}'); await new Promise((r) => setTimeout(r, 700)); const b = C.bays['${name}'].by; ${values} await new Promise((r) => setTimeout(r, 1800));`);
        await take(`bay-${name}`, `bays.${name}`, 16, pens);
        if (later(`bays.${name}`) && SMALL.includes(`bays.${name}`)) {
          await take(`small-${name}`, `bays.${name}`, 16, heavier);
        }
      }
      for (const [name, [plate, view, crumbs]] of Object.entries(NEAR).filter(([n]) => wanted(`near-${n}`))) {
        await take(`near-${name}`, plate, 24, { fine: 0.12, bold: 0.27, view, crumbs, merge: 0.16, least: 0.45 });
      }
    } finally {
      await b.close();
      server.close();
    }
  })().then(() => process.exit(0), (e) => {
    console.log(e.message);
    process.exit(1);
  });
};
