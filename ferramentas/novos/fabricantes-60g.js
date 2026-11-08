// 15 fabricantes japoneses novos (pesquisa de 08/11/2026, foco em jigs até 60 g).
// Os dados de cada modelo foram lidos das páginas oficiais e estão em fabricantes-60g.json
// (pesos, medidas, preços, cores, JAN, fotos). Imagens "RAW/..." são recortes feitos à mão
// (painéis da Gear-Lab, fotos da Marushin sem o fundo preto) e ficam na pasta NOVOS_RAW.
// Uso: NOVOS_RAW=<pasta> node ferramentas/novos/fabricantes-60g.js [arquivo.json]
//      (sem arquivo: fabricantes-60g.json; lote 2: fabricantes-lote2.json)
import fs from 'node:fs';
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';
const RAW = process.env.NOVOS_RAW || '';
const dados = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, process.argv[2] || 'fabricantes-60g.json'), 'utf8'));
const img = u => (u && u.startsWith('RAW/') ? path.join(RAW, u.slice(4)) : u);

for (const f of dados.fabricantes) gravarFabricante(f);
for (const m of dados.modelos) {
  await gravarModelo({ ...m, colors: m.colors.map(c => ({ ...c, image: img(c.image), fonte: c.image?.startsWith('RAW/') ? m.url : undefined })), galeria: (m.galeria || []).map(img) });
  // o que gravarModelo não guarda: série, código do produto por peso e JAN por cor/peso
  const arq = path.join(DATA, 'jigs', m.fab, m.slug + '.json');
  const j = lerJson(arq);
  if (m.series) j.series = m.series;
  j.sizes = j.sizes.map((s, i) => (m.sizes[i]?.productCode ? { ...s, productCode: m.sizes[i].productCode } : s));
  j.colors.forEach((c, i) => {
    const jan = m.colors[i]?.jan;
    if (jan) c.jan = c.weightsG.map(w => jan[w]).filter(Boolean);
  });
  gravarJson(arq, j);
}
