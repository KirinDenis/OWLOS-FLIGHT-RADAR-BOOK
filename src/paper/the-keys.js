// The dial and the two keys: how a hand works them, what they do in each window, and how the paper prints
const { esc, figure, mark, title, next, names, cards } = require('../sheet.js');
const { box, path } = require('../parts.js');
const { front, W, H, P, MENU, DIAL, EXIT } = require('./board.js');
const screen = require('./screen.js');

/* --- the board and the hand's three ways with the dial --- */

const F = 0.98;
const px = 400 / P.w / F;
const tip = (x, y, deg, l = 3.6) => `<path class="solid" d="M0 0L${-l * 0.36} ${l}H${l * 0.36}Z" transform="translate(${x} ${y}) rotate(${deg})"/>`;
const X = W + 4.6;
const turn = path('edge', `M${X} ${DIAL - 4}C${X + 3.6} ${DIAL - 7} ${X + 3.6} ${DIAL - 10} ${X + 1.6} ${DIAL - 13}`) + tip(X + 0.4, DIAL - 15.2, -30) + path('edge', `M${X} ${DIAL + 4}C${X + 3.6} ${DIAL + 7} ${X + 3.6} ${DIAL + 10} ${X + 1.6} ${DIAL + 13}`) + tip(X + 0.4, DIAL + 15.2, 210);
const push = path('edge', `M${X + 12} ${DIAL}H${X + 3}`) + tip(X - 0.4, DIAL, -90);
const flat = (y) => path('edge', `M${X + 10} ${y}H${X + 1}`) + tip(X - 2.4, y, -90);
const n = (k, y, x) => mark(k, W + 21.4, y + 1.3, 'start', W + 20.8, y, x, y);
const whole = figure([-1, -1, W + 25, H + 1], F, front(screen('radar', px), px) + turn + push + flat(MENU) + flat(EXIT)
  + n('A', MENU, X + 11) + n('B', DIAL - 9, X + 4) + n('C', DIAL, X + 13) + n('B', DIAL + 9, X + 4) + n('D', EXIT, X + 11));

/* --- the strip in the windows: the right edge of the sheet, cut out --- */

const S = 0.25;
const FROM = 366;
let cuts = 0;
const strip = (name) => { const id = `cut${++cuts}`; return figure([FROM - 1, -1, 401, 301], S, `<clipPath id="${id}"><rect x="${FROM}" y="0" width="34" height="300"/></clipPath><g clip-path="url(#${id})">${screen(name, 1 / S)}</g>` + path('line', `M${FROM} 0H400V300H${FROM}`) + path('thin', `M${FROM} 0l1 25l-2 25l2 25l-2 25l2 25l-2 25l2 25l-2 25l2 25l-2 25l2 25l-1 25`)); };
const STRIPS = [['desk', 'THE DESK', 'The card before, the card after.'], ['radar', 'RADAR', 'Nobody is picked.'], ['radar-picked', 'RADAR', 'A plane is picked.'], ['radar-gather', 'RADAR', 'The dial was just turned.'], ['weather', 'WEATHER', 'Its pages. MAP and SHIPS are like RADAR.'], ['scan', 'WIFI SCAN', 'Its pages. SKY is like it.']];
const strips = `<div class="strips">${STRIPS.map(([name, head, text]) => `<div>${strip(name)}<b>${head}</b> ${esc(text)}</div>`).join('')}</div>`;

/* --- what does what, in a table --- */

const ROWS = [
  ['THE DESK', 'to the card before, to the next', 'opens the card', '', 'the page ABOUT', ''],
  ['RADAR, MAP', 'nearer, further', 'picks the nearest plane, then the next', 'the picked plane onto the list of those you wait for, or off it', 'the desk', 'lets the plane go. None picked: the desk'],
  ['SHIPS', 'nearer, further', 'picks the nearest ship, then the next', '', 'the desk', 'lets the ship go. None picked: the desk'],
  ['WEATHER', 'its three pages', '', '', 'the desk', 'the desk'],
  ['SKY', 'NOW, SUN, MOON. With a star picked: the one before, the next', 'picks what stands highest', '', 'the desk', 'lets it go. Nothing picked: the desk'],
  ['WIFI SCAN', 'BUSY, WAVES, LIST. With a network picked: the one before, the next', 'picks the loudest', '', 'the desk', 'lets it go. Nothing picked: the desk'],
  ['ABOUT', '', '', '', 'the desk', 'the desk'],
];
const table = `<table class="does"><tr>${['WINDOW', 'THE DIAL, TURNED', 'PRESSED', 'HELD', 'MENU', 'EXIT'].map((h) => `<th>${h}</th>`).join('')}</tr>${ROWS.map((r) => `<tr>${r.map((c, i) => `<td>${i ? esc(c) : `<b>${c}</b>`}</td>`).join('')}</tr>`).join('')}</table>`;
const card = ([name, text]) => names(name, [['', text]]);

