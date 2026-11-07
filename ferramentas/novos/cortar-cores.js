// Corta a foto de cada cor de uma cartela (imagem com várias iscas) e liga cada recorte à sua cor.
// Uso: node ferramentas/novos/cortar-cores.js <config.json>
// (entrada null nas caixas = cor sem foto)
// config: { modelo: "cross-two/dragon", fonte: "caminho/cartela.jpg", caixas: [[x0,y0,x1,y1] | {f:"outra.jpg", u:"url", b:[x0,y0,x1,y1]}, ...], fonteUrl: "https://...",
//           galeria: ["caminho/outra.jpg", ...] }   // caixas na ordem das cores do modelo; galeria substitui a galeria atual
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
const cfg = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const [fab, slug] = cfg.modelo.split('/');
const dir = `public/images/jigs/${fab}/${slug}`, j = `data/jigs/${fab}/${slug}.json`;
const d = JSON.parse(fs.readFileSync(j, 'utf8'));
if (cfg.caixas.length !== d.colors.length) throw new Error(`${cfg.caixas.length} caixas para ${d.colors.length} cores`);
const salvar = (img, nome) => img.resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toFile(path.join(dir, nome));
for (const [i, c] of d.colors.entries()) {
  const cx = cfg.caixas[i]; if (!cx) { c.image = null; c.sourceImage = null; continue; } const [x0, y0, x1, y1] = Array.isArray(cx) ? cx : cx.b; const src = Array.isArray(cx) ? cfg.fonte : cx.f; const nome = String(c.code).replace(/[^\w-]/g, '_').padStart(3, '0') + '.webp';
  await salvar(sharp(src).extract({ left: x0, top: y0, width: x1 - x0, height: y1 - y0 }), nome);
  c.image = `/images/jigs/${fab}/${slug}/${nome}`; c.sourceImage = (Array.isArray(cx) ? cfg.fonteUrl : cx.u) || src;
}
for (const f of fs.readdirSync(dir)) if (/^g\d+\.webp$/.test(f)) fs.rmSync(path.join(dir, f));
const gal = [];
for (const [i, g] of (cfg.galeria || []).entries()) { const nome = `g${String(i + 1).padStart(2, '0')}.webp`; await salvar(sharp(g), nome); gal.push(`/images/jigs/${fab}/${slug}/${nome}`); }
d.images = { main: (d.colors.find(c => c.image) || {}).image || gal[0] || null, gallery: gal };
fs.writeFileSync(j, JSON.stringify(d, null, 2) + '\n');
console.log('✓', cfg.modelo, d.colors.length, 'cores com foto, galeria', gal.length);
