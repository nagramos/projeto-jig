// Slash (https://slash-fishing.jp/products/...): Smooth Liner SL-277 e Smooth Reactor Light SL-271
// Tabela de spec: uma linha por peso x cor (comprimento, peso, JAN, preço sem imposto).
import { gravarModelo, gravarFabricante } from './montar.js';
import { baixar } from '../lib/comum.js';
import { traduzirCor } from '../lib/cores.js';
const limpar = s => s.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const NOMES = { 'ブルピン': 'Blue Pink', 'イワシグローベリー': 'Sardine Glow Belly', 'カタクチイワシ': 'Anchovy (Katakuchi Iwashi)', 'キビナゴ': 'Kibinago', 'イワシ': 'Sardine', 'シルバー': 'Silver',
  '赤金ゼブラ': 'Red Gold Zebra', 'ゼブラブルーグロー': 'Zebra Blue Glow', 'グリーンゴールドゼブラ': 'Green Gold Zebra', 'グローシルバー': 'Glow Silver' };
const nomeEn = ja => NOMES[ja] || traduzirCor(ja);
gravarFabricante({ id: 'slash', name: 'Slash', nameJa: 'スラッシュ', website: 'https://slash-fishing.jp/' });

const MODELOS = [
  { url: 'https://slash-fishing.jp/products/%e3%82%b9%e3%83%a0%e3%83%bc%e3%82%b9%e3%83%a9%e3%82%a4%e3%83%8a%e3%83%bc%e3%80%80%e3%80%80%e3%80%80%e3%80%80sl-277/', cod: 'SL-277', slug: 'smooth-liner', name: 'Smooth Liner', nameJa: 'スムースライナー' },
  { url: 'https://slash-fishing.jp/products/%e3%82%b9%e3%83%a0%e3%83%bc%e3%82%b9%e3%83%aa%e3%82%a2%e3%82%af%e3%82%bf%e3%83%bc%e3%83%a9%e3%82%a4%e3%83%88%e3%80%80%e3%80%80%e3%80%80sl-271/', cod: 'SL-271', slug: 'smooth-reactor-light', name: 'Smooth Reactor Light', nameJa: 'スムースリアクターライト' },
];
for (const m of MODELOS) {
  const html = await baixar(m.url);
  const tx = limpar(html.slice(html.indexOf('<main') > 0 ? html.indexOf('<main') : 0));
  const re = new RegExp(`${m.cod}\\s+(\\d+)ｍｍ\\s+(\\S+)\\s+(\\d+)ｇ[^￥¥]*?[￥¥]([\\d,]+)`, 'g');
  const linhas = [...tx.matchAll(re)].map(x => ({ mm: +x[1], cor: x[2], g: +x[3], preco: parseInt(x[4].replace(/,/g, ''), 10) }));
  const porPeso = new Map();
  for (const l of linhas) { const s = porPeso.get(l.g) || { weightG: l.g, lengthMm: l.mm, priceJpy: l.preco }; s.priceJpy = Math.min(s.priceJpy, l.preco); porPeso.set(l.g, s); }
  const sizes = [...porPeso.values()].sort((a, b) => a.weightG - b.weightG);
  const cores = [...new Set(linhas.map(l => l.cor))];
  const fotos = [...html.matchAll(/https:\/\/slash-fishing\.jp\/manager\/wp-content\/uploads\/[^"'\s]+?-600(?:-\d)?\.jpg/g)].map(x => x[0]);
  const foto = cor => fotos.find(u => decodeURIComponent(u.split('/').pop()).startsWith(cor + '-600'));
  const colors = cores.map((ja, i) => ({ code: String(i + 1).padStart(2, '0'), nameJa: ja, name: nomeEn(ja), image: foto(ja) || null,
    weightsG: [...new Set(linhas.filter(l => l.cor === ja).map(l => l.g))] }));
  const feat = (tx.match(/FEATURES\s+(.*?)\s+MADE IN CHINA/) || [])[1] || '';
  const outras = [...new Set(fotos)].filter(u => !colors.some(c => c.image === u) && !/SS\.jpg|2026/.test(u));
  await gravarModelo({ fab: 'slash', slug: m.slug, name: m.name, nameJa: m.nameJa, url: m.url, sizes, colors, description: feat, features: [], galeria: outras.slice(0, 4) });
}
