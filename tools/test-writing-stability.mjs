// Run with Node 22+ and Chrome. Set CHROME_BIN or TEST_URL to override local defaults.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import { once } from 'node:events';

const root = fileURLToPath(new URL('../', import.meta.url));
const mimeTypes = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.ttf':'font/ttf', '.svg':'image/svg+xml', '.webp':'image/webp', '.png':'image/png', '.jpg':'image/jpeg', '.gif':'image/gif' };
const server = createServer(async (req, res) => {
  try {
    const name = decodeURIComponent(new URL(req.url, 'http://localhost').pathname).slice(1) || 'index.html';
    const file = path.resolve(root, name);
    const relative = path.relative(root, file);
    if (relative.startsWith('..') || path.isAbsolute(relative) || !mimeTypes[path.extname(file)]) throw Error();
    const bytes = await readFile(file);
    res.setHeader('Content-Type', mimeTypes[path.extname(file)]);
    res.end(bytes);
  } catch { res.writeHead(404).end(); }
});

const chrome = process.env.CHROME_BIN || [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ...[process.env.PROGRAMFILES, process.env['PROGRAMFILES(X86)'], process.env.LOCALAPPDATA]
    .filter(Boolean).map(dir => path.join(dir, 'Google', 'Chrome', 'Application', 'chrome.exe')),
  '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser'
].find(existsSync);
assert.ok(chrome && existsSync(chrome), 'Set CHROME_BIN to the path of the Chrome executable');
const profile = await mkdtemp(path.join(tmpdir(), 'writing-stability-'));
const browser = spawn(chrome, ['--headless=new', '--no-first-run', '--no-default-browser-check',
  '--disable-features=OverlayScrollbar', '--force-device-scale-factor=1.25', '--window-size=1376,768',
  '--remote-debugging-port=0', '--user-data-dir=' + profile, 'about:blank'], { stdio:'ignore' });
const stopped = once(browser, 'close');
let socket;
async function until(read, label) {
  for (let i = 0; i < 160; i++) {
    const result = await read();
    if (result) return result;
    await delay(100);
  }
  throw Error('Timed out waiting for ' + label);
}

// This function runs inside the lesson iframe. Track what the student can actually see.
async function sampleCard() {
  await document.fonts.ready;
  const prose = document.querySelector('.dict-prose');
  const stage = prose.closest('.writing-content');
  const paper = stage.querySelector('.writing-paper');
  const layer = paper.querySelector('svg.ink-layer');
  const nextFrame = () => new Promise(resolve => requestAnimationFrame(resolve));
  const frames = [];
  for (let i = 0; i < 55; i++) {
    await nextFrame();
    if (i < 10) continue; // Allow the viewport and newly loaded fonts to settle.
    const rect = prose.getBoundingClientRect();
    frames.push([stage.clientWidth, stage.clientHeight, rect.x, rect.y, rect.width, rect.height,
      getComputedStyle(prose).fontSize].join('/'));
  }
  const ink = layer.getBoundingClientRect(), board = paper.getBoundingClientRect();
  return { route:location.hash, frames:[...new Set(frames)], changes:frames.slice(1).filter((v,i) => v !== frames[i]).length,
    inkOverflow:Math.max(0, ink.right - board.right, ink.bottom - board.bottom) };
}

try {
  let url = process.env.TEST_URL;
  if (!url) {
    server.listen(0, '127.0.0.1');
    await once(server, 'listening');
    url = 'http://127.0.0.1:' + server.address().port + '/';
  }
  const port = await until(async () => {
    if (browser.exitCode !== null) throw Error('Chrome exited with ' + browser.exitCode);
    try { return (await readFile(path.join(profile, 'DevToolsActivePort'), 'utf8')).split('\n')[0]; }
    catch { return null; }
  }, 'Chrome');
  const tabs = await (await fetch('http://127.0.0.1:' + port + '/json/list')).json();
  socket = new WebSocket(tabs.find(tab => tab.type === 'page').webSocketDebuggerUrl);
  await once(socket, 'open');
  let id = 0;
  const pending = new Map();
  socket.onmessage = event => {
    const message = JSON.parse(event.data);
    const request = pending.get(message.id);
    if (!request) return;
    pending.delete(message.id);
    if (message.error) request.reject(Error(message.error.message));
    else request.resolve(message.result);
  };
  function send(method, params = {}) {
    return new Promise((resolve, reject) => {
      pending.set(++id, { resolve, reject });
      socket.send(JSON.stringify({ id, method, params }));
    });
  }
  async function evaluate(expression) {
    const {result, exceptionDetails} = await send('Runtime.evaluate', {expression, returnByValue:true, awaitPromise:true, timeout:15000});
    if (exceptionDetails) throw Error(exceptionDetails.exception?.description || exceptionDetails.text);
    return result.value;
  }
  const lesson = 'document.querySelector("iframe")?.contentDocument';
  async function openCard(number, index) {
    await send('Page.navigate', { url:new URL('#lesson' + number, url).href });
    for (const suffix of ['write', 'write-' + index]) {
      const link = lesson + '?.querySelector(' + JSON.stringify('a[href="#lesson' + number + '-' + suffix + '"]') + ')';
      await until(() => evaluate('!!' + link), suffix);
      await evaluate(link + '.click()');
    }
    await until(() => evaluate('!!' + lesson + '?.querySelector(".dict-prose")'), 'character card');
  }
  for (const [number, index] of [[10,4], [11,1]]) {
    await openCard(number, index);
    for (const [width,height] of [[1280,640], [1228,570], [1536,864]]) {
      // The intermediate viewport gives the writing paper a fractional CSS-pixel width.
      await send('Emulation.setDeviceMetricsOverride', { width,height,deviceScaleFactor:1.25,mobile:false });
      const stats = await evaluate(lesson + '.defaultView.eval(' + JSON.stringify('(' + sampleCard + ')()') + ')');
      assert.equal(stats.route, '#lesson' + number + '-write-' + index);
      assert.equal(stats.changes, 0, JSON.stringify({width,height,...stats}));
      assert.ok(stats.inkOverflow < 0.51, 'Ink extends beyond its paper: ' + JSON.stringify(stats));
      console.log('PASS', stats.route, width + '×' + height, '45 stable frames');
    }
  }
} finally {
  socket?.close();
  browser.kill();
  await stopped;
  if (server.listening) { server.closeAllConnections(); server.close(); }
  await rm(profile, {recursive:true, force:true, maxRetries:5, retryDelay:100});
}
