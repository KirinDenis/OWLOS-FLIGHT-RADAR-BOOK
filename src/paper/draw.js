// The plates of the paper's dashboard and its single controls as line drawings, into pics/. node src/paper/draw.js [name ...]: all of
// them, or only those: print, near-dial, bay-sky
const path = require('path');
const draw = require('../panel.js');
const NEAR = require('./near.js');

// plates of the panel, and the panels under it, each with what its dials say: in the page b is its controls by their names
const PLATES = { says: 'says', print: 'beside[0]', own: 'beside[1]', hands: 'hands', pick: 'pick' };
const NEAREST = 'b.nearest.show({ list: [["OWL620", "A320", "FL340", "7"], ["OWL205", "B738", "6657", "9"], ["OWL77H", "B77W", "FL390", "10"], ["OWL310", "A319", "8126", "11"], ["OWL412", "E190", "FL240", "13"]] }); b.watched.show({ list: [["OWL77H", "IN RANGE"], ["OW-HEL", "LANDED"], ["OWL900", "LOOKING"]] });';   // as on the sheet over them
const TIME = 'b.utc.show(Date.UTC(2026, 0, 1, 10, 9, 35));';
const BAYS = {
  radar: NEAREST, units: '',
  map: `${NEAREST} ${TIME}`,
  ships: `["012", "008", "004"].forEach((s, i) => b.fleet.rows[i](s)); b.near_ships.show({ list: [["OWL FERRY", "15.6", "2"], ["OWL BOX", "0.0", "4"], ["OWL TANGO", "6.1", "4"], ["OWL TUG", "7.3", "7"], ["OWL CROWN", "0.0", "12"]] }); ${TIME}`,
  scan: '[62, 35, 28, 24, 41, 71, 44, 30, 22, 26, 58, 33, 12].forEach((v, i) => b[`ch${i + 1}`].show({ v: v / 100 })); ["006", "06", "13"].forEach((s, i) => b.heard.rows[i](s)); b.answer.show({ v: 0.12, second: 0.31 }); ["0482", "0031", "0012"].forEach((s, i) => b.traffic.rows[i](s));',
  desk: `${NEAREST} ${TIME}`,
  meteo: 'b.t_dial.read({ v: 13, second: 8 }); b.baro.read({ v: 1021, bug: 1005 }); b.rose.show({ from: 300, speed: 14, gusts: false }); b.humid.read({ v: 70 }); b.rain_tube.show({ v: 0.25 }); b.aqi.show({ v: 0.32 }); b.uv.show({ v: 0.2 }); b.gamma_now.show({ v: 0.24 });',
  sky: `b.sun.read({ v: 13 }); b.clouds.show({ v: 0.45 }); ["07:44", "15:43", "23:08", "10:51"].forEach((s, i) => b.rises.rows[i](s)); ${TIME}`,
  screen: 'b.turns.put(1); b.turns.putInner(3); b.stay_wx.show({ text: "1 MIN" }); b.stay_win.show({ text: "5 MIN" }); b.p_ms.read({ v: 1.2 }); ["0214", "0009"].forEach((s, i) => b.p_count.rows[i](s));',
  alarm: 'b.gust_far.read({ v: 27 }); b.press_far.read({ v: 4 }); b.air_far.read({ v: 32 }); b.gamma_far.read({ v: 0.12 });',
  data: 'b.answer.show({ v: 0.12, second: 0.31 }); ["0482", "0031", "0012"].forEach((s, i) => b.traffic.rows[i](s)); b.ask0.show({ v: 1 });',
  board: `b.memory.read({ v: 92 }); b.psram.read({ v: 6.4 }); ["PAPER", "0.19", "00312"].forEach((s, i) => b.hours.rows[i](s)); ${TIME}`,
  flight: 'C.fly({ gs: 430, track: 48, alt: 23550, vs: 1500, turn: 0.35, ias: 276, ground: false });',
  ship: 'C.sail({ x: 3.1, y: 5.2, sog: 11.4, head: 62, course: 78, draught: 7.8, length: 182, beam: 28, nav: 0 });',
};
draw({ PICS: path.join(__dirname, 'pics'), board: 5, PLATES, SMALL: ['says', 'beside[0]', 'beside[1]', 'hands', 'pick', 'bays.radar'], BAYS, NEAR });
