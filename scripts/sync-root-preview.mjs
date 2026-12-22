import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const builtHtml = path.join(distDir, 'index.vite.html');
const distIndex = path.join(distDir, 'index.html');

if (!fs.existsSync(builtHtml)) {
  throw new Error('Missing dist/index.vite.html — run vite build first.');
}

// Keep dist/index.html valid too
fs.copyFileSync(builtHtml, distIndex);
fs.rmSync(builtHtml);

// Mirror built static site to repo root so static preview hosts serve the compiled app directly
fs.copyFileSync(distIndex, path.resolve('index.html'));

for (const dir of ['assets', 'images']) {
  const src = path.join(distDir, dir);
  const dest = path.resolve(dir);
  fs.rmSync(dest, { recursive: true, force: true });
  if (fs.existsSync(src)) {
    fs.cpSync(src, dest, { recursive: true });
  }
}

console.log('Synced compiled dist/ to repo root (index.html, assets/, images/).');
