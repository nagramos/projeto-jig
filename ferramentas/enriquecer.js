// Enriquece fichas já cadastradas com fotos de uso/conceito e vídeos do YouTube das páginas OFICIAIS do próprio modelo.
// Só Jackall e Smith por enquanto (piloto). Para no máximo 3 fotos por modelo; guarda em j.usage ("Em uso") e j.videos.
//   node ferramentas/enriquecer.js jackall/anchovymetal-type-1 smith/cb-muramasa-3s-ts ...
//   node ferramentas/enriquecer.js --marca jackall      (todas as fichas da marca)
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { DATA, PUBLIC, lerJson, gravarJson, baixar, pausa } from './lib/comum.js';

const MAX = 3, LARGURA_MIN = 480, PROPORCAO_MAX = 2.2; // faixas largas (banners com texto) ficam de fora
const attr = (tag, nome) => (tag.match(new RegExp(`${nome}="([^"]*)"`)) || [])[1] || null;
const imgsDe = (html, base) => [...html.matchAll(/<img\b[^>]*>/gi)].map(m => attr(m[0], 'data-src') || attr(m[0], 'src')).filter(Boolean).map(u => new URL(u.replace(/&amp;/g, '&'), base).href);
const nomeArq = u => decodeURIComponent(u.split('?')[0].split('/').pop()).toLowerCase();

const EXTRATORES = {
  jackall(html, url) {
    const ini = html.indexOf('product-concept'), i2 = html.indexOf('product-feature'); const a = [ini, i2].filter(i => i >= 0).sort((x, y) => x - y)[0];
    const fim = html.indexOf('product-spec', a >= 0 ? a : 0); if (a < 0) return [];
    const reg = html.slice(a, fim > a ? fim : undefined);
    const lista = imgsDe(reg, url).filter(u => !/(_sp_|_sp\.|\bsp_|-sp\b)/i.test(nomeArq(u)));
    return [...new Set(lista)];
  },
  smith(html, url) {
    return [...new Set(imgsDe(html, url))].filter(u => { const n = nomeArq(u); return /\.jpe?g$/.test(n) && !/logo|^00-|\/img\/|\/thumb|^c_\d/i.test(u.toLowerCase()) && !/^c_\d+/.test(n); });
  },
};
const youtube = html => [...new Set([...html.matchAll(/(?:youtube(?:-nocookie)?\.com\/(?:embed\/|watch\?v=)|youtu\.be\/)([\w-]{11})/g)].map(m => m[1]))];

const args = process.argv.slice(2); let alvos = [];
const iM = args.indexOf('--marca');
if (iM >= 0) alvos = fs.readdirSync(path.join(DATA, 'jigs', args[iM + 1])).filter(f => f.endsWith('.json')).map(f => `${args[iM + 1]}/${f.slice(0, -5)}`);
else alvos = args;
for (const id of alvos) {
  const [fab, slug] = id.split('/'); const arq = path.join(DATA, 'jigs', fab, slug + '.json'); const j = lerJson(arq);
  const url = j?.links?.manufacturer; if (!j || !EXTRATORES[fab] || !url) { console.log(`${id}: pulado`); continue; }
  let html; try { html = await baixar(url); } catch (e) { console.log(`${id}: erro ${e.message}`); continue; }
  const ja = new Set([j.images?.main, ...(j.images?.gallery || []), ...(j.colors || []).flatMap(c => [c.image, c.sourceImage])].filter(Boolean).map(nomeArq));
  const feitos = (j.usage || []).length; let novos = 0; const usage = [...(j.usage || [])];
  for (const u of EXTRATORES[fab](html, url)) {
    if (usage.length >= MAX) break;
    if (ja.has(nomeArq(u))) continue;
    try {
      const buf = await baixar(u, { binario: true }); const meta = await sharp(buf).metadata();
      if ((meta.width || 0) < LARGURA_MIN || meta.width / meta.height > PROPORCAO_MAX) continue;
      const rel = `/images/jigs/${fab}/${slug}/uso-${usage.length + 1}.webp`; const dest = path.join(PUBLIC, rel);
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      await sharp(buf).resize({ width: 1000, withoutEnlargement: true }).webp({ quality: 82 }).toFile(dest);
      usage.push({ image: rel, source: u }); novos++; await pausa(300);
    } catch (e) { /* imagem indisponível: segue */ }
  }
  const ids = new Set((j.videos || []).map(v => v.youtubeId)); let nv = 0; const videos = [...(j.videos || [])];
  for (const y of youtube(html)) if (!ids.has(y)) { videos.push({ provider: 'youtube', youtubeId: y, title: '', scope: 'model', lang: 'ja' }); nv++; }
  if (novos || nv) { j.usage = usage; j.videos = videos; gravarJson(arq, j); }
  console.log(`${id}: +${novos} foto(s) de uso, +${nv} vídeo(s)`); await pausa(400);
}
