// Akami Fishing (ES): Dentex. A página do produto (dentex-2) não tem foto; a foto vem do cadastro irmão "DENTEX" (/producto/dentex/),
// que mostra as mesmas 4 cores. Pesos 30/40/60 g e cores vêm dos atributos da loja (API pública da própria loja).
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';

gravarFabricante({ id: 'akami-fishing', name: 'Akami Fishing', nameJa: null, country: 'ES', website: 'https://akami-fishing.com/',
  summary: 'Marca espanhola de pesca esportiva (Akami Fishing), com aviso legal no próprio site.', history: '' });
const af = path.join(DATA, 'manufacturers', 'akami-fishing.json'); const f = lerJson(af); f.country = 'ES'; f.countrySource = 'declarada'; f.manufacturingCountry = null; gravarJson(af, f);
const IMG = 'https://akami-fishing.com/wp-content/uploads/2023/11/zunzun-1893-1.jpg';
const cores = ['Llisa', 'Mackerel Blue', 'Yellow Fin', 'Comber'];
await gravarModelo({ fab: 'akami-fishing', slug: 'dentex', name: 'Dentex', nameJa: null, url: 'https://akami-fishing.com/producto/dentex-2/', urls: ['https://akami-fishing.com/producto/dentex-2/'],
  sizes: [30, 40, 60].map(w => ({ weightG: w })), colors: cores.map((c, i) => ({ code: String(i + 1).padStart(2, '0'), name: c, nameJa: null })), galeria: [IMG], description: '', features: [] });
const a = path.join(DATA, 'jigs', 'akami-fishing', 'dentex.json'); const j = lerJson(a);
j.description = { ja: '', en: '', pt: 'Dentex: 30, 40 e 60 g, em 4 cores (Llisa, Mackerel Blue, Yellow Fin e Comber). Jig de forma aerodinâmica, olhos 3D e pintura holográfica a laser, com anzol e assist VMC; vendido em blíster individual (pack de 5 unidades). A página do produto não traz foto; a foto vem do cadastro irmão "Dentex" da própria loja.' };
j.discontinued = false; gravarJson(a, j);
