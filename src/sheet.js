// What all the sheets have alike: A4 on its side, black lines on white, a figure with numbers on thin leaders, a list of
// what each number is. The pens are in millimetres of the paper, whatever scale a figure is drawn at.
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/'/g, '\u2019');

// a text with keys in it: [SET] is a key of the screen, with a box round it
const words = (s) => esc(s).replace(/\[([^\]]+)\]/g, '<kbd>$1</kbd>');

// a figure: what is in it is drawn in millimetres of the thing itself; scale: mm of the paper to one of them
const figure = ([x0, y0, x1, y1], scale, inside) => `<svg class="fig" viewBox="${x0} ${y0} ${x1 - x0} ${y1 - y0}" style="--mm: ${(1 / scale).toFixed(4)}px; width: ${((x1 - x0) * scale).toFixed(2)}mm; height: ${((y1 - y0) * scale).toFixed(2)}mm">${inside}</svg>`;

const line = (...p) => `<polyline class="lead" points="${p.join(' ')}"/>`;
// a number and its leader: where the number stands, then the leader's points. side: start, middle, end
const mark = (n, x, y, side, ...p) => `<text class="num" x="${x}" y="${y}" text-anchor="${side}">${n}</text>${line(...p)}`;

// a size: a thin line between two arrows, the figure over it. along: 'x' or 'y'
function size(along, from, to, at, text, scale, out = []) {
  const a = 1.6 / scale;
  const w = 0.45 / scale;
  const tip = (p, d) => (along === 'x' ? `M${p} ${at}l${d * a} ${-w}v${2 * w}Z` : `M${at} ${p}l${-w} ${d * a}h${2 * w}Z`);
  const mid = (from + to) / 2;
  const half = (text.length * 1.75 / 2 + 1) / scale;
  const legs = out.map((v) => (along === 'x' ? `M${v[0]} ${v[1]}V${v[2]}` : `M${v[1]} ${v[0]}H${v[2]}`)).join('');
  const body = along === 'x' ? `M${from} ${at}H${mid - half}M${mid + half} ${at}H${to}` : `M${at} ${from}V${mid - half}M${at} ${mid + half}V${to}`;
  const words = along === 'x' ? `x="${mid}" y="${at + 1 / scale}"` : `transform="translate(${at + 1 / scale} ${mid}) rotate(-90)"`;
  return `<path class="lead" d="${body}${legs}"/><path class="solid" d="${tip(from, 1)}${tip(to, -1)}"/><text class="size" ${words} text-anchor="middle">${text}</text>`;
}

const list = (items, cols, first = 1, size = 0) => `<ol style="columns: ${cols}${size ? `; font-size: ${size}pt` : ''}">${items.map(([name, text], i) => `<li><i>${i + first}</i><div><b>${esc(name)}</b> ${words(text)}</div></li>`).join('')}</ol>`;
// sides or little pictures in a row, each with its words under it: [figure, name, text]; w: the width of one, mm; size: of
// the words, pt
const row = (all, w, size = 9) => `<div class="sides" style="font-size: ${size}pt">${all.map(([fig, name, text]) => `<div style="width: ${w}mm">${fig}<b>${esc(name)}</b> ${words(text)}</div>`).join('')}</div>`;
// a thing to do, step by step; and names with what they are
const steps = (name, all) => `<div class="card"><h3>${esc(name)}</h3><ol>${all.map((s, i) => `<li><i>${i + 1}</i><div>${words(s)}</div></li>`).join('')}</ol></div>`;
const names = (name, all) => `<div class="card"><h3>${esc(name)}</h3>${all.map(([n, t]) => `<p><b>${esc(n)}</b> ${words(t)}</p>`).join('')}</div>`;
const cards = (all, size = 9) => `<div class="cards" style="font-size: ${size}pt">${all.join('')}</div>`;
const title = (text) => `<h2>${esc(text)}</h2>`;
const next = (text) => `<h2 class="next">${esc(text)}</h2>`;

