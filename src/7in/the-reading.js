// The chapters to read: what the figures mean, where they come from, what they foretell. The texts are text/*.md
const path = require('path');
const article = require('../article.js');
const pictures = require('./pictures.js');
const { dial } = require('./instruments.js');

const read = (file) => article(path.join(__dirname, 'text', `${file}.md`), { pictures, dial: (which, k) => dial(which, k, 34) });
// six: the first sheet has a window's six instruments, each with its words
function chapter(name, file, six) {
  const text = read(file);
  return { name, sheets: six ? [text.dials(six), text.flow] : [text.flow] };
}

module.exports = {
  planes: chapter('ABOUT PLANES', 'planes', 'The six instruments of a plane, PAGE 2 on RADAR'),
  ships: chapter('ABOUT SHIPS', 'ships', 'The six instruments of a ship, PAGE 2 on SHIPS'),
  weather: chapter('ABOUT THE WEATHER', 'weather', 'The weather station, PAGE 2 on WEATHER'),
  sky: chapter('ABOUT THE SKY', 'sky', 'The observatory, PAGE 2 on SKY'),
  wifi: chapter('ABOUT WIFI', 'wifi', 'The six instruments of WIFI SCAN, PAGE 2'),
  servers: chapter('HOW IT ALL GETS HERE', 'servers'),
  units: chapter('KNOTS, FEET, MILLIMETRES', 'units'),
  words: chapter('WORDS', 'words'),
  dashboard: chapter('ABOUT THE DASHBOARD', 'dashboard'),
};
