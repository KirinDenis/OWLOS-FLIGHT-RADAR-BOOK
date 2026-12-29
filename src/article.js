// The reading pages: a text (text/*.md) made into the blocks of a chapter. What it may have:
//   ## A HEADING
//   a paragraph, with [KEY] for a key of the screen and **bold**
//   | a table | its first row the heads |
//   ![What it shows](name)     a drawing of pictures.js, by its name
//   @ sky 0 THE SUN'S CLOCK    one of the six instruments, large, the paragraphs after it beside it
// told: what a board of its own changes in the text before it is laid out
const fs = require('fs');
const { words, esc } = require('./sheet.js');

const line = (s) => words(s.replace(/"([^"]+)"/g, '\u201c$1\u201d')).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');

function table(rows) {
  const cells = rows.map((r) => r.replace(/^\|\s*|\s*\|$/g, '').split(/\s*\|\s*/));
  const row = (tag) => (r) => `<tr>${r.map((c) => `<${tag}>${line(c)}</${tag}>`).join('')}</tr>`;
  return `<table><thead>${row('th')(cells[0])}</thead><tbody>${cells.slice(1).map(row('td')).join('')}</tbody></table>`;
}

module.exports = function article(file, { pictures = {}, dial = null, told = (text) => text } = {}) {
  const dials = [];
  const flow = [];
  let into = flow;
  for (const part of told(fs.readFileSync(file, 'utf8').replace(/\r/g, '')).trim().split(/\n\s*\n/)) {
    const at = part.match(/^@ (\w+) (\d) (.+)$/m);
    const pic = part.match(/^!\[(.+)\]\((\w+)\)$/);
    if (at) {
      dials.push({ pic: dial(at[1], +at[2]), name: at[3], text: [] });
      into = dials[dials.length - 1].text;
    } else if (part.startsWith('## ')) {
      into = flow;
      flow.push(`<h3>${esc(part.slice(3))}</h3>`);
    } else if (pic) {
      if (!pictures[pic[2]]) {
        throw new Error(`${file}: no picture ${pic[2]}`);
      }
      flow.push(`<div class="pic"><h2>${esc(pic[1])}</h2>${pictures[pic[2]]()}</div>`);
    } else if (part.startsWith('|')) {
      into.push(table(part.split('\n')));
    } else {
      into.push(`<p>${line(part.replace(/\n/g, ' '))}</p>`);
    }
  }
  return {
    dials: (title) => `<h2>${esc(title)}</h2><div class="dials">${dials.map((d) => `<div>${d.pic}<div><h3>${esc(d.name)}</h3>${d.text.join('')}</div></div>`).join('')}</div>`,
    flow: `<div class="flow">${flow.join('')}</div>`,
  };
};
