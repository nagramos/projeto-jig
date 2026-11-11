// Kojima Craft (Hokkaido): artesanal. Só há o nome do modelo e as fotos (embalagem e etiqueta, enviadas pelo dono) + a foto oficial da loja.
// g01 e g02 já estão no repositório (fotos do dono); g03 = foto oficial da loja, baixada ao rodar:  node ferramentas/novos/kojima-craft.js
// Pesos: os números do nome na embalagem e na loja (KABUKI METAL 40W / 50); a loja não traz ficha de peso.
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';

gravarFabricante({ id: 'kojima-craft', name: 'Kojima Craft', nameJa: 'コジマクラフト', country: 'JP', website: 'https://kojimacraft.thebase.in/',
  summary: 'Marca artesanal japonesa de iscas para truta e salmão (Hokkaido). A loja online vende só para o Japão, em lotes que esgotam rápido; o metal jig é o Kabuki Metal.', history: '' });
const m = path.join(DATA, 'manufacturers', 'kojima-craft.json'); const d = lerJson(m);
Object.assign(d, { country: 'JP', countrySource: 'declarada', links: { website: 'https://kojimacraft.thebase.in/' } }); gravarJson(m, d);
const URL = 'https://kojimacraft.thebase.in/items/80206498';
await gravarModelo({ fab: 'kojima-craft', slug: 'kabuki-metal', name: 'Kabuki Metal', nameJa: 'KABUKI METAL', url: URL,
  sizes: [{ weightG: 40 }, { weightG: 50 }], colors: [], description: '', features: [],
  galeria: ['local-g01', 'local-g02', 'https://baseec-img-mng.akamaized.net/images/item/origin/85c530673b31b59131e20482698a3a85.jpg'] });
const a = path.join(DATA, 'jigs', 'kojima-craft', 'kabuki-metal.json'); const j = lerJson(a);
j.description.pt = 'Metal jig artesanal da Kojima Craft (Hokkaido). A loja vende versões numeradas (a da página é a "40W", Black Shell; a embalagem fotografada é a "KABUKI METAL 50"); os pesos 40 e 50 g seguem os números do nome e não estão em uma ficha. Venda só no Japão, em lotes que esgotam.';
gravarJson(a, j);
