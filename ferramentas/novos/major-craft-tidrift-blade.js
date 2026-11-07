// Major Craft Tidrift Blade (categoria Surf): https://www.majorcraft.co.jp/lure/trb/
// Lê a página oficial com o leitor da Major Craft e grava o modelo.
import { lerPagina, traduzirCor } from '../leitores/major-craft.js';
import { gravarModelo } from './montar.js';
import { baixar, lerJson, gravarJson, DATA } from '../lib/comum.js';
import path from 'node:path';
// cores são todas ケイムラ (UV); o código da página repete o 3, então numeramos pela ordem
const nomeEn = ja => { const base = ja.replace(/\s*[（(]ケイムラ[）)]\s*/, '').trim(); const t = base === 'ボラコノシロ' ? 'Mullet Konoshiro' : traduzirCor(base); return t + ' (UV)'; };
const URL = 'https://www.majorcraft.co.jp/lure/trb/';
const p = lerPagina(await baixar(URL));
await gravarModelo({ fab: 'major-craft', slug: 'tidrift-blade', name: 'Tidrift Blade', nameJa: p.nameJa, url: URL,
  sizes: p.sizes, colors: p.colors.map((c, i) => ({ code: String(i + 1).padStart(2, '0'), nameJa: c.nameJa.replace(/[（）]/g, m => (m === '（' ? '(' : ')')), name: nomeEn(c.nameJa), image: c.sourceImage, weightsG: c.weightsG, isNew: c.isNew, tags: [] })),
  description: p.description, features: p.features.map(f => f.ja), videos: p.videos.map(v => v.youtubeId), discontinued: p.discontinued });
const arq = path.join(DATA, 'jigs/major-craft/tidrift-blade.json');
const j = lerJson(arq); j.series = 'Tidrift'; gravarJson(arq, j);
