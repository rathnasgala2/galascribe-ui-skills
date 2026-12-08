import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { ROOT, PAGES, buildPage } from './build.js';
import { RECIPES } from './registry.js';

export default async function () {
  fs.rmSync(PAGES, { recursive: true, force: true });
  fs.mkdirSync(PAGES, { recursive: true });
  for (const r of RECIPES) {
    fs.writeFileSync(path.join(PAGES, r.id + '.html'), buildPage(r));
    fs.writeFileSync(path.join(PAGES, r.id + '.bare.html'), buildPage(r, { script: false }));
    for (const [name, rewrite] of Object.entries(r.variants || {})) fs.writeFileSync(path.join(PAGES, `${r.id}.${name}.html`), buildPage(r, { rewrite }));
  }
  // Test clip for the video recipe: a keyframe on every frame so seeking is exact.
  const dir = path.join(ROOT, 'generated-assets');
  fs.mkdirSync(dir, { recursive: true });
  const clip = (name, args) => {
    if (fs.existsSync(path.join(dir, name))) return;
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'lavfi', '-i', 'testsrc2=size=320x180:rate=10:duration=4', ...args, path.join(dir, name)]);
  };
  clip('clip.mp4', ['-c:v', 'libx264', '-g', '1', '-pix_fmt', 'yuv420p', '-movflags', '+faststart']);
  clip('clip.webm', ['-c:v', 'libvpx', '-g', '1', '-b:v', '300k', '-pix_fmt', 'yuv420p']);
}
