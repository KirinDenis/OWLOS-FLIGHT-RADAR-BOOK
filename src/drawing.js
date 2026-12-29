// A drawing kept as lines (an SVG in pics/), put into a figure: it is sharp at any size, on the screen and on paper
const fs = require('fs');
const path = require('path');

const kept = new Map();
// folder: the board's. x, y, w, h: where it stands in the figure, in the figure's own measure
module.exports = (folder, file, x, y, w, h) => {
  const name = path.join(folder, file);
  if (!kept.has(name)) {
    const [, view, inside] = fs.readFileSync(name, 'utf8').match(/viewBox="([^"]*)">([^]*)<\/svg>/);
    kept.set(name, { view, inside });
  }
  const { view, inside } = kept.get(name);
  return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${view}" preserveAspectRatio="none">${inside}</svg>`;
};
