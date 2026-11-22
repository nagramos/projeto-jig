// Daiwa: jigs novos acrescentados em 22/11/2026 (leitura direta das páginas oficiais www.daiwa.com).
// Rodar:  DAIWA_PAGINAS=/pasta/com/<codigo>.html  node ferramentas/novos/daiwa-novos.js   (DRY=1 só mostra)
import fs from 'node:fs';
import path from 'node:path';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';
import { lerPagina } from '../leitores/daiwa.js';
import { gravarModelo } from './montar.js';
const PASTA = process.env.DAIWA_PAGINAS, DRY = !!process.env.DRY;
const itens = [
  ['ir3ru5r', 'saltiga-rough-ride-hiramasa-tune', 'SALTIGA ROUGH RIDE HIRAMASA TUNE'],
  ['70pqn7r', 'saltiga-cradle-artis', 'SALTIGA CRADLE ARTIS'],
  ['80lcrll', 'drift-flicker', 'DRIFT FLICKER'],
  ['f76su50', 'aive-vertical', 'AIVE VERTICAL'],
  ['2cmuk1a', 'aive-stick', 'AIVE STICK'],
  ['5j5777l', 'samurai-metal-beat', 'SAMURAI METAL BEAT'],
  ['c36utz8', 'samurai-dead-beat', 'SAMURAI DEAD BEAT'],
  ['bdqbu6a', 'samurai-tachi-chemi-vibe', 'SAMURAI TACHI CHEMI VIBE'],
  ['4ghgmep', 'samurai-shore-rubber-free', 'SAMURAI SHORE RUBBER FREE'],
  ['uzvycfp', 'mg-little-spin', 'MG LITTLE SPIN'],
  ['k63keze', 'teardrop-spin', 'TEARDROP SPIN'],
  ['5sq1gqp', 'hirametal-z-ii', 'FLAT JUNKIE HIRAMETAL Z II'],
  ['aumx57n', 'hirametal-r', 'FLAT JUNKIE HIRAMETAL R'],
  ['kth66pg', 'moazan-real-steel-tg', 'MOAZAN REAL STEEL TG'],
  ['0w4ilk8', 'moazan-seabass-rodem-r-blade-tg', 'MOAZAN SEABASS RODEM R BLADE TG'],
  ['hi65fyu', 'overdrive', 'OVERDRIVE'],
  ['5ncsx37', 'salmon-rocket', 'SALMON ROCKET'],
  ['lunaf7h', 'akiaji-crusader-w', 'AKIAJI CRUSADER W'],
];
for (const [id, slug, name] of itens) {
  const arq = path.join(DATA, 'jigs/daiwa', slug + '.json');
  if (fs.existsSync(arq)) { console.log('já existe', slug); continue; }
  const url = 'https://www.daiwa.com/jp/product/' + id;
  const d = lerPagina(fs.readFileSync(path.join(PASTA, id + '.html'), 'utf8'));
  console.log(`+ ${slug}: ${d.sizes.map(s => s.weightG + 'g').join('/')} | ${d.colors.length} cores, ${d.colors.filter(c => c.sourceImage).length} com foto`);
  if (DRY) continue;
  const cs = d.colors.map(c => ({ code: c.code, nameJa: c.nameJa, name: c.name, weightsG: c.weightsG, image: c.sourceImage }));
  await gravarModelo({ fab: 'daiwa', slug, name, nameJa: d.nameJa, url, sizes: d.sizes, colors: cs, description: d.description || '', features: d.features.map(f => f.ja), videos: d.videos.map(v => v.youtubeId), galeria: [] });
  const j = lerJson(arq); j.colors.forEach((c, i) => { c.jan = d.colors[i].jan || []; });
  j.source = { ...j.source, reader: 'daiwa', note: 'Página oficial lida em 22/11/2026.' }; gravarJson(arq, j);
}
console.log(DRY ? '(simulação)' : 'ok');
