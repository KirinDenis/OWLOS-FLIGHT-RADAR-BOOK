// one headless browser with a folder of its own, driven over its DevTools: a page opened, a script run in it, a picture, a PDF.
// Edge, or what BROWSER names (Chrome does as well)
const { spawn } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const PROGRAM = process.env.BROWSER ?? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

module.exports = async function browser(port) {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'radar-book-'));
  const p = spawn(PROGRAM, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${folder}`, '--no-first-run', '--autoplay-policy=no-user-gesture-required', 'about:blank'], { stdio: 'ignore' });
  let ws = null;
  for (let i = 0; i < 80 && !ws; i++) {
    await wait(150);
    try {
      const page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((x) => x.type === 'page');
      ws = page ? new WebSocket(page.webSocketDebuggerUrl) : null;
    } catch {
      ws = null;                                       // not up yet
    }
  }
  if (!ws) {
    p.kill();
    throw new Error('the browser did not start');
  }
  await new Promise((r) => { ws.onopen = r; });
  let id = 0;
  const wants = new Map();
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id) {
      wants.get(d.id)?.(d.result ?? d.error);
      wants.delete(d.id);
    } else if (d.method === 'Runtime.exceptionThrown') {
      console.log('the page:', (d.params.exceptionDetails.exception?.description ?? d.params.exceptionDetails.text).slice(0, 300));
    }
  };
  const send = (method, params = {}) => new Promise((r) => {
    wants.set(++id, r);
    ws.send(JSON.stringify({ id, method, params }));
  });
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Network.enable');
  await send('Network.setCacheDisabled', { cacheDisabled: true });
  return {
    send,
    wait,
    async run(code) {
      const r = await send('Runtime.evaluate', { expression: `(async () => { ${code} })()`, awaitPromise: true, returnByValue: true });
      if (r.exceptionDetails) {
        throw new Error(r.exceptionDetails.exception?.description?.slice(0, 600) ?? 'the script failed');
      }
      return r.result?.value;
    },
    size: (width, height, deviceScaleFactor = 1) => send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor, mobile: false }),
    open: (url) => send('Page.navigate', { url }),
    async close() {
      await send('Browser.close');
      await wait(400);
      p.kill();
      await wait(300);
      try {
        fs.rmSync(folder, { recursive: true, force: true });
      } catch {
        console.log('left behind:', folder);
      }
    },
  };
};
