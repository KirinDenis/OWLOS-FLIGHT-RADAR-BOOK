// The two books of the e-paper, each in the order it is read
const cover = require('./the-cover.js');
const windows = require('./the-windows.js');
const steps = require('./the-steps.js');
const read = require('./the-reading.js');
const panels = require('./panels.js');
const clicks = require('./the-clicks.js');

// a book of parts: [what a part is called, its chapters]. The first page tells them all
const book = (key, file, name, text, parts) => ({
  key,
  file,
  title: `OWLOS Flight Radar, ${name}`,
  board: 'E-PAPER 4.2\u2033',
  chapters: [cover('OWLOS Flight Radar', text, key === 'radar' ? 'board' : 'dashboard', parts.map(([part, chapters]) => [part, chapters.map((c) => c.name)])), ...parts.flatMap(([, chapters]) => chapters)],
});

module.exports = [
  book('radar', 'OWLOS-FLIGHT-RADAR-PAPER', 'the e-paper', 'The radar on paper: the Elecrow CrowPanel with a 4.2\u2033 e-paper, three keys and no light. What is on its sheet, how to use it, and what all the figures mean. No need to know anything about planes, ships, stars or radio before.', [
    ['FIRST OF ALL', [require('./the-board.js'), require('./the-start.js'), require('./the-keys.js'), require('./the-desk.js')]],
    ['THE WINDOWS, AND WHAT THEY TELL', [windows.radar, read.planes, windows.map, windows.ships, read.ships, windows.weather, read.weather, windows.sky, read.sky, windows.scan, read.wifi]],
    ['FOR ALL OF THEM', [require('./the-settings.js'), read.units, read.servers]],
    ['WHEN YOU NEED IT', [steps.how, steps.wrong, read.words]],
  ]),
  book('dashboard', 'OWLOS-FLIGHT-RADAR-PAPER-DASHBOARD', 'the dashboard of the e-paper', 'The dashboard of the radar on paper on the site fly.owlos.sk: every knob, lamp and dial, the printer and the three keys, and what each of them does to the sheet on your table.', [
    ['FIRST OF ALL', [require('./the-three.js'), ...require('./the-dashboard.js')]],
    ['THE PLATES', panels],
    ['WHAT IS BEHIND IT', [read.dashboard]],
    ['WHEN YOU NEED IT', clicks],
  ]),
];
