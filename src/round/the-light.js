// The rim of the glass: what it says, and what may light it
const { figure, list, names, cards, title } = require('../sheet.js');
const { SAYS, tableOf } = require('../cyd/the-light.js');
const screen = require('./screen.js');

// the same as the CYD's lamp, but never shorter than 0.4 s: a glass is slower to see than a spark of light
const LEAST = 0.4;
const slow = SAYS.map(([what, colour, on, of, says]) => {
  const lit = Math.max(on, LEAST);
  return [what, colour, lit, on === of ? lit : Math.max(of, lit + LEAST), says];
});

const K = 0.36;
// the band of five points at the edge of the glass
const band = `<path class="solid" fill-rule="evenodd" d="M120 0a120 120 0 1 0 0.01 0ZM120 5a115 115 0 1 0 0.01 0Z"/>`;
const rim = figure([-3, -3, 243, 243], K, screen('radar', 1 / K) + band);

module.exports = {
  name: 'THE RIM LIGHTS UP',
  large: true,
  sheets: [
    `<div class="beside"><div class="says">${title('What it says. Black is lit: six seconds of each')}${tableOf(slow)}</div><div>${title('Where: a band round the edge of the glass')}${rim}</div></div>`
    + cards([
      names('NO LAMP, SO THE GLASS', [['', 'Other boards have a small coloured light. The round ones have none, so the edge of their glass lights up in the same colours: on RADAR, MAP and WEATHER. On the desk the ring round the owl does it. SKY stays dark.']]),
      names('WHICH OF THEM', [['', 'The gear, DATA: a row for each, ON or OFF. SOS, WEATHER and the three of the planes you wait for are on in a new radar, ANY NEAR and NO DATA are off.']]),
      names('ON SCREEN', [['OFF', 'and the rim never lights, whatever happens.']]),
      names('HOW NEAR', [['', 'For ANY NEAR: 1, 2, 5 or 10 kilometres, or miles. Beside an airport it would never go out.']]),
      names('HOW LONG', [['TOUCH', 'till you touch the glass, a minute at most.'], ['10 S', 'ten seconds.'], ['WHILE', 'as long as it lasts.'], ['', 'A touch puts it out in any case.']]),
      names('TWO AT ONCE', [['', 'The one higher up in the figure wins.']]),
      names('THE PLANES YOU WAIT FOR', [['', 'They are typed on the site: the panel DATA, the line WATCH. When one comes, the radar picks it by itself.']]),
      names('IT IS NOT AN ALARM', [['', 'All of it comes from public data. Nothing here is made to wake you when it matters.']]),
    ], 10.2),
  ],
  more: `.says { width: 158mm; } .light { width: 100%; border-collapse: collapse; margin-top: 2.6mm; font-size: 10pt; } .light td:first-child { white-space: nowrap; } .light td { border-bottom: 0.1mm solid #000; padding: 2.6mm 2mm 2.6mm 0; vertical-align: middle; } .light .fig { margin: 0; }
`,
};
