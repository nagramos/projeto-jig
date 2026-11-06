// Araka: lojas Shopify (JSON dos produtos salvos em NOVOS_RAW: araka--v3-20/40/60 e araka--v2).
import fs from 'node:fs';
import { gravarModelo, gravarFabricante } from './montar.js';
import { texto } from './texto.js';
const ler = f => JSON.parse(fs.readFileSync(`${process.env.NOVOS_RAW}/araka--${f}`, 'utf8'));
gravarFabricante({ id: 'araka', name: 'Araka', nameJa: null, website: 'https://araka-official.com/' });
const v2 = ler('v2');
const L = texto(v2.description).split('\n').map(s => s.trim()).filter(Boolean);
const description = L[0] + '\n' + L[1];
// títulos em <h3> viram características
const titulos = [...v2.description.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map(m => texto(m[1]).trim()).filter(Boolean).slice(1);
const corpos = titulos.map(tt => L[L.indexOf(tt) + 1]).filter(Boolean);
const features = titulos.map((tt, i) => tt + '：' + (corpos[i] || ''));
// ver.2.0: cores e pesos pelas variações
const cores = new Map(), tam = new Map();
for (const v of v2.variants) {
  const [peso, cor] = v.title.split(' / ');
  const w = parseFloat(peso);
  const c = cores.get(cor) || { code: String(cores.size + 1).padStart(2, '0'), nameJa: cor, name: cor, weightsG: [], image: w === 20 ? v.featured_image?.src : null };
  c.weightsG.push(w); if (!c.image && v.featured_image) c.image = v.featured_image.src; cores.set(cor, c);
  tam.set(w, { weightG: w, priceJpy: v.price / 100 });
}
await gravarModelo({ fab: 'araka', slug: 'araka-jig-ver-2', name: 'Araka Jig Ver.2.0', url: 'https://araka-official.com/products/araka-jig',
  sizes: [...tam.values()], colors: [...cores.values()], description, features });
// ver.3.0: vendido em kits de 4 cores por peso; a página não lista as cores
const sizes = ['20', '40', '60'].map(w => ({ weightG: +w, priceJpy: ler('v3-' + w).price / 100 }));
const v3 = ler('v3-20');
await gravarModelo({ fab: 'araka', slug: 'araka-jig-ver-3', name: 'Araka Jig Ver.3.0', url: 'https://araka-official.com/products/' + encodeURIComponent(v3.handle),
  urls: ['40', '60'].map(w => 'https://araka-official.com/products/' + encodeURIComponent(ler('v3-' + w).handle)),
  sizes, colors: [], description, features, variants: ['Complete set (4 jigs)'], galeria: v3.images.slice(0, 4).map(u => 'https:' + u) });
