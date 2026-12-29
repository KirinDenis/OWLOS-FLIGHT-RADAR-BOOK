// The first start: the firmware, the WiFi, the home
const { figure, mark, list, title } = require('../sheet.js');
const { networks, password, edge } = require('./windows.js');

const K = 0.14;
const MM = 1 / K;
const L = (n, y, x) => mark(n, -32, y + 9, 'end', -28, y, x, y);
const Q = (n, y, x) => mark(n, 832, y + 9, 'start', 828, y, x, y);
const D = (n, x, y) => mark(n, x, 528, 'middle', x, 500, x, y);

const first = figure([-56, -10, 856, 534], K, networks(MM) + edge() + L(1, 112, 32) + Q(2, 112, 787) + Q(3, 281, 787) + D(4, 200, 473) + D(5, 600, 473));
const second = figure([-56, -10, 856, 534], K, password(MM) + edge() + L(6, 68, 14) + L(7, 372, 4) + Q(8, 292, 796) + Q(9, 372, 796) + D(10, 134, 473) + D(11, 664, 473));

module.exports = {
  name: 'THE FIRST START',
  large: true,
  sheets: [
    title('Your network, and its password') + `<div class="beside">${first}${second}</div>` + list([
      ['HOW LOUD', 'More bars, a better signal. Tap the network itself to join it.'],
      ['A LOCK', 'This one asks for a password.'],
      ['OPEN', 'No lock: joined at once. JOINED is the one the radar is on.'],
      ['LOOK AGAIN', 'Yours is not there? Listen once more.'],
      ['BACK', 'Out, nothing changed.'],
      ['WHAT YOU TYPED', 'Dots. Only the last sign is seen.'],
      ['ABC', 'Capital letters, and back.'],
      ['DEL', 'Takes the last sign away.'],
      ['#+=', 'The other signs.'],
      ['SHOW', 'All you typed, in letters.'],
      ['JOIN', 'Joins, and remembers the network.'],
    ], 4)
    + '<div class="cards" style="font-size: 10pt">' + [
      ['1. PLUG IT IN', 'The cable goes into the upper socket, UART1, and into a computer. Open fly.owlos.sk there, in Chrome or Edge. From a phone it does not work.'],
      ['2. CONNECT', 'Press [CONNECT A DEVICE] on the site and pick the port in the window that comes up. No port in it: take another cable, one that carries data.'],
      ['3. WRITE THE FIRMWARE', 'On the card of your board tick Erase if the board is new, then press [FLASH]. This book is about version 0.19: if the site offers STABLE and BETA, take the one that says so. Leave the cable alone till it is done.'],
      ['4. THE WIFI', 'On the radar: the gear at the top right, DATA, and on the row WIFI [SET UP]. Tap your network, type its password, [JOIN]. The radar hears 2.4 GHz only, not 5 GHz.'],
      ['5. YOUR HOME', 'Back on the desk tap SET YOUR HOME at the top left. Type a town, a postcode, or latitude and longitude, then [FIND].'],
      ['6. THAT IS ALL', 'In a moment the planes over you are there. The radar needs the computer no more: any USB charger will do.'],
    ].map(([a, b]) => `<div class="card"><h3>${a}</h3>${b.replace(/\[([^\]]+)\]/g, '<kbd>$1</kbd>')}</div>`).join('') + '</div>',
  ],
};
