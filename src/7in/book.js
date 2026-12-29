// The two books of the 7" Waveshare, each in the order it is read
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
  board: '7\u2033 WAVESHARE',
  chapters: [cover('OWLOS Flight Radar', text, key === 'radar' ? 'board' : 'dashboard', parts.map(([part, chapters]) => [part, chapters.map((c) => c.name)])), ...parts.flatMap(([, chapters]) => chapters)],
});

module.exports = [
  book('radar', 'OWLOS-FLIGHT-RADAR-7IN', 'the 7\u2033 Waveshare', 'The radar on the 7\u2033 Waveshare board: what is on its screen, how to use it, and what all the figures mean. No need to know anything about planes, ships, stars or radio before.', [
    ['FIRST OF ALL', [require('./the-board.js'), require('./the-start.js'), require('./the-desk.js')]],
    ['THE WINDOWS, AND WHAT THEY TELL', [windows.window, read.planes, windows.ships, read.ships, windows.weather, read.weather, windows.sky, read.sky, windows.scan, read.wifi]],
    ['FOR ALL OF THEM', [require('./the-settings.js'), read.units, read.servers]],
    ['WHEN YOU NEED IT', [steps.how, steps.wrong, read.words]],
  ]),
  book('dashboard', 'OWLOS-FLIGHT-RADAR-7IN-DASHBOARD', 'the dashboard of the 7\u2033 Waveshare', 'The dashboard of the 7\u2033 Waveshare board on the site fly.owlos.sk: every knob, lamp and dial, and what each of them does to the radar on your table.', [
    ['FIRST OF ALL', [require('./the-three.js'), require('./the-dashboard.js')]],
    ['THE PLATES', panels.map((c, i) => (i ? c : { ...c, more: '.three { display: flex; justify-content: space-between; } .three .fig { margin: 0; }' }))],
    ['WHAT IS BEHIND IT', [read.dashboard]],
    ['WHEN YOU NEED IT', clicks],
  ]),
];
