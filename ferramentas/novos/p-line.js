// P-Line (US): jigs da categoria https://p-line.com/product-category/hard-baits/jigs/ que faltavam (só pesos <= 60 g; 1 oz = 28,35 g).
// Já estavam: 'Sassin Jig e Hex-Bar Jig. Fora: Diamond Jig e Halibut Drop Jig (só tamanhos acima de 60 g) e Kodiak Jig (a página mostra uma verificação anti-bot).
import path from 'node:path';
import fs from 'node:fs';
import { gravarModelo } from './montar.js';
import { DATA, baixar, lerJson, gravarJson, pausa } from '../lib/comum.js';

const g = oz => Math.round(oz * 28.349523125 * 100) / 100;
const fmt = w => String(w).replace('.', ',');
const ogDe = h => { const o = h.match(/og:image['"][^>]*content=['"]([^'"]+)['"]/i); return o ? o[1].replace(/&amp;/g, '&').replace(/^http:/, 'https:') : null; };
const corDe = h => { const s = h.match(/<select[^>]*id="pa_colou?r"[^>]*>(.*?)<\/select>/is); if (!s) return []; return [...s[1].matchAll(/<option[^>]*value="([^"]+)"[^>]*>(.*?)<\/option>/gis)].map(m => m[2].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').trim()).filter(Boolean); };
const FAM = [
  ['haruki-jig', 'Haruki Jig', [g(1.4), g(2.1)], 'Jig de metal; a página lista também 2,9 e 4,3 oz, que não foram cadastrados.'],
  ['kokanator-jig', 'Kokanator Jig', [g(0.5), g(0.75)], 'Jig pequeno de 1/2 e 3/4 oz.'],
  ['laser-minnow', 'Laser Minnow', [g(0.5), g(0.75), g(1), g(2)], 'A página lista também 3, 4 e 6 oz, que não foram cadastrados.'],
];
for (const [handle, name, pesos, nota] of FAM) {
  const url = `https://p-line.com/product/${handle}/`; const h = await baixar(url); await pausa(500);
  const img = ogDe(h); const cores = [...new Set(corDe(h).map(c => c.replace(/^PLM[- ]/, '')))];
  await gravarModelo({ fab: 'p-line', slug: handle, name, nameJa: null, url, urls: [url], sizes: pesos.map(w => ({ weightG: w })), colors: cores.map((c, i) => ({ code: String(i + 1).padStart(2, '0'), name: c, nameJa: null })), galeria: img ? [img] : [], description: '', features: [] });
  const a = path.join(DATA, 'jigs', 'p-line', handle + '.json'); const j = lerJson(a);
  j.description = { ja: '', en: '', pt: `${name}: ${pesos.map(fmt).join(', ')} g, em ${cores.length} cores. ${nota} Dados e foto da página da P-Line.` }; j.discontinued = false; gravarJson(a, j);
}
// logo (arquivo enviado pelo dono do catálogo)
fs.mkdirSync('public/images/manufacturers/p-line', { recursive: true });
fs.copyFileSync(process.argv[2], 'public/images/manufacturers/p-line/logo.png');
const af = path.join(DATA, 'manufacturers', 'p-line.json'); const f = lerJson(af);
Object.assign(f, { logo: '/images/manufacturers/p-line/logo.png', logoBg: 'light', logoSource: 'Arquivo enviado pelo dono do catálogo' }); gravarJson(af, f);