module.exports = {
  name: 'THE KEYS',
  large: true,
  sheets: [
    title('A dial and two keys at the right edge, and beside each of them what it does just now')
    + `<div class="beside hand">${whole}<div class="right">${cards([
      names('A  MENU', [['PRESSED', 'back to the desk, from anywhere.'], ['HELD', 'for a second: the page ABOUT.']]),
      names('B  THE DIAL, TURNED', [['', 'Roll it with the thumb, up or down. It clicks. On RADAR, MAP and SHIPS that is the range, elsewhere the page or the card.']]),
      names('C  THE DIAL, PRESSED', [['', 'Push it straight in. Picks a plane, a ship, a star, or opens a card.'], ['HELD', 'with a plane picked: from now on the radar waits for it.']]),
      names('D  EXIT', [['', 'One step back. First it lets go of what is picked, then it goes to the desk.']]),
    ], 10.4)}</div></div>`
    + next('The strip at the right edge, larger. It is read from the top down, with the head bent to the right') + strips,
    title('What each of them does, window by window') + table
    + cards([
      ['A WHOLE PRINT', 'A new page is printed whole: the paper turns black and white a few times, and after about six seconds the page stands there, with its greys. It is no fault, paper of this kind is made to do that.'],
      ['PRINTED ON TOP', 'What only moves is printed over what is there, in black, without a flash, in about a second. Every five seconds the radar looks whether anything has moved. If not, it leaves the paper alone.'],
      ['EVERY TEN MINUTES', 'The page is printed whole once more. That wipes away the pale traces the planes leave behind.'],
      ['TURN AS FAR AS YOU LIKE', 'The strip shows at once where you are, 50 KM or PRESSURE. Two seconds after your last click it is printed, once for all the clicks.'],
      ['A KEY WHILE IT PRINTS', 'It is not lost. Up to eight of them wait, and all are done when the print is out. So press once and give it a moment.'],
      ['A WORD THAT IS NOT THERE', 'Does a key do nothing here? Then nothing stands beside it. NEARER is missing at the smallest range, FURTHER at the largest.'],
      ['BOOT, AT THE BACK', 'Pressed: the next plane, on WEATHER the next page. Held for a second: the next range. You will hardly need it, the dial does the same.'],
      ['FROM THE SITE', 'The same keys stand on the site beside the picture of your board. The site waits with the next one till the paper has printed.'],
      ['WITHOUT POWER', 'What was printed last stays on the paper, for weeks. Look at the clock on WEATHER or on the desk: if it is wrong, the radar is not running.'],
    ].map(card), 10.2),
  ],
  more: `.hand { gap: 7mm; } .hand .right .cards { margin-top: 0; }
.strips { display: flex; justify-content: space-between; margin-top: 1mm; font-size: 9pt; line-height: 1.25; } .strips > div { width: 39mm; display: grid; grid-template-columns: 9.6mm 1fr; column-gap: 2.4mm; align-content: start; } .strips .fig { margin: 0; grid-row: 1 / 3; } .strips b { align-self: end; }
.does { width: 100%; border-collapse: collapse; margin-top: 3mm; font-size: 10pt; line-height: 1.25; } .does th { text-align: left; border-bottom: 0.3mm solid #000; padding: 0 3mm 1mm 0; font-size: 9pt; } .does td { vertical-align: top; border-bottom: 0.1mm solid #000; padding: 1.1mm 3mm 1.1mm 0; } .does td:first-child { white-space: nowrap; }
`,
};
