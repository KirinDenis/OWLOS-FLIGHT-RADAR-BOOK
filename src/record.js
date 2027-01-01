// A twin that tells what it draws, built of the radar's own sources: node src/record.js 1 2 4 5 (the numbers of the boards,
// core/config.h). It goes to src/out/rec1.js and is used by inked.js. Wants emscripten, its folder in EMSDK
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const RADAR = process.env.RADAR ?? path.join(__dirname, '../../OWLOS-FLIGHT-RADAR');
const EMSDK = process.env.EMSDK ?? 'C:/emsdk';
const OUT = path.join(__dirname, 'out');
const WEB = path.join(RADAR, 'web');
const CALLS = ['gfx_fill', 'gfx_hline', 'gfx_vline', 'gfx_hatch', 'gfx_line', 'gfx_seg', 'gfx_seg_halo', 'gfx_ring_halo', 'gfx_ring', 'gfx_disc', 'gfx_dot', 'gfx_tri', 'gfx_arc', 'gfx_poly', 'micro_text', 'font_text', 'font_text_clip', 'font_text_rim'];
const PAPER = 5;                                       // the e-paper: its own letters, its own lines, and its picture now, printed or not
const INKS = ['paper_line', 'paper_disc', 'paper_ring', 'font_text_down'];

fs.mkdirSync(OUT, { recursive: true });
// one strip as high as the screen, so each thing is drawn once
// and what the board knows of its radio is told from the page: book_net on the WiFi or not, book_ap a network it hears
const MORE = `
EMSCRIPTEN_KEEPALIVE void book_net(int on, const char *name)
{
    net_t *n = &s_ui.net;
    n->configured = n->wifi = (uint8_t)on;
    n->demo = (uint8_t)!on;
    n->n_aps = 0;
    n->bytes_in = 655360;                              // a radar that has run for a minute
    n->bytes_out = 49152;
    n->scan = SCAN_DONE;
    snprintf(n->ssid, sizeof n->ssid, "%s", name);
    snprintf(s_ui.newest, sizeof s_ui.newest, "%s", on && ui_version ? ui_version : "");   // the site has the same one
}
EMSCRIPTEN_KEEPALIVE void book_ap(const char *name, int rssi, int open, int kept)
{
    net_t *n = &s_ui.net;                              // no name: the looking round is over, that is all
    if (name[0] && n->n_aps < UI_APS) {
        ap_t *a = &n->aps[n->n_aps++];
        snprintf(a->ssid, sizeof a->ssid, "%s", name);
        a->rssi = (int8_t)rssi;
        a->open = (uint8_t)open;
        a->kept = (uint8_t)kept;
    }
    n->scan = SCAN_DONE;
}
#if RADAR_EPAPER
EMSCRIPTEN_KEEPALIVE void book_draw(void)
{
    canvas_t cv = { s_strip, 0, GFX_PH, 0 };
    ui_strip(&s_ui, &cv);
    paper_pack(&cv, s_glass);
}
#endif
`;
fs.writeFileSync(path.join(OUT, 'twin_whole.c'), fs.readFileSync(path.join(WEB, 'twin.c'), 'utf8').replace(/#define STRIP \d+/, '#define STRIP GFX_PH').replace('paper_key_word(&s_ui, i)', '""') + MORE);
const args = fs.readFileSync(path.join(WEB, 'emcc.args'), 'utf8').split(/\s+/).filter(Boolean).map((a) => (a === 'twin.c' ? path.join(OUT, 'twin_whole.c') : a.replace('RADAR_WEB=1', 'RADAR_WEB=0')));   // the board itself, not its twin on the site: with its WiFi pages and all its settings
const letters = (all) => all.map((f) => `../core/font_${f}.c`);

for (const n of process.argv.slice(2)) {
  const paper = Number(n) === PAPER;
  const all = [...args, ...letters(['small', 'medium', 'large', 'huge', ...(paper ? ['paper_s', 'paper_m', 'paper_l', 'paper_xl', 'paper_xxl'] : [])]), path.join(__dirname, 'record.c'), `-I${WEB}`, `-I${path.join(RADAR, 'core')}`, '-DFLIGHT_VERSION="0.19"', `-DRADAR_DISPLAY=${n}`, `-sEXPORT_NAME=Rec${n}`,
    ...[...CALLS, ...(paper ? INKS : [])].map((c) => `-Wl,--wrap=${c}`), '-o', path.join(OUT, `rec${n}.js`)];
  const rsp = path.join(OUT, `rec${n}.args`);
  fs.writeFileSync(rsp, all.map((a) => `"${a.replaceAll('\\', '/').replaceAll('"', '\\"')}"`).join('\n'));
  const python = fs.readdirSync(path.join(EMSDK, 'python')).map((d) => path.join(EMSDK, 'python', d, 'python.exe')).find((p) => fs.existsSync(p));
  const p = spawn(python, ['-E', path.join(EMSDK, 'upstream/emscripten/emcc.py'), `@${rsp}`], { cwd: WEB, env: { ...process.env, EM_CONFIG: path.join(EMSDK, '.emscripten'), EMSDK_PYTHON: python } });
  let said = '';
  p.stderr.on('data', (d) => { said += d; });
  p.on('close', (code) => console.log(`twin ${n}:`, code ? said.slice(0, 1500) : 'made'));
}
