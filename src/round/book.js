// The two books of the three round boards, each in the order it is read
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
  board: 'ROUND 1.28\u2033',
  chapters: [cover('OWLOS Flight Radar', text, key === 'radar' ? 'boards' : 'dashboard', parts.map(([part, chapters]) => [part, chapters.map((c) => c.name)])), ...parts.flatMap(([, chapters]) => chapters)],
});

module.exports = [
  book('radar', 'OWLOS-FLIGHT-RADAR-ROUND', 'the round boards', 'The radar on the three round boards of 1.28\u2033: which one you have, what is on its glass, how to use it, and what all the figures mean. No need to know anything about planes, stars or radio before.', [
    ['FIRST OF ALL', [require('./the-board.js'), require('./the-start.js'), require('./the-touch.js'), require('./the-desk.js')]],
    ['THE WINDOWS, AND WHAT THEY TELL', [windows.radar, read.planes, windows.map, windows.weather, read.weather, windows.sky, read.sky]],
    ['FOR ALL OF THEM', [require('./the-settings.js'), require('./the-light.js'), read.units, read.servers]],
    ['WHEN YOU NEED IT', [steps.how, steps.wrong, read.words]],
  ]),
  book('dashboard', 'OWLOS-FLIGHT-RADAR-ROUND-DASHBOARD', 'the dashboard of the round boards', 'The dashboard of the three round boards of 1.28\u2033 on the site fly.owlos.sk: every knob, lamp and dial, and what each of them does to the radar on your table.', [
    ['FIRST OF ALL', [require('./the-three.js'), ...require('./the-dashboard.js')]],
    ['THE PLATES', panels],
    ['WHAT IS BEHIND IT', [read.dashboard]],
    ['WHEN YOU NEED IT', clicks],
  ]),
];
