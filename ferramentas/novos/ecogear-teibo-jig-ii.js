// Ecogear Teibo Jig II: completa o modelo já existente com cores, fotos e descrição da página oficial
import { gravarModelo } from './montar.js';
import { baixar, lerJson, DATA } from '../lib/comum.js';
import { traduzirCor } from '../lib/cores.js';
import path from 'node:path';
const URL = 'https://ecogear.jp/ecogear/teibo_jig_2/';
const arq = path.join(DATA, 'jigs/ecogear/teibo-jig-ii.json');
const velho = lerJson(arq);
const html = await baixar(URL);
const tx = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ').replace(/&#8211;/g, '–').replace(/\s+/g, ' ');
const fotos = Object.fromEntries([...html.matchAll(/uploads\/2020\/11\/(TJ_(\d+))-300x150\.jpg/g)].map(m => [m[2], `https://ecogear.jp/wp/wp-content/uploads/2020/11/${m[1]}.jpg`]));
const NOMES = { '生イワシ': 'Raw Sardine', 'ブルー生イワシ': 'Blue Raw Sardine', 'パープル生イワシ': 'Purple Raw Sardine', 'グリーン生イワシ': 'Green Raw Sardine', 'ピンク生イワシ': 'Pink Raw Sardine',
  'アカキン生イワシ': 'Red-Gold Raw Sardine', 'キビナゴ': 'Kibinago', 'コットンキャンディー': 'Cotton Candy', 'グロウストライプシルバー': 'Glow Stripe Silver' };
const colors = [...tx.matchAll(/TJ(\d{3}) (\S+) ([✓–]) ([✓–])/g)].map(m => ({ code: 'TJ' + m[1], nameJa: m[2], name: NOMES[m[2]] || traduzirCor(m[2]),
  image: fotos[m[1]] || null, weightsG: [m[3] === '✓' && 14, m[4] === '✓' && 20].filter(Boolean) }));
const desc = (tx.match(/堤防からのキャスティング[\s\S]*?本格仕様です。/) || [''])[0];
await gravarModelo({ fab: 'ecogear', slug: 'teibo-jig-ii', name: velho.name, nameJa: '堤防ジグⅡ', url: URL,
  sizes: velho.sizes, colors, description: desc || velho.description.ja, features: [], galeria: [] });
const j = lerJson(arq); j.status = velho.status; j.source = { ...velho.source, fetchedAt: j.source.fetchedAt }; j.series = velho.series; j.addedAt = velho.addedAt;
import { gravarJson } from '../lib/comum.js'; gravarJson(arq, j);
