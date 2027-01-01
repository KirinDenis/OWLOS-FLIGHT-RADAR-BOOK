// The banner of the README: node src/banner.js. The four kinds of boards, all in one scale, before the drawings of their books
const fs = require('fs');
const path = require('path');
const browser = require('./browser.js');
const drawing = require('./drawing.js');
const { STYLE } = require('./sheet.js');
const seven = require('./7in/board.js');
const { radar } = require('./7in/glass.js');
const cyd = require('./cyd/board.js');
const { desk28 } = require('./cyd/glass.js');
const round = require('./round/board.js');
const disc = require('./round/screen.js');
const paper = require('./paper/board.js');
const leaf = require('./paper/screen.js');

const [W, H] = [320, 135];                             // millimetres of the sheet
const PEN = 1.25;                                      // it is looked at small: the pens a little thicker than in the books
const ROOT = path.join(__dirname, '..');

// a drawing put down: x, y of its corner, k: millimetres of the sheet to one of its own
const put = (x, y, k, inside) => `<g transform="translate(${x} ${y}) scale(${k})" style="--mm: ${(PEN / k).toFixed(4)}px">${inside}</g>`;

const K = 0.66;                                        // the boards in front, one scale for all of them, on one line
const FOOT = 125;
const C = cyd.BOARDS[28];
const SKY = { x: 112, y: -27, k: 0.2 };
const back = [
  put(203, -38, 0.8, seven.back()),
  put(SKY.x, SKY.y, SKY.k, `<clipPath id="sky"><circle cx="246" cy="240" r="221"/></clipPath><g clip-path="url(#sky)"><rect class="paper" width="492" height="480"/>${drawing(path.join(__dirname, '7in'), 'pics/sky.svg', 0, 0, 492, 480)}</g><circle class="edge" cx="246" cy="240" r="221"/>`),
  // of the plate only what stands clear over the boards
  '<clipPath id="plate"><path d="M0 60H184V67H112V96.6H37.4V110H0Z"/></clipPath><g clip-path="url(#plate)">' + put(-7.5, 61, 0.46, '<rect class="paper" x="0" y="0" width="461" height="109"/>' + drawing(path.join(__dirname, '7in'), 'pics/bay-meteo.svg', -1, -1, 463, 111)) + '</g>',
];
const front = [
  put(184, FOOT - 110.76 * K, K, seven.front(radar(800 / 154.88 / K * PEN))),
  put(108, FOOT - paper.H * K, K, paper.front(leaf('weather', 400 / paper.P.w / K * PEN), 400 / paper.P.w / K * PEN)),
  put(44, FOOT - C.h * K, K, cyd.front(C, desk28(960 / C.front.picture[2] / K * PEN), [960, 720])),
  put(24, FOOT - 21.05 * K, K, round.BOARDS.elecrow.front(disc('radar', 240 / 32.4 / K * PEN))),
];

// what each of them is, under it
const names = [[24, 'Round, 1.28"'], [44 + C.w * K / 2, 'CYD, 2.8" 3.2" 3.5"'], [108 + paper.W * K / 2, 'E-paper, 4.2"'], [184 + 192.96 * K / 2, 'Waveshare, 7"']]
  .map(([x, text]) => `<text class="name" x="${x}" y="131.2" text-anchor="middle">${text}</text>`);

const page = `<!doctype html><meta charset="utf-8"><style>${STYLE}
body { width: ${W}mm; height: ${H}mm; overflow: hidden; }
.fig { overflow: hidden; }
.fig .title { fill: #000; stroke: none; font: 700 15px Arial, Helvetica, sans-serif; letter-spacing: -0.02em; }
.fig .name { fill: #000; stroke: none; font: 700 4.1px Arial, Helvetica, sans-serif; }
.fig .under { fill: #000; stroke: none; font: 5.4px Arial, Helvetica, sans-serif; }
</style><svg class="fig" viewBox="0 0 ${W} ${H}" style="--mm: ${PEN}px; width: ${W}mm; height: ${H}mm">
${back.join('')}
<text class="title" x="10" y="24">OWLOS</text><text class="title" x="10" y="39">Flight Radar</text>
<text class="under" x="10.500" y="50">The manual, in drawings</text>
${front.join('')}${names.join('')}</svg>`;

(async () => {
  const html = path.join(__dirname, '.banner.html');
  fs.writeFileSync(html, page);
  const b = await browser(9480 + (process.pid % 500) * 10);
  try {
    const mm = 96 / 25.4;
    await b.size(Math.ceil(W * mm), Math.ceil(H * mm), 2);
    await b.open(`file:///${html.replaceAll('\\', '/')}`);
    await b.wait(600);
    await b.run('await document.fonts.ready;');
    const r = await b.send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: W * mm, height: H * mm, scale: 1 } });
    fs.writeFileSync(process.argv[2] ?? path.join(ROOT, 'banner.png'), Buffer.from(r.data, 'base64'));
  } finally {
    await b.close();
    fs.rmSync(html);
  }
})().then(() => process.exit(0), (e) => {
  console.log(e.message);
  process.exit(1);
});
