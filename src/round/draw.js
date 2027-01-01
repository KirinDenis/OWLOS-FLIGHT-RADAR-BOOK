// The plates of the round's dashboard and its single controls as line drawings, into pics/. node src/round/draw.js [name ...]: all of
// them, or only those: left, near-knob, bay-sky
const path = require('path');
const draw = require('../panel.js');
const NEAR = require('./near.js');

// plates of the panel, and the panels under it, each with what its dials say: in the page b is its controls by their names
const PLATES = { says: 'says', left: 'beside[0]', right: 'beside[1]', hands: 'hands', pick: 'pick' };
const NEAREST = 'b.nearest.show({ list: [["OWL77H", "A320", "FL340", "4"], ["OWL412", "B738", "FL110", "9"], ["OW-HVY", "A359", "FL380", "13"], ["OWL12", "C172", "2400", "17"], ["OWL605", "E190", "FL270", "22"]] });';
// on MAP there is no room for the type
const THREE = 'b.nearest.show({ list: [["OWL77H", "FL340", "4"], ["OWL412", "FL110", "9"], ["OW-HVY", "FL380", "13"], ["OWL12", "2400", "17"], ["OWL605", "FL270", "22"]] });';
const BAYS = {
  radar: '', units: '', alarm: '',
  map: THREE,
  maplight: THREE,
  desk: `${NEAREST} b.utc.show(Date.UTC(2026, 0, 1, 10, 9, 35));`,
  meteo: 'b.t_dial.read({ v: 13, second: 8 }); b.baro.read({ v: 1021, bug: 1005 }); b.rose.show({ from: 300, speed: 14, gusts: false }); b.humid.read({ v: 70 }); b.rain_tube.show({ v: 0.25 }); b.aqi.show({ v: 0.32 }); b.uv.show({ v: 0.2 }); b.gamma_now.show({ v: 0.24 });',
  sky: 'b.sun.read({ v: 13 }); b.clouds.show({ v: 0.45 }); ["07:44", "15:43", "23:08", "10:51"].forEach((s, i) => b.rises.rows[i](s));',
  screen: 'b.turns.put(1); b.turns.putInner(3); b.stay_wx.show({ text: "1 MIN" }); b.stay_win.show({ text: "5 MIN" });',
  data: 'b.answer.show({ v: 0.12, second: 0.31 }); ["0482", "0031", "0012"].forEach((s, i) => b.traffic.rows[i](s)); b.ask0.show({ v: 1 });',
  board: 'b.memory.show({ v: 0.45 }); b.fps.read({ v: 7 }); ["ROUND", "0.19", "00312"].forEach((s, i) => b.hours.rows[i](s)); b.utc.show(Date.UTC(2026, 0, 1, 10, 9, 35));',
};
// a plane for the six round the glass: C is the panel
const SAYS = `const all = Object.getPrototypeOf(Object.getPrototypeOf(C)); C.tell = (now) => all.tell.call(C, now); C.needles = () => {}; const s = C.six;
  C.fly({ gs: 430, track: 48, alt: 23550, vs: 1500, turn: 0.35, ias: 276, ground: false }, s);
  s.f_name.show({ text: 'OWL412' }); s.f_type.show({ text: 'B738' }); s.f_squawk.show({ text: '1000' }); s.f_reg.show({ text: 'OW-ARC' });
  s.f_from.show({ from: 235, speed: 9, gusts: false });`;
draw({ PICS: path.join(__dirname, 'pics'), board: 2, PLATES, SMALL: ['says', 'beside[0]', 'beside[1]', 'hands', 'pick', 'bays.radar'], BAYS, NEAR, SAYS });
