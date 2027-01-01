// The books of one board as PDFs: node src/make.js 7in [radar]
// A PDF goes to 7in/ with the drawing of its first page beside it as a picture; the pictures of all the pages, to look at, to src/out/
const fs = require('fs');
const path = require('path');
const browser = require('./browser.js');
const { book, PAGES } = require('./sheet.js');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(__dirname, 'out');
const A4 = [1122.52, 793.7];                           // the page's pixels to a sheet

async function make(name, what, port) {
  const html = path.join(__dirname, name, `.${what.key}.html`);   // beside its drawings
  fs.writeFileSync(html, book(what));
  fs.mkdirSync(OUT, { recursive: true });
  const b = await browser(port);
  try {
    await b.size(1123, 800, 2);
    await b.open(`file:///${html.replaceAll('\\', '/')}`);
    await b.wait(700);
    const n = await b.run(`await document.fonts.ready; ${PAGES}`);
    await b.size(1123, Math.ceil(A4[1] * n), 2);
    await b.wait(200);
    // is there room at the foot of each sheet, and does nothing stand over its edge
    console.log(what.key, await b.run(`await Promise.all([...document.images].map((i) => i.decode())); await document.fonts.ready;
      return [...document.querySelectorAll('section')].map((s, i) => { const foot = s.querySelector('footer').getBoundingClientRect().top; const low = Math.max(...[...s.children].filter((e) => e.tagName !== 'FOOTER').map((e) => e.getBoundingClientRect().bottom)); return 'sheet ' + (i + 1) + ': ' + ((foot - low) / 3.7795).toFixed(1) + ' mm left' + (s.scrollWidth > s.clientWidth ? ', TOO WIDE' : ''); }).join('; ');`));
    const pdf = await b.send('Page.printToPDF', { printBackground: true, preferCSSPageSize: true, generateTaggedPDF: true, generateDocumentOutline: true });
    fs.mkdirSync(path.join(ROOT, name), { recursive: true });
    fs.writeFileSync(path.join(ROOT, name, `${what.file}.pdf`), Buffer.from(pdf.data, 'base64'));
    const shot = async (file, clip) => {
      const r = await b.send('Page.captureScreenshot', { format: 'png', clip: { scale: 1, ...clip } });
      fs.writeFileSync(file, Buffer.from(r.data, 'base64'));
    };
    const drawn = await b.run("const r = document.querySelector('section .fig').getBoundingClientRect(); return { x: r.x - 6, y: r.y - 6, width: r.width + 12, height: r.height + 12 };");
    await shot(path.join(ROOT, name, `${what.file}.png`), drawn);
    for (let i = 0; i < n; i++) {
      await shot(path.join(OUT, `${name}-${what.key}-${i + 1}.png`), { x: 0, y: A4[1] * i, width: A4[0], height: A4[1] });
    }
  } finally {
    await b.close();
    fs.rmSync(html);
  }
}

const [name, ...only] = process.argv.slice(2);
const books = require(path.join(__dirname, name, 'book.js'))
  .map((what, i) => ({ what, port: 9480 + (process.pid % 500) * 10 + i }))   // a port of its own to each, also beside another board's
  .filter(({ what }) => !only.length || only.includes(what.key));
Promise.all(books.map(({ what, port }) => make(name, what, port))).then(() => process.exit(0), (e) => {
  console.log(e.message);
  process.exit(1);
});
