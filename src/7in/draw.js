// The 7" dashboard's plates and its single controls as line drawings, into pics/. node src/7in/draw.js [name ...]: all of them, or only
// those: says, near-knob, bay-sky
const fs = require('fs');
const path = require('path');
const site = require('../site.js');
const browser = require('../browser.js');
const NEAR = require('./near.js');

const PICS = path.join(__dirname, 'pics');
const PORT = Number(process.env.PORT ?? 8871);         // another one for each run beside another
const only = process.argv.slice(2);
const wanted = (name) => !only.length || only.includes(name);

// plates of the panel, and the panels under it, each with what its dials say: in the page b is its controls by their names
const PLATES = { says: 'says', hands: 'hands', pick: 'pick' };
const BAYS = {
  radar: '', map: '', ships: '', scan: '', desk: '', desk3d: '', units: '',
  meteo: 'b.t_dial.read({ v: 13, second: 8 }); b.baro.read({ v: 1021, bug: 1005 }); b.rose.show({ from: 300, speed: 14, gusts: false }); b.humid.read({ v: 70 }); b.rain_tube.show({ v: 0.25 }); b.aqi.show({ v: 0.32 }); b.uv.show({ v: 0.2 }); b.gamma_now.show({ v: 0.24 });',
  sky: 'b.sun.read({ v: 13 }); b.clouds.show({ v: 0.45 }); ["07:44", "15:43", "23:08", "10:51"].forEach((s, i) => b.rises.rows[i](s));',
  screen: 'b.turns.put(1); b.turns.putInner(3); b.stay_wx.show({ text: "1 MIN" }); b.stay_win.show({ text: "5 MIN" });',
  alarm: 'b.watched.show({ list: [["OWL77H", "IN RANGE"], ["OWL412", "FLYING"], ["OW-HVY", "LOOKING"]] });',
  data: 'b.answer.show({ v: 0.12, second: 0.31 }); ["0482", "0031", "0012"].forEach((s, i) => b.traffic.rows[i](s)); b.ask0.show({ v: 1 });',
  board: 'b.memory.show({ v: 0.6 }); b.psram.show({ v: 0.31 }); b.fps.read({ v: 24 }); ["WAVE7", "0.19", "00312"].forEach((s, i) => b.hours.rows[i](s)); b.utc.show(Date.UTC(2026, 0, 1, 10, 9, 35));',
  flight: 'C.fly({ gs: 430, track: 48, alt: 23550, vs: 1500, turn: 0.35, ias: 276, ground: false });',
  ship: 'C.sail({ x: 3.1, y: 5.2, sog: 11.4, head: 62, course: 78, draught: 7.8, length: 182, beam: 28, nav: 0 });',
};
(async () => {
  fs.mkdirSync(PICS, { recursive: true });
  const server = await site(PORT);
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
    await b.open(`http://127.0.0.1:${PORT}/book.html?allow=4`);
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
    const pens = { fine: 0.2, bold: 0.45, merge: 0.22 };
    for (const [name, plate] of Object.entries(PLATES).filter(([n]) => wanted(n))) {
      await take(name, plate, 16, pens);
    }
    // the same with heavier pens: they stand small on a sheet
    for (const plate of ['says', 'hands', 'pick', 'bays.radar'].filter((n) => wanted(`small-${n.replace('bays.', '')}`))) {
      await take(`small-${plate.replace('bays.', '')}`, plate, 16, { fine: 0.28, bold: 0.6, pen: 1.1, merge: 0.45 });
    }
    await b.run('C.needles = () => {};');               // from here on they say what is said here
    for (const [name, values] of Object.entries(BAYS).filter(([n]) => wanted(`bay-${n}`))) {
      await b.run(`C.open('${name}'); await new Promise((r) => setTimeout(r, 700)); const b = C.bays['${name}'].by; ${values} await new Promise((r) => setTimeout(r, 1800));`);
      await take(`bay-${name}`, `bays.${name}`, 16, pens);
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
