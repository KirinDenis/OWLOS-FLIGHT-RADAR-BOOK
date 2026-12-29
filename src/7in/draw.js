// The 7" dashboard's plates and its single controls as line drawings, into pics/. node src/7in/draw.js [name ...]: all of them, or only
// those: says, near-knob, bay-sky
const path = require('path');
const draw = require('../panel.js');
const NEAR = require('./near.js');

// plates of the panel, and the panels under it, each with what its dials say: in the page b is its controls by their names
const PLATES = { says: 'says', hands: 'hands', pick: 'pick' };
const BAYS = {
  radar: '', map: '', ships: '', scan: '', desk: '', desk3d: '', units: '',
  meteo: 'b.t_dial.read({ v: 13, second: 8 }); b.baro.read({ v: 1021, bug: 1005 }); b.rose.show({ from: 300, speed: 14, gusts: false }); b.humid.read({ v: 70 }); b.rain_tube.show({ v: 0.25 }); b.aqi.show({ v: 0.32 }); b.uv.show({ v: 0.2 }); b.gamma_now.show({ v: 0.24 });',
  sky: 'b.sun.read({ v: 13 }); b.clouds.show({ v: 0.45 }); ["07:44", "15:43", "23:08", "10:51"].forEach((s, i) => b.rises.rows[i](s));',
  screen: 'b.turns.put(1); b.turns.putInner(3); b.stay_wx.show({ text: "1 MIN" }); b.stay_win.show({ text: "5 MIN" });',
  alarm: 'b.watched.show({ list: [["OWL77H", "IN RANGE"], ["OWL412", "FLYING"], ["OW-HVY", "LOOKING"]] });',
  data: 'b.answer.show({ v: 0.12, second: 0.31 }); ["0482", "0031", "0012"].forEach((s, i) => b.traffic.rows[i](s)); b.ask0.show({ v: 1 });',
  board: 'b.memory.show({ v: 0.6 }); b.psram.show({ v: 0.31 }); b.fps.read({ v: 24 }); ["WAVE7", "0.19", "00312"].forEach((s, i) => b.hours.rows[i](s)); b.utc.show(Date.UTC(2026, 0, 1, 10, 9, 35));',
  flight: 'C.fly({ gs: 430, track: 48, alt: 23550, vs: 1500, turn: 0.35, ias: 276, ground: false });',
  ship: 'C.sail({ x: 3.1, y: 5.2, sog: 11.4, head: 62, course: 78, draught: 7.8, length: 182, beam: 28, nav: 0 });',
};
draw({ PICS: path.join(__dirname, 'pics'), board: 4, PLATES, SMALL: ['says', 'hands', 'pick', 'bays.radar'], BAYS, NEAR });
