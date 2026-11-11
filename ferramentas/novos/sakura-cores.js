// SAKURA: completa as cores (foto + código + nome + pesos) de cada jig a partir da página oficial (sakura-fishing.com).
// A página tem a "Colorama" (foto de cada cor) e tabelas "Désignation / Coloris / Code" por peso.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { DATA, PUBLIC, baixar, lerJson, gravarJson, pausa } from '../lib/comum.js';

const lim = s => s.replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#8211;/g, ' ').replace(/&amp;/g, '&').replace(/&#8217;|&rsquo;/g, "'").replace(/\s+/g, ' ').trim();
const dir = path.join(DATA, 'jigs/sakura');
for (const arq of fs.readdirSync(dir)) {
  const a = path.join(dir, arq); const j = lerJson(a);
  let h; try { h = await baixar(j.links.manufacturer); } catch (e) { console.log(`! ${j.slug}: página não abriu (${e.message})`); continue; }
  await pausa(500);
  // fotos da Colorama (legenda = código da cor)
  const fotos = new Map();
  const ini = h.indexOf('av-masonry-container'); let blk = ini >= 0 ? h.slice(ini) : ''; if (blk.indexOf('</section>') > 0) blk = blk.slice(0, blk.indexOf('</section>'));
  for (const m of blk.matchAll(/<a href="([^"]+\.(?:jpg|png|jpeg|webp))"[^>]*>[\s\S]*?av-masonry-entry-content entry-content[^>]*>([\s\S]*?)<\/div>/g)) fotos.set(lim(m[2]).toUpperCase(), m[1]);
  // tabelas: "[NEW] Nome 60 g (115 mm) CÓDIGO [(nome)] SKU-CÓDIGO"
  const cores = new Map();
  for (const t of h.match(/<table[\s\S]*?<\/table>/g) || []) {
    for (const r of t.match(/<tr[\s\S]*?<\/tr>/g) || []) {
      const x = lim(r);
      const m = x.match(/(\d+(?:[.,]\d+)?)\s*g\s*(?:\((\d+)\s*mm\))?\s+(.*?)\s+SA[A-Z0-9]+-([A-Z0-9]+)\s*$/i);
      if (!m) continue;
      const w = parseFloat(m[1].replace(',', '.')); const code = m[4].toUpperCase();
      let nome = m[3].replace(new RegExp('^' + code + '\\b', 'i'), '').replace(/^[\s–-]+/, '').replace(/^\(\s*(.*?)\s*\)$/, '$1').trim();
      if (nome.toUpperCase() === code) nome = '';
      if (!cores.has(code)) cores.set(code, { code, name: nome, weights: new Set() });
      const c = cores.get(code); if (nome && !c.name) c.name = nome; c.weights.add(w);
    }
  }
  const pesos = new Set(j.sizes.map(s => s.weightG));
  const novas = [];
  for (const c of cores.values()) {
    const ws = [...c.weights].filter(w => pesos.has(w)).sort((x, y) => x - y); if (!ws.length) continue;
    const url = fotos.get(c.code); let image = null;
    if (url) {
      const nomeArq = c.code.replace(/[^\w-]/g, '_').padStart(3, '0') + '.webp'; const dest = path.join(PUBLIC, 'images/jigs/sakura', j.slug, nomeArq);
      try { if (!fs.existsSync(dest)) { fs.mkdirSync(path.dirname(dest), { recursive: true }); await sharp(await baixar(url, { binario: true })).resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toFile(dest); }
        image = `/images/jigs/sakura/${j.slug}/${nomeArq}`; } catch (e) { console.log(`   ! foto ${j.slug} ${c.code}: ${e.message}`); }
      await pausa(150);
    }
    novas.push({ code: c.code, nameJa: null, name: c.name || c.code, nameReviewed: false, tags: [], isNew: false, weightsG: ws, image, sourceImage: url || null, jan: [] });
  }
  if (!novas.length) { console.log(`- ${j.slug}: nenhuma cor lida (fotos ${fotos.size}, tabelas ${cores.size})`); continue; }
  j.colors = novas.sort((x, y) => x.code.localeCompare(y.code, undefined, { numeric: true }));
  if (!j.images?.main || !fs.existsSync(path.join(PUBLIC, j.images.main))) j.images = { ...(j.images || {}), main: j.colors.find(c => c.image)?.image || null };
  gravarJson(a, j);
  console.log(`✓ ${j.slug}: ${novas.length} cores (${novas.filter(c => c.image).length} com foto) — fotos na página: ${fotos.size}`);
}
