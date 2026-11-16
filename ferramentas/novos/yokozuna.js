// YOKOZUNA RYOSHI (marca distribuída pela Evia, Espanha), a partir do catálogo 2021 em PDF fornecido pelo dono (não há site/loja própria).
// Entram os jigs metálicos; fica de fora o Kabura (cabeça de slow jig com saia/assist, tipo kabura).
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, PUBLIC, RAIZ, lerJson, gravarJson } from '../lib/comum.js';
const FB = 'https://www.facebook.com/YokozunaUK/';
gravarFabricante({ id: 'yokozuna', name: 'Yokozuna Ryoshi', nameJa: null, country: 'ES', website: FB, summary: 'Marca de iscas de pesca distribuída pela empresa espanhola Evia. Não tem site nem loja própria de venda direta: os dados vêm do catálogo 2021 (metal lures). A origem exata da marca não foi confirmada; o país indicado é o do distribuidor.' });
{ const dest = path.join(PUBLIC, 'images/manufacturers/yokozuna/logo.png'); fs.mkdirSync(path.dirname(dest), { recursive: true });
  await sharp(path.join(RAIZ, 'ferramentas/brutos/yokozuna/logo.png')).png().toFile(dest);
  const a = path.join(DATA, 'manufacturers/yokozuna.json'); const d = lerJson(a);
  Object.assign(d, { logo: '/images/manufacturers/yokozuna/logo.png', logoBg: 'dark', logoSource: 'Logo enviado pelo dono (catálogo/marca)', countrySource: 'declarada_sem_prova', manufacturingCountry: null }); gravarJson(a, d); }
const C = p => path.join(RAIZ, 'ferramentas/brutos/yokozuna/cores', p + '.png');
const M = [
  { slug: 'tamen', name: 'Tamen', tam: [[5, 55], [10, 65]], cores: { '1': [5], '2': [5], '3': [5, 10], '5': [5, 10] }, pt: 'Micro jig metálico que imita um peixe pequeno em fuga; serve na vertical e no arremesso. Pesos 5 g (55 mm) e 10 g (65 mm).' },
  { slug: 'kyu', name: 'Kyu', tam: [[12, 54]], cores: { '01': [12], '02': [12], '03': [12], '04': [12], '05': [12] }, pt: 'Jig cast assimétrico de natação muito errática. 12 g, 54 mm, com assist.' },
  { slug: 'suberu', name: 'Suberu', tam: [[20, 60]], cores: { '01': [20], '02': [20], '03': [20], '04': [20], '05': [20] }, pt: 'Jig cast com grande poder de arremesso e uma "cabeleira" muito brilhante no anzol. 20 g, 60 mm.' },
  { slug: 'isshi', name: 'Isshi', tam: [[40, 86]], cores: { '01': [40], '02': [40], '03': [40], '04': [40], '05': [40] }, pt: 'Jig cast em forma de flecha. 40 g, 86 mm.' },
  { slug: 'chispa', name: 'Chispa', tam: [[20, 55], [40, 67]], cores: { '94': [20, 40], '941': [20, 40], '945': [20, 40], '982': [20, 40] }, pt: 'Jig de corpo largo e assimétrico, com assist duplo na frente. Serve para slow jig e arremesso. 20 g (55 mm) e 40 g (67 mm).' },
  { slug: 'shoto', name: 'Shoto', tam: [[28, 60], [40, 70], [60, 80]], cores: { '01': [28, 40], '02': [28, 40, 60], '03': [28, 40], '04': [28, 40, 60], '05': [28, 40, 60], '06': [60], '07': [60] }, pt: 'Jig cast pequeno, pesado e pescador. 28 g (60 mm), 40 g (70 mm) e 60 g (80 mm).' },
  { slug: 'caster', name: 'Caster', tam: [[28, 50], [40, 60]], cores: { '02': [28, 40], '11': [28, 40], '12': [28, 40], '17': [28, 40], '19': [28, 40] }, pt: 'Jig cast já armado com assist e anzol triplo. 28 g (50 mm) e 40 g (60 mm).' },
  { slug: 'buki', name: 'Buki', tam: [[30, 62], [60, 100]], cores: { '01': [30, 60], '02': [30, 60], '03': [30, 60], '04': [30, 60], '05': [30, 60] }, pt: 'Jig afiado, de natação muito rápida. 30 g (62 mm) e 60 g (100 mm).' },
];
for (const m of M) {
  await gravarModelo({ fab: 'yokozuna', slug: m.slug, name: m.name, nameJa: null, url: FB, urls: [], sizes: m.tam.map(([w, l]) => ({ weightG: w, lengthMm: l })),
    colors: Object.entries(m.cores).map(([c, w]) => ({ code: c, nameJa: null, name: 'Cor ' + c, image: C(m.slug + '-' + c), weightsG: w })), galeria: [], videos: [], description: '', features: [] });
  const a = path.join(DATA, 'jigs/yokozuna', m.slug + '.json'); const j = lerJson(a);
  j.description.pt = m.pt + ' Dados e fotos do catálogo 2021 da Evia (a marca não tem site próprio); as cores são identificadas só pelo código do catálogo.'; j.status = 'extracted'; gravarJson(a, j);
}
