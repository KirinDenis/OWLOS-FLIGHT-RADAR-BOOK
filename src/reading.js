// A chapter to read that a board takes from the 7" book (7in/text): its own section first (text/ in its folder), sections left out,
// and what is said there of keys and pages it does not have said its own way
const fs = require('fs');
const path = require('path');
const article = require('./article.js');
const pictures = require('./7in/pictures.js');

const drawn = { ...pictures, month: () => pictures.month('FIRST QTR'), dome: () => pictures.dome('a minus before the figure') };

// folder: the board's. HERE: for each text { without: sections left out, says: [what stands there, what it is here] }, or a list of
// such, one after another: another board's and what is different here.
// fails when a sentence is no longer there: the books are to be changed together
module.exports = (folder, HERE) => (name, file) => {
  const own = path.join(folder, 'text', `${file}.md`);
  const told = (text) => {
    let t = text.slice(text.search(/^(?!@)(## |\*\*)/m));   // without the six instruments
    for (const { without, says } of [HERE[file]].flat()) {
      for (const head of without) {
        const from = t.indexOf(`## ${head}\n`);
        if (from < 0) {
          throw new Error(`${file}: no section ${head}`);
        }
        const to = t.indexOf('\n## ', from + 1);
        t = t.slice(0, from) + (to < 0 ? '' : t.slice(to + 1));
      }
      for (const [was, is] of says) {
        const next = t.replace(was, () => is);
        if (next === t) {
          throw new Error(`${file}: not in the text: ${was}`);
        }
        t = next;
      }
    }
    return (fs.existsSync(own) ? `${fs.readFileSync(own, 'utf8').trim()}\n\n` : '') + t;
  };
  return { name, sheets: [article(path.join(__dirname, '7in/text', `${file}.md`), { pictures: drawn, told }).flow] };
};