const STYLE = `
@page { size: 297mm 210mm; margin: 0; }
* { box-sizing: border-box; margin: 0; }
body { background: #fff; color: #000; font: 8.2pt/1.32 Arial, Helvetica, sans-serif; }
section { position: relative; width: 297mm; height: 210mm; padding: 10mm 16mm 0; overflow: hidden; break-after: page; }
section:last-child { break-after: auto; }
header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 0.7mm solid #000; padding-bottom: 1.4mm; }
h1, .name { font: 700 15pt/1 Arial, Helvetica, sans-serif; letter-spacing: -0.01em; }
header p { font: 700 10pt/1 Arial, Helvetica, sans-serif; }
h2 { font: 400 8.6pt/1 Arial, Helvetica, sans-serif; margin: 2.4mm 0 0; }
h2.next { border-top: 0.2mm solid #000; padding-top: 2.4mm; margin-top: 2.6mm; }
.fig { display: block; margin: 0 auto; overflow: visible; }
.fig * { fill: none; stroke: #000; stroke-linejoin: round; stroke-linecap: round; }
.fig image { stroke: none; }
.fig .edge { stroke-width: calc(var(--mm) * 0.34); }
.fig .line { stroke-width: calc(var(--mm) * 0.2); }
.fig .thin { stroke-width: calc(var(--mm) * 0.1); }
.fig .lead { stroke-width: calc(var(--mm) * 0.17); }
.fig .white { fill: #fff; }
.fig .solid { fill: #000; stroke: none; }
.fig .paper { fill: #fff; stroke: none; }
.fig .num { fill: #000; stroke: none; font: calc(var(--mm) * 3.8) Arial, Helvetica, sans-serif; }
.fig .size { fill: #000; stroke: none; font: calc(var(--mm) * 2.9) Arial, Helvetica, sans-serif; }
.fig .silk { fill: #000; stroke: none; font-family: Arial, Helvetica, sans-serif; font-weight: 700; }
.fig .glass { fill: #000; stroke: none; font-family: "Cascadia Mono", Consolas, monospace; white-space: pre; }
.fig .bold { fill: #000; stroke: none; font-family: "DejaVu Sans", Verdana, sans-serif; font-weight: 700; white-space: pre; }
.fig .bold.paper, .fig .glass.paper, .fig .silk.paper { fill: #fff; }
.fig .fine { stroke-width: calc(var(--mm) * 0.14); }
kbd { font: 700 0.86em/1 Arial, Helvetica, sans-serif; border: 0.2mm solid #000; border-radius: 0.8mm; padding: 0.1mm 0.9mm; white-space: nowrap; }
ol { list-style: none; padding: 0; column-gap: 7mm; margin-top: 4mm; }
li { display: flex; break-inside: avoid; margin-bottom: 1.1mm; }
li i { font-style: normal; flex: 0 0 6mm; }
.two { display: flex; justify-content: space-between; align-items: flex-start; }
.near { display: flex; justify-content: space-between; align-items: flex-end; }
.near .hold { display: flex; align-items: center; justify-content: center; }
section.large { font-size: 9pt; }
section.large h2 { font-size: 9.4pt; margin-bottom: 1.6mm; }
.beside { display: flex; justify-content: space-between; align-items: flex-start; gap: 6mm; }
.beside .fig { margin: 0; flex: none; }
.beside ol { flex: 1; }
.sides { display: flex; justify-content: space-between; align-items: flex-start; }
.sides .fig { margin: 0 0 2.4mm; }
.cards { columns: 3; column-gap: 8mm; margin-top: 4mm; }
.card { break-inside: avoid; margin-bottom: 4.6mm; }
.card h3 { font: 700 1.04em/1.2 Arial, Helvetica, sans-serif; border-bottom: 0.2mm solid #000; padding-bottom: 0.8mm; margin-bottom: 1.3mm; }
.card ol { margin: 0; }
.card li { margin-bottom: 0.7mm; }
.card li i { flex-basis: 5mm; }
.card p { margin-bottom: 0.9mm; }
section.read { font-size: 10pt; line-height: 1.42; }
.flow { columns: 3; column-gap: 9mm; column-fill: auto; height: 171mm; margin-top: 4.4mm; }
.flow h3, .dials h3 { font: 700 10.4pt/1.2 Arial, Helvetica, sans-serif; break-after: avoid; }
.flow h3 { margin: 4.2mm 0 1.5mm; }
.flow h3:first-child { margin-top: 0; }
.flow p { margin-bottom: 2.1mm; orphans: 3; widows: 3; }
.flow table { width: 100%; border-collapse: collapse; break-inside: avoid; font-size: 0.93em; line-height: 1.25; margin: 0.6mm 0 3.2mm; }
.flow th { text-align: left; vertical-align: bottom; border-bottom: 0.3mm solid #000; padding: 0 1.6mm 0.7mm 0; }
.flow td { vertical-align: top; border-bottom: 0.1mm solid #000; padding: 0.75mm 1.6mm 0.75mm 0; }
.pic { break-inside: avoid; margin: 1.4mm 0 3.6mm; }
.pic h2 { margin: 0 0 1.8mm; font-size: 9.4pt; line-height: 1.2; }
.dials { display: grid; grid-template-columns: 1fr 1fr; column-gap: 9mm; row-gap: 3.4mm; margin-top: 3mm; }
.dials > div { display: flex; gap: 4.5mm; align-items: flex-start; }
.dials .fig { margin: 0; flex: none; overflow: hidden; }
.dials h3 { margin: 0.6mm 0 1.1mm; }
.dials p { margin-bottom: 1.2mm; }
.contents { list-style: none; margin: 0; columns: 1; }
.contents li { justify-content: space-between; align-items: baseline; border-bottom: 0.1mm solid #000; padding: 0.75mm 0 0.6mm; margin: 0; }
footer { position: absolute; left: 16mm; right: 16mm; bottom: 7mm; display: flex; justify-content: space-between; font-size: 7.4pt; }
`;

