import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const sheetPath = path.join(rootDir, 'docs', 'reference', 'MOTE_M2_SHEET.png');
const outDir = path.join(rootDir, 'docs', 'reference', 'turnaround');
fs.mkdirSync(outDir, { recursive: true });

const CROPS = [
  // Multi-view turnaround plates (centered on uniform 512x512 studio canvas with matched foot baseline)
  { name: '01-front.png',              x: 660,  y: 50, w: 156, h: 174, size: 512, padColor: 'sample' },
  { name: '02-three-quarter.png',      x: 824,  y: 50, w: 156, h: 174, size: 512, padColor: 'sample' },
  { name: '03-side.png',               x: 984,  y: 50, w: 152, h: 174, size: 512, padColor: 'sample' },
  { name: '04-back.png',               x: 1142, y: 50, w: 138, h: 174, size: 512, padColor: 'sample' },
  { name: '05-three-quarter-back.png', x: 1284, y: 50, w: 142, h: 174, size: 512, padColor: 'sample' },
  // High-res hero reference crop (no typography) for texture/material fidelity reference
  { name: '00-hero-reference.png',     x: 10,   y: 66, w: 612, h: 696, size: 1024, padColor: 'none' },
];

async function run() {
  const imgB64 = fs.readFileSync(sheetPath).toString('base64');
  const cdpPort = 9472;
  const chrome = spawn(
    '/usr/bin/google-chrome',
    ['--headless=new', '--no-sandbox', '--disable-gpu', `--remote-debugging-port=${cdpPort}`, 'about:blank'],
    { stdio: 'ignore' }
  );

  await new Promise((r) => setTimeout(r, 1000));
  const pages = await (await fetch(`http://127.0.0.1:${cdpPort}/json/list`)).json();
  const ws = new WebSocket(pages.find((p) => p.type === 'page').webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r));

  let nextId = 1;
  const send = (method, params = {}) =>
    new Promise((resolve) => {
      const id = nextId++;
      const handler = (e) => {
        const msg = JSON.parse(e.data);
        if (msg.id === id) {
          ws.removeEventListener('message', handler);
          resolve(msg.result);
        }
      };
      ws.addEventListener('message', handler);
      ws.send(JSON.stringify({ id, method, params }));
    });

  await send('Runtime.enable');

  const res = await send('Runtime.evaluate', {
    awaitPromise: true,
    returnByValue: true,
    expression: `(async () => {
      const img = new Image();
      img.src = "data:image/png;base64,${imgB64}";
      await img.decode();

      const srcCanvas = document.createElement('canvas');
      srcCanvas.width = img.width;
      srcCanvas.height = img.height;
      const srcCtx = srcCanvas.getContext('2d');
      srcCtx.drawImage(img, 0, 0);

      // Sample clean studio background gradient from neutral margin between sprites
      const topBg = srcCtx.getImageData(818, 56, 1, 1).data;
      const botBg = srcCtx.getImageData(818, 218, 1, 1).data;

      const crops = ${JSON.stringify(CROPS)};
      const outputs = {};

      for (const spec of crops) {
        const out = document.createElement('canvas');
        const ctx = out.getContext('2d');
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';

        if (spec.padColor === 'none') {
          out.width = spec.w;
          out.height = spec.h;
          ctx.drawImage(srcCanvas, spec.x, spec.y, spec.w, spec.h, 0, 0, spec.w, spec.h);
        } else {
          out.width = spec.size;
          out.height = spec.size;
          // Fill smooth matching studio backdrop
          const grad = ctx.createLinearGradient(0, 0, 0, spec.size);
          grad.addColorStop(0, 'rgb(' + topBg[0] + ',' + topBg[1] + ',' + topBg[2] + ')');
          grad.addColorStop(1, 'rgb(' + botBg[0] + ',' + botBg[1] + ',' + botBg[2] + ')');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, spec.size, spec.size);

          // Fit crop cleanly with consistent vertical framing (~84% height) so all 5 turnaround views align pixel-for-pixel!
          const targetH = Math.round(spec.size * 0.84);
          const scale = targetH / spec.h;
          const drawW = Math.round(spec.w * scale);
          const drawH = Math.round(spec.h * scale);
          const dx = Math.round((spec.size - drawW) * 0.5);
          const dy = Math.round((spec.size - drawH) * 0.52);

          // Softly feather horizontal edges 6px into the studio backdrop so zero hard rectangle seam appears
          const tmp = document.createElement('canvas');
          tmp.width = drawW;
          tmp.height = drawH;
          const tctx = tmp.getContext('2d');
          tctx.imageSmoothingEnabled = true;
          tctx.imageSmoothingQuality = 'high';
          tctx.drawImage(srcCanvas, spec.x, spec.y, spec.w, spec.h, 0, 0, drawW, drawH);

          // Edge feather mask
          tctx.globalCompositeOperation = 'destination-in';
          const maskH = tctx.createLinearGradient(0, 0, drawW, 0);
          maskH.addColorStop(0, 'rgba(0,0,0,0)');
          maskH.addColorStop(0.05, 'rgba(0,0,0,1)');
          maskH.addColorStop(0.95, 'rgba(0,0,0,1)');
          maskH.addColorStop(1, 'rgba(0,0,0,0)');
          tctx.fillStyle = maskH;
          tctx.fillRect(0, 0, drawW, drawH);

          const maskV = tctx.createLinearGradient(0, 0, 0, drawH);
          maskV.addColorStop(0, 'rgba(0,0,0,0)');
          maskV.addColorStop(0.04, 'rgba(0,0,0,1)');
          maskV.addColorStop(0.96, 'rgba(0,0,0,1)');
          maskV.addColorStop(1, 'rgba(0,0,0,0)');
          tctx.fillStyle = maskV;
          tctx.fillRect(0, 0, drawW, drawH);

          ctx.drawImage(tmp, dx, dy);
        }

        outputs[spec.name] = out.toDataURL('image/png').split(',')[1];
      }
      return outputs;
    })()`,
  });

  for (const [name, b64] of Object.entries(res.result.value)) {
    fs.writeFileSync(path.join(outDir, name), Buffer.from(b64, 'base64'));
  }

  ws.close();
  chrome.kill('SIGKILL');
  console.log('Extracted turnaround plates:', Object.keys(res.result.value).join(', '));
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
