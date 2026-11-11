// Europa lote 1: logos e fotos que o importador não trazia (MSJIGS e Pregio). Oceanic Team (bloqueio 403) e FilStar (site não abre) ficam de fora.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { DATA, PUBLIC, baixar, lerJson, gravarJson, pausa } from '../lib/comum.js';

const salvar = async (url, dest, larg) => { fs.mkdirSync(path.dirname(dest), { recursive: true });
  await sharp(await baixar(url, { binario: true })).resize({ width: larg, height: larg, fit: 'inside', withoutEnlargement: true }).toFormat(dest.endsWith('.png') ? 'png' : 'webp', dest.endsWith('.png') ? {} : { quality: 82 }).toFile(dest); };
const web = p => '/' + path.relative(PUBLIC, p).split(path.sep).join('/');
const logo = async (id, url, bg = 'light') => {
  const d = path.join(PUBLIC, 'images/manufacturers', id, 'logo.png');
  try { await salvar(url, d, 600); const a = path.join(DATA, 'manufacturers', id + '.json'); const j = lerJson(a); j.logo = web(d); j.logoBg = bg; j.logoSource = 'Site oficial da marca'; gravarJson(a, j); console.log('✓ logo', id); }
  catch (e) { console.log('! logo', id, e.message); }
};
const fotos = async (fab, slug, urls) => {
  const a = path.join(DATA, 'jigs', fab, slug + '.json'); const j = lerJson(a); const gal = [];
  for (const [i, u] of urls.entries()) { const d = path.join(PUBLIC, 'images/jigs', fab, slug, `g${String(i + 1).padStart(2, '0')}.webp`);
    try { await salvar(u, d, 800); gal.push(web(d)); } catch (e) { console.log('! foto', fab, slug, u, e.message); } await pausa(200); }
  if (gal.length) { j.images = { main: j.colors.find(c => c.image)?.image || gal[0], gallery: gal }; gravarJson(a, j); }
  console.log(`✓ ${fab}/${slug}: ${gal.length} fotos`);
};

await logo('msjigs', 'https://msjigs.gr/wp-content/uploads/2024/03/MSJIGS-logo_MS_EDITVERSION-3-RECTANGULAR2.png');
await fotos('msjigs', 'lite-game', ['https://msjigs.gr/wp-content/uploads/2025/01/LITE-GAME-50g-COVER-PIC-01-version02-scaled.webp']);
await logo('pregio', 'https://www.pregio.com.gr/images/logo.png');
const P = 'https://www.pregio.com.gr/prd_images/';
await fotos('pregio', 'slash', [1, 2, 3].map(n => `${P}SLASH-${n}.jpg`));
await fotos('pregio', 'slim-razor', [1, 2, 3, 4].map(n => `${P}SLIM-RAZOR-${n}.jpg`));
await fotos('pregio', 'micro-real', [1, 2].map(n => `${P}MR-${n}.jpg`));
