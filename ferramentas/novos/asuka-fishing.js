// Asuka Fishing (Malásia): modelos de jig SEM peso cadastrado (decisão do dono: as páginas oficiais não trazem gramatura em texto
// e os pesos não são inferidos nem lidos das embalagens). Dados e fotos vêm das páginas oficiais https://asukafishing.com/index/prodrec/<id>.
import fs from 'node:fs';
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';

const pasta = new URL('../brutos/asuka/', import.meta.url);
const MODELOS = [[106, 'MJ-01'], [115, 'MJ-08'], [114, 'MJT-17'], [107, 'MJ-15'], [108, 'MJ-16'], [109, 'MJ-17'], [110, 'MJ-18'], [111, 'MJ-19'], [112, 'MJ-20'], [113, 'MJ-21'], [283, 'LF-29'], [284, 'LF-108']];
gravarFabricante({ id: 'asuka-fishing', name: 'Asuka Fishing', nameJa: null, country: 'MY', website: 'https://asukafishing.com/',
  summary: 'Marca malaia de artigos de pesca (fundada em 2010, atende Malásia e Singapura). Os jigs foram cadastrados sem peso: as páginas oficiais não trazem a gramatura em texto. O local de fabricação não é inferido.', history: '' });
{ const a = path.join(DATA, 'manufacturers', 'asuka-fishing.json'); const d = lerJson(a); d.country = 'MY'; d.manufacturingCountry = null; gravarJson(a, d); }
const slugDe = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
for (const [id, codigo] of MODELOS) {
  const h = fs.readFileSync(new URL(`as${id}.html`, pasta), 'utf8');
  const nome = (h.match(/class="prod-img full" alt="([^"|]+?)\s*\|/)?.[1] || `Asuka ${codigo}`).replace(/\s+/g, ' ').trim();
  const corte = h.indexOf('Latest Products');
  const fotos = [...new Set([...h.slice(0, corte).matchAll(/\/mem_module\/library\/prodimg\/([\w]+\.jpg)/g)].map(m => 'https://asukafishing.com/mem_module/library/prodimg/' + m[1]))];
  const cores = (h.match(/SKU: [A-Z0-9-]+\s*(#[^<]+?)\s*(?:<|Category)/)?.[1] || '').split(',').map(s => s.trim()).filter(Boolean);
  const url = `https://asukafishing.com/index/prodrec/${id}`;
  const slug = slugDe(nome.replace(/^Asuka /i, '') || codigo);
  await gravarModelo({ fab: 'asuka-fishing', slug, name: nome.replace(/^Asuka /i, 'Asuka ') , nameJa: null, url, sizes: [], galeria: fotos,
    colors: cores.map(c => ({ code: c.replace('#', ''), name: '', nameJa: null, weightsG: [], image: null, fonte: url })), description: '', features: [] });
  const a = path.join(DATA, 'jigs', 'asuka-fishing', slug + '.json'); const j = lerJson(a);
  j.description = { ja: '', en: '', pt: `Metal jig da Asuka Fishing (código ${codigo}). Peso a cadastrar: a página oficial não informa a gramatura em texto, e os pesos não foram inferidos. Fotos da própria página.` };
  j.discontinued = false; j.productCode = codigo; gravarJson(a, j);
}
