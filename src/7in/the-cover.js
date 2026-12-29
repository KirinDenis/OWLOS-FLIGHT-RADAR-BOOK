// The first page of a book: what it is about, and where everything is
const { esc, figure } = require('../sheet.js');
const { front } = require('./board.js');
const { desk } = require('./glass.js');

const S = 0.66;
const board = () => figure([-1, -1, 194, 112], S, front(desk(800 / 154.88 / S)));

// parts: [what the chapters after it have in common, [their names]]
module.exports = (name, text, parts) => ({
  name,
  bare: true,
  sheets: [`<div class="cover"><div><h1>${esc(name)}</h1><p>${esc(text)}</p>${board()}</div><div>${parts.map(([head, names]) => `<h3>${esc(head)}</h3><ol class="contents">${names.map((n) => `<li><span>${esc(n)}</span><span data-page="${esc(n)}"></span></li>`).join('')}</ol>`).join('')}</div></div>`],
  more: `.cover { display: grid; grid-template-columns: 128mm 1fr; column-gap: 16mm; padding-top: 6mm; }
.cover h1 { font-size: 27pt; line-height: 1.08; letter-spacing: -0.02em; }
.cover p { font-size: 11pt; line-height: 1.45; margin: 5mm 0 13mm; }
.cover h3 { font: 700 9.4pt/1 Arial, Helvetica, sans-serif; margin: 4.6mm 0 1mm; border-bottom: 0.3mm solid #000; padding-bottom: 1.2mm; }
.cover h3:first-child { margin-top: 0; }
.cover .contents { font-size: 9.8pt; line-height: 1.25; }
`,
});
