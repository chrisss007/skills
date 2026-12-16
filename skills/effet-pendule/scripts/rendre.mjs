#!/usr/bin/env node
// Rend pendule.html en image ou en vidéo verticale 1080 x 1920, image par image, dans Chrome.
// Usage (depuis le dossier de la vidéo) :
//   node rendre.mjs image   --t 0.6            → apercu.png (une image au temps t, en secondes)
//   node rendre.mjs planche                    → planche.jpg (chaque phrase entière, fil au bout de sa course)
//   node rendre.mjs video  [--audio son.mp3]   → pendule.mp4 (30 images par seconde)
// Options : --page pendule.html  --sortie nom.ext  --fps 30  --boucles 2 (répète la boucle, pour une vidéo plus longue)
// Besoins : Node 18+, ffmpeg, et Playwright (npm i playwright && npx playwright install chromium)
// ou Google Chrome installé avec playwright-core (npm i playwright-core).

import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { existsSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';

const [mode = 'image', ...reste] = process.argv.slice(2);
const opt = {};
for (let i = 0; i < reste.length; i++) {
  const k = reste[i].replace(/^--/, '');
  opt[k] = reste[i + 1] && !reste[i + 1].startsWith('--') ? reste[++i] : true;
}
const page = resolve(opt.page || 'pendule.html');
if (!existsSync(page)) { console.error(`Page introuvable : ${page}. Lance la commande dans le dossier de la vidéo.`); process.exit(1); }
const ext = { image: 'png', planche: 'jpg', video: 'mp4' }[mode];
if (!ext) { console.error('Mode inconnu : image, planche ou video.'); process.exit(1); }
const sortie = resolve(opt.sortie || { image: 'apercu.png', planche: 'planche.jpg', video: 'pendule.mp4' }[mode]);

function chargerPlaywright() {
  const req = createRequire(join(process.cwd(), 'noop.js'));
  try { return { pw: req('playwright'), options: {} }; } catch {}
  try { return { pw: req('playwright-core'), options: { channel: 'chrome' } }; } catch {}
  console.error('Playwright introuvable. Dans ce dossier : npm i playwright && npx playwright install chromium');
  process.exit(1);
}
const { pw, options } = chargerPlaywright();
const navigateur = await pw.chromium.launch(options);
const onglet = await navigateur.newPage({ viewport: { width: 1080, height: 1920 } });
await onglet.goto(pathToFileURL(page).href);
await onglet.evaluate(() => window.__pret);
const duree = await onglet.evaluate(() => window.__duree);

async function image(t, type = 'png') {
  await onglet.evaluate((t) => window.__rendre(t), t);
  return onglet.screenshot({ type, quality: type === 'jpeg' ? 92 : undefined });
}
const executer = (cmd, args, entree) => new Promise((ok, ko) => {
  const p = spawn(cmd, args, { stdio: [entree ? 'pipe' : 'ignore', 'inherit', 'inherit'] });
  p.on('error', () => ko(new Error(`${cmd} introuvable : installe-le (Mac : brew install ffmpeg)`)));
  p.on('close', (c) => (c === 0 ? ok() : ko(new Error(`${cmd} a échoué (${c})`))));
  if (entree) entree(p);
});

if (mode === 'image') {
  writeFileSync(sortie, await image(Number(opt.t || 0)));
} else if (mode === 'planche') {
  // Une image par phrase, au bout de la course du fil : c'est là que chaque phrase doit être entière et lisible.
  const temps = await onglet.evaluate(() => window.__finsDeCourse);
  const dossier = mkdtempSync(join(tmpdir(), 'pendule-'));
  for (let i = 0; i < temps.length; i++) writeFileSync(join(dossier, `${String(i).padStart(3, '0')}.png`), await image(temps[i]));
  const cols = Math.min(6, temps.length), lignes = Math.ceil(temps.length / cols);
  await executer('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', '1', '-i', join(dossier, '%03d.png'),
    '-vf', `scale=270:-1,tile=${cols}x${lignes}:padding=8:color=white`, '-frames:v', '1', sortie]);
  rmSync(dossier, { recursive: true });
} else {
  const fps = Number(opt.fps || 30), boucles = Number(opt.boucles || 1);
  const total = Math.round(duree * boucles * fps);
  const args = ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-'];
  if (opt.audio) args.push('-i', resolve(opt.audio));
  args.push('-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', '-preset', 'medium', '-movflags', '+faststart');
  if (opt.audio) args.push('-c:a', 'aac', '-b:a', '192k', '-shortest');
  args.push(sortie);
  await executer('ffmpeg', args, async (ff) => {
    for (let i = 0; i < total; i++) {
      const buf = await image(i / fps, 'jpeg');
      if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
      if (i % fps === 0) process.stdout.write(`\r${Math.round((100 * i) / total)} %`);
    }
    ff.stdin.end();
  });
  process.stdout.write('\r100 %\n');
}
await navigateur.close();
console.log(sortie);
