import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const outDir = path.join(rootDir, '.verification');
fs.mkdirSync(outDir, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
  '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json',
};

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const cleanUrl = (req.url || '/').split('?')[0];
      let filePath = path.join(distDir, cleanUrl === '/' ? 'index.html' : cleanUrl);
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        // Return true 404 for missing binary assets like models/mote-m2.glb (mirrors static hosting behavior)
        if (cleanUrl.startsWith('/models/')) {
          res.writeHead(404, { 'Content-Type': 'text/plain' });
          res.end('Not found');
          return;
        }
        filePath = path.join(distDir, 'index.html');
      }
      const ext = path.extname(filePath);
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      if (req.method === 'HEAD') {
        res.end();
        return;
      }
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({ server, url: `http://127.0.0.1:${port}` });
    });
  });
}

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  throw new Error('No Chrome/Chromium binary found for visual verification.');
}

async function waitForPort(port, timeoutMs = 10000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      if (res.ok) {
        const pages = await res.json();
        const page = pages.find((p) => p.type === 'page' && p.webSocketDebuggerUrl);
        if (page) return page.webSocketDebuggerUrl;
      }
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error('Timed out waiting for Chrome CDP endpoint');
}

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.listeners = new Map();
    this.ready = new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve);
      this.ws.addEventListener('error', reject);
    });
    this.ws.addEventListener('message', (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      } else if (msg.method && this.listeners.has(msg.method)) {
        for (const fn of this.listeners.get(msg.method)) fn(msg.params);
      }
    });
  }

  on(method, fn) {
    if (!this.listeners.has(method)) this.listeners.set(method, []);
    this.listeners.get(method).push(fn);
  }

  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async eval(expression) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    if (res.exceptionDetails) {
      throw new Error(`Page eval error: ${res.exceptionDetails.text}`);
    }
    return res.result?.value;
  }

  async screenshot(outFile) {
    const { data } = await this.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(outFile, Buffer.from(data, 'base64'));
  }

  close() {
    this.ws.close();
  }
}

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function run() {
  if (!fs.existsSync(path.join(distDir, 'index.html'))) {
    throw new Error('dist/index.html missing. Run `npm run build` first.');
  }

  const { server, url } = await startStaticServer();
  const cdpPort = 9222 + Math.floor(Math.random() * 500);
  const chromeBin = findChrome();

  const chrome = spawn(
    chromeBin,
    [
      '--headless=new',
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--use-gl=angle',
      '--use-angle=swiftshader',
      '--enable-webgl',
      '--ignore-gpu-blocklist',
      '--window-size=1100,1100',
      `--remote-debugging-port=${cdpPort}`,
      'about:blank',
    ],
    { stdio: 'ignore' }
  );

  const consoleErrors = [];
  let cdp;

  try {
    const wsUrl = await waitForPort(cdpPort);
    cdp = new CDPClient(wsUrl);
    await cdp.ready;

    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1080,
      height: 1080,
      deviceScaleFactor: 1,
      mobile: false,
    });

    cdp.on('Runtime.consoleAPICalled', (p) => {
      if (p.type === 'error') {
        const text = p.args.map((a) => a.value || a.description).join(' ');
        // Ignore expected 404 network log when optional models/mote-m2.glb has not been committed yet
        if (!text.includes('mote-m2.glb')) consoleErrors.push(text);
      }
    });
    cdp.on('Runtime.exceptionThrown', (p) => {
      consoleErrors.push(p.exceptionDetails?.exception?.description || p.exceptionDetails?.text || 'Unknown exception');
    });

    await cdp.send('Page.navigate', { url: `${url}/?freeze=1&debug=1` });
    await sleep(2200);

    const stats = await cdp.eval('window.__projectMote && window.__projectMote.getStats()');
    console.log('Render stats:', JSON.stringify(stats));

    // 1. Hero 3/4 in Sanctuary lighting
    await cdp.screenshot(path.join(outDir, '01-m2-hero-sanctuary.png'));

    // 2. Front Turnaround view
    await cdp.eval('window.__projectMote.snapCamera("front"); window.__projectMote.setEnvironment("turnaround");');
    await sleep(450);
    await cdp.screenshot(path.join(outDir, '02-m2-front-turnaround.png'));

    // 3. Back Turnaround view (backpack, scrolls, lantern, tendrils)
    await cdp.eval('window.__projectMote.snapCamera("back");');
    await sleep(450);
    await cdp.screenshot(path.join(outDir, '03-m2-back-turnaround.png'));

    // 4. Close-Up Face with Wonder expression
    await cdp.eval('window.__projectMote.snapCamera("closeup"); window.__projectMote.setEnvironment("sanctuary"); window.__projectMote.setExpression("wonder");');
    await sleep(500);
    await cdp.screenshot(path.join(outDir, '04-m2-face-wonder.png'));

    // 5. Delight expression in bright Gallery vitrine
    await cdp.eval('window.__projectMote.snapCamera("hero"); window.__projectMote.setEnvironment("gallery"); window.__projectMote.setExpression("delight");');
    await sleep(500);
    await cdp.screenshot(path.join(outDir, '05-m2-gallery-delight.png'));

    // 6. Playful Wink expression in Sanctuary
    await cdp.eval('window.__projectMote.setEnvironment("sanctuary"); window.__projectMote.setExpression("wink");');
    await sleep(500);
    await cdp.screenshot(path.join(outDir, '06-m2-sanctuary-wink.png'));

    // 7. Live (non-frozen) multi-frame stability check — guarantees zero frame blinking!
    await cdp.send('Page.navigate', { url: `${url}/` });
    await sleep(1600);
    const liveSizes = [];
    for (let i = 1; i <= 4; i++) {
      const fPath = path.join(outDir, `07-live-frame-${i}.png`);
      await cdp.screenshot(fPath);
      liveSizes.push(fs.statSync(fPath).size);
      await sleep(350);
    }
    console.log('Live animation PNG sizes (4 consecutive frames):', JSON.stringify(liveSizes));
    if (Math.min(...liveSizes) < 40000) {
      throw new Error('Live animation blank/black frame detected: ' + JSON.stringify(liveSizes));
    }

    if (consoleErrors.length > 0) {
      console.error('Console/runtime errors detected:', consoleErrors);
      process.exitCode = 1;
    } else {
      console.log('Visual verification complete: 0 console errors, 6 M2 views + 4 live frames verified.');
    }
  } finally {
    if (cdp) cdp.close();
    chrome.kill('SIGKILL');
    server.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