// all of one board: its chapters one after another. Figures and pages are counted through; a chapter's name is a heading once,
// for the reader's list of contents. more: styles of a chapter's own
// read: its text runs on in columns, and what does not fit goes to a sheet more (PAGES, in the page itself)
function book({ title, board, chapters }) {
  let page = 0;
  let count = 0;
  const sheets = chapters.map(({ name, large, bare, sheets: own }) => own.map((inside, i) => {
    const head = i ? `<div class="name">${esc(name)}</div>` : `<h1>${esc(name)}</h1>`;
    const body = inside.replace(/<h2([^>]*)>/g, (_, a) => `<h2${a}>Figure ${++count}. `);
    const kind = inside.includes('class="flow"') || inside.includes('class="dials"') ? 'read' : large ? 'large' : '';
    return `<section${kind ? ` class="${kind}"` : ''}>${bare ? '' : `<header>${head}<p>${esc(board)}</p></header>`}${body}<footer><span>OWLOS FLIGHT RADAR</span><span>${++page}</span></footer></section>`;
  }).join('')).join('');
  return `<!doctype html><html lang="en"><meta charset="utf-8"><title>${esc(title)}</title><style>${STYLE}${chapters.map(({ more = '' }) => more).join('')}</style><body>${sheets}</body></html>`;
}

// run in the page: a text that is longer than its sheet goes on, on one more; then the pages are counted, and the contents told
const PAGES = `
  for (let s of [...document.querySelectorAll('section.read')].filter((q) => q.querySelector('.flow'))) {
    for (;;) {
      const flow = s.querySelector('.flow'), right = flow.getBoundingClientRect().right + 1, all = [...flow.children];
      let cut = all.findIndex((e) => [...e.getClientRects()].some((r) => r.right > right));
      if (cut < 0) { flow.style.columnFill = 'balance'; break; }
      while (cut > 1 && all[cut - 1].matches('h3')) cut--;
      if (cut < 1) throw new Error('a block longer than a sheet: ' + all[0].textContent.slice(0, 60));
      const more = s.cloneNode(false), head = s.querySelector('header')?.cloneNode(true), rest = flow.cloneNode(false);
      if (head) { const h = head.querySelector('h1'); if (h) { const d = document.createElement('div'); d.className = 'name'; d.textContent = h.textContent; h.replaceWith(d); } more.append(head); }
      rest.append(...all.slice(cut));
      more.append(rest, s.querySelector('footer').cloneNode(true));
      s.after(more);
      s = more;
    }
  }
  const sheets = [...document.querySelectorAll('section')];
  sheets.forEach((s, i) => { s.querySelector('footer').lastElementChild.textContent = i + 1; });
  const at = new Map(sheets.map((s, i) => [s.querySelector('h1')?.textContent, i + 1]));
  document.querySelectorAll('[data-page]').forEach((e) => { const n = at.get(e.dataset.page); if (!n) throw new Error('not in the book: ' + e.dataset.page); e.textContent = n; });
  let n = 0;
  document.querySelectorAll('h2').forEach((h) => { h.innerHTML = h.innerHTML.replace(/^Figure \\d+/, () => 'Figure ' + ++n); });
  return sheets.length;
`;

module.exports = { PAGES, STYLE, esc, words, figure, line, mark, size, list, row, steps, names, cards, title, next, book };
