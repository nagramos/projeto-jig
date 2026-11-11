// Híbridos aprovados pelo dono (entram quando o fabricante chama de jig): Seika Sea Rock Jig e Sakura Slider Sepia Madai Jig.
import path from 'node:path';
import { gravarModelo } from './montar.js';
import { DATA, baixar, lerJson, gravarJson } from '../lib/comum.js';
const fmt = w => String(w).replace('.', ',');
const FAM = [
  { fab: 'seika', slug: 'sea-rock-jig', name: 'Sea Rock Jig', url: 'https://www.tubertini.it/en/catalogo/prodotto/seika-sea-rock-jig-id1175/', tipo: 'tub',
    sizes: [{ weightG: 7, lengthMm: 35 }, { weightG: 14, lengthMm: 45 }, { weightG: 25, lengthMm: 60 }, { weightG: 40, lengthMm: 75 }, { weightG: 60, lengthMm: 85 }], extra: ' Os tamanhos de 75 g em diante não foram cadastrados.' },
  { fab: 'sakura', slug: 'slider-sepia-madai-jig', name: 'Slider Sepia Madai Jig', url: 'https://www.sakura-fishing.com/leurre/metal-jigs-slider-sepia-madai-jig/', tipo: 'og',
    sizes: [{ weightG: 45 }], extra: ' É um slider madai jig (os outros tamanhos, de 65 a 105 g, não foram cadastrados).' },
];
for (const f of FAM) {
  const h = await baixar(f.url);
  let img = null;
  if (f.tipo === 'tub') { const m = h.match(/\/media\/__sized__\/images\/[^"']*Sea-Rock[^"']*\.jpg/i) || h.match(/\/media\/__sized__\/images\/[^"']+\.jpg/); img = m ? new URL(m[0], 'https://www.tubertini.it/').href : null; }
  else { const o = h.match(/og:image['"] content=['"]([^'"]+)['"]/i); img = o ? o[1] : null; }
  if (!img) { console.log('   ! sem foto ' + f.slug); continue; }
  await gravarModelo({ fab: f.fab, slug: f.slug, name: f.name, nameJa: null, url: f.url, urls: [f.url], sizes: f.sizes, colors: [], galeria: [img], description: '', features: [] });
  const a = path.join(DATA, 'jigs', f.fab, f.slug + '.json'); const j = lerJson(a);
  j.description = { ja: '', en: '', pt: `${f.name}: ${f.sizes.map(s => fmt(s.weightG)).join(', ')} g. Dados e foto da página ${f.fab === 'seika' ? 'da Tubertini' : 'da Sakura Fishing'}; as cores não foram cadastradas.${f.sizes.some(s => s.lengthMm) ? ' Comprimentos conforme a tabela da página.' : ''}${f.extra}` };
  j.discontinued = false; gravarJson(a, j);
}
