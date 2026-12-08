// Local static server for the generated pages and synthetic assets. Nothing leaves this machine.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { ROOT, PAGES } from './build.js';

export const PORT = 4173;
const nm = p => path.join(ROOT, 'node_modules', p);
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2' };

function hash(s) { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; }

function png(w, h, px) {
  const raw = Buffer.alloc((w * 3 + 1) * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const [r, g, b] = px(x, y);
    const o = y * (w * 3 + 1) + 1 + x * 3;
    raw[o] = r; raw[o + 1] = g; raw[o + 2] = b;
  }
  const chunk = (type, data) => {
    const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
    const td = Buffer.concat([Buffer.from(type), data]);
    const crc = Buffer.alloc(4); crc.writeUInt32BE(zlib.crc32(td) >>> 0);
    return Buffer.concat([len, td, crc]);
  };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}

// A distinct, non-uniform picture for every file name.
const imageCache = new Map();
function image(name) {
  if (!imageCache.has(name)) {
    const h = hash(name), r0 = h & 255, g0 = (h >> 8) & 255, b0 = (h >> 16) & 255;
    imageCache.set(name, png(96, 60, (x, y) => [(r0 + x * 2) & 255, (g0 + y * 3) & 255, (b0 + ((x >> 3) + (y >> 3)) % 2 * 90) & 255]));
  }
  return imageCache.get(name);
}

const media = p => path.join(ROOT, 'generated-assets', p);

export function start() {
  const server = http.createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const p = decodeURIComponent(url.pathname);
    const send = (status, type, body, extra = {}) => { res.writeHead(status, { 'content-type': type, 'cache-control': 'no-store', ...extra }); res.end(body); };
    if (p === '/favicon.ico') return send(204, 'image/png', '');
    if (/\.(jpg|jpeg|png|webp)$/.test(p)) return send(200, 'image/png', image(p));
    if (p === '/display-var.woff2') return send(200, 'font/woff2', fs.readFileSync(nm('@fontsource-variable/inter/files/inter-latin-wght-normal.woff2')));
    if (p === '/clip.mp4') {
      const chrome = /Chrome\//.test(req.headers['user-agent'] || '');   // Playwright Chromium has no H.264
      const file = media(chrome ? 'clip.webm' : 'clip.mp4');
      if (!fs.existsSync(file)) return send(404, 'text/plain', 'no clip');
      const buf = fs.readFileSync(file);
      const type = chrome ? 'video/webm' : 'video/mp4';
      const range = /bytes=(\d+)-(\d*)/.exec(req.headers.range || '');
      if (range) {
        const a = +range[1], b = range[2] ? +range[2] : buf.length - 1;
        return send(206, type, buf.subarray(a, b + 1), { 'content-range': `bytes ${a}-${b}/${buf.length}`, 'accept-ranges': 'bytes' });
      }
      return send(200, type, buf, { 'accept-ranges': 'bytes' });
    }
    if (p.startsWith('/vendor/three/')) {
      const f = nm('three/build/' + path.basename(p));
      return fs.existsSync(f) ? send(200, 'text/javascript', fs.readFileSync(f)) : send(404, 'text/plain', 'x');
    }
    const f = path.join(PAGES, path.basename(p));
    if (fs.existsSync(f) && fs.statSync(f).isFile()) return send(200, types[path.extname(f)] || 'application/octet-stream', fs.readFileSync(f));
    send(404, 'text/plain', 'not found');
  });
  return new Promise(r => server.listen(PORT, '127.0.0.1', () => r(server)));
}

if (import.meta.url === `file://${process.argv[1]}`) {
  start().then(() => console.log('serving on ' + PORT));
}
