// NS Iscas Artificiais (Santo André, SP): dados lidos do site oficial em 20/11/2026.
// Fonte dos dados: ferramentas/brutos/ns-iscas/modelos.json (modelos de até 60 g, com um acabamento por cor e a foto de um peso médio).
// Rodar com: NODE_USE_ENV_PROXY=1 node ferramentas/novos/ns-iscas.js
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { DATA, PUBLIC, RAIZ, lerJson, gravarJson, baixar } from '../lib/comum.js';
import { gravarModelo } from './montar.js';

const FAB = 'ns-iscas-artificiais';
const SITE = 'https://www.nsiscas.com.br/';
const modelos = lerJson(path.join(RAIZ, 'ferramentas/brutos/ns-iscas/modelos.json'));

// logo
const pastaLogo = path.join(PUBLIC, 'images/manufacturers', FAB);
const logoArq = path.join(pastaLogo, 'logo.png');
if (!fs.existsSync(logoArq)) {
  fs.mkdirSync(pastaLogo, { recursive: true });
  const buf = await baixar(SITE + 'images/ns-logo.png', { binario: true });
  await sharp(buf).resize({ width: 640, withoutEnlargement: true }).png({ compressionLevel: 9 }).toFile(logoArq);
}

const total = modelos.reduce((n, m) => n + m.acabamentos.length, 0);
const todosPesos = modelos.flatMap(m => m.pesos);
const min = Math.min(...todosPesos), max = Math.max(...todosPesos);
const lista = modelos.map(m => m.nome.replace(/\s*\(by:.*\)$/, '')).slice(0, 4).join(', ');

const arqFab = path.join(DATA, 'manufacturers', FAB + '.json');
const velho = lerJson(arqFab) || {};
gravarJson(arqFab, {
  id: FAB, name: 'NS Iscas Artificiais', nameJa: null, country: 'BR', founded: 2000, headquarters: 'Santo André, SP',
  logo: `/images/manufacturers/${FAB}/logo.png`, logoBg: 'light', logoSource: SITE + 'images/ns-logo.png',
  summary: {
    pt: `Fabricante brasileira de jumping jigs de Santo André (SP). O site oficial conta que a marca nasceu em 2000, pelas mãos de Sergio Nakano, e que a fábrica funciona desde 2003. No catálogo da Jigpedia estão ${modelos.length} modelos com pesos de ${min} a ${max} g e ${total} acabamentos com foto. Os jigs mais pesados da linha ficam fora do catálogo, que só traz famílias com versão de até 60 g.`,
    en: `Brazilian maker of jumping jigs based in Santo André (SP). Its official site says the brand started in 2000 under Sergio Nakano and that the factory has run since 2003. Jigpedia lists ${modelos.length} models with weights from ${min} to ${max} g and ${total} finishes with photos. The heavier jigs in the range are left out, because the catalog only includes families with a version up to 60 g.`,
  },
  history: { pt: '' },
  links: { website: SITE, instagram: 'https://www.instagram.com/nsiscas_oficial/' },
  videos: [], countrySource: 'declarada', manufacturingCountry: 'BR',
  summaryType: 'fonte', summarySources: [SITE + 'sobre', SITE + 'produtos'],
  ...(velho.logo ? {} : {}),
});

let n = 0;
for (const m of modelos) {
  n++;
  const nome = m.nome.replace(/\s*\(by:.*\)$/, '');
  const colors = m.acabamentos.map((a, i) => ({
    code: String(i + 1).padStart(3, '0'), nameJa: null, name: a.nome, weightsG: a.pesos, image: a.foto, fonte: a.foto,
  }));
  await gravarModelo({
    fab: FAB, slug: m.slug, name: nome, nameJa: null, url: m.pagina,
    sizes: m.pesos.map(weightG => ({ weightG })),
    colors,
    description: '',
    features: [],
  });
  if (nome !== m.nome) {
    const arq = path.join(DATA, 'jigs', FAB, m.slug + '.json');
    const j = lerJson(arq);
    j.description = { ja: '', pt: `Na página da NS, o modelo aparece como "${m.nome}".` };
    gravarJson(arq, j);
  }
  console.log(`  [${n}/${modelos.length}]`);
}
