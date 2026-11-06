// Bliss: páginas simples (feitas à mão); medidas, preços e cores lidos do texto.
import fs from 'node:fs';
import { gravarModelo, gravarFabricante } from './montar.js';
import { texto } from './texto.js';
gravarFabricante({ id: 'bliss', name: 'Bliss', nameJa: 'ブリス', website: 'https://www.blissjig.com/' });
const P = { nutsjig: 'nutsjig/nutsjig.html', nutsjigtg: 'nutsjigtg/nutsjigtg.html', slack: 'slack/slack.html', slacklight: 'slacklight/slacklight.html', nuts_flutter: 'nuts_flutter/nuts_flutter.html.html', tachinaro: 'tachinaro/tachinaro.html' };
const END = s => 'https://www.blissjig.com/photo/' + P[s];
function ler(s) {
  const h = fs.readFileSync(`${process.env.NOVOS_RAW}/bliss--${s}`, 'utf8');
  const L = texto(h, { img: true }).normalize('NFKC').split('\n').map(x => x.trim()).filter(Boolean);
  const plano = L.join(' ').replace(/\s+/g, ' ');
  const cores = new Map();
  for (const m of plano.matchAll(/\[IMG (\S+?)\]\s*(?:NO\.)?\s*([A-Z]{1,4}\d{0,3})\s+([^\[○〇]+?)(?=\s*(?:\[IMG|○|〇|NO\.|MADE IN|エッジの|サイズ|SPEC|M\d\d |$))/g)) {
    if (/logo|main|mqdefault|Snapshot/i.test(m[1]) || cores.has(m[2])) continue;
    cores.set(m[2], { code: m[2], nameJa: m[3].replace(/\s*2022ニューカラー/, '').replace(/\s*\d+g .*$/, '').trim(), image: new URL(m[1], END(s)).href });
  }
  const videos = [...new Set([...h.matchAll(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|watch\?v=))([\w-]{11})/g)].map(m => m[1]))];
  return { L, plano, cores: [...cores.values()], videos, h };
}
const mapa = (plano, re) => Object.fromEntries([...plano.matchAll(re)].map(m => [+m[1], +m[2].replace(/,/g, '')]));
const tam = (mm, preco) => [...new Set([...Object.keys(mm), ...Object.keys(preco)].map(Number))].sort((a, b) => a - b).map(w => ({ weightG: w, lengthMm: mm[w] ?? null, priceJpy: preco[w] ?? null }));
const desc = (L, de, ate) => { const i = L.findIndex(l => de.test(l)); const j = L.findIndex((l, k) => k > i && ate.test(l)); return L.slice(i, j).filter(l => !l.startsWith('[IMG')).join('\n'); };

let d = ler('nutsjig');
await gravarModelo({ fab: 'bliss', slug: 'nuts-jig', name: 'Nuts Jig', nameJa: 'ナッツジグ', url: END('nutsjig'),
  sizes: (() => { const t = []; for (const m of d.plano.matchAll(/(\d+)g (\d+)mm ¥([\d,]+)/g)) t.push({ weightG: +m[1], lengthMm: +m[2], priceJpy: +m[3].replace(/,/g, '') }); return t; })(),
  colors: [...d.plano.matchAll(/NO\.([A-Z]+) (\S+)/g)].filter((m, i, a) => a.findIndex(x => x[1] === m[1]) === i).map(m => ({ code: m[1], nameJa: m[2], image: m[1] === 'PHP' ? new URL('パープルヘッドピンクc.jpg', END('nutsjig')).href : null })),
  description: desc(d.L, /^ナッツジグは断面/, /^サイズ・価格・カラー/), galeria: [new URL('カラー.jpg', END('nutsjig')).href, new URL('main.jpg', END('nutsjig')).href] });

d = ler('nutsjigtg');
await gravarModelo({ fab: 'bliss', slug: 'nuts-jig-tg', name: 'Nuts Jig TG', nameJa: 'ナッツジグTG', url: END('nutsjigtg'),
  sizes: [{ weightG: 40, lengthMm: 57, priceJpy: 1500 }], colors: d.cores, description: desc(d.L, /^スーパーライトジギング/, /^\[IMG s\.c/) });

d = ler('slack');
await gravarModelo({ fab: 'bliss', slug: 'slack', name: 'Slack', nameJa: 'スラック', url: END('slack'),
  sizes: tam(mapa(d.plano.match(/Size&Length.*?Prise/)[0], /(\d+)g (\d+)mm/g), mapa(d.plano.match(/Prise.*?税抜/)[0], /(\d+)g ¥([\d,]+)/g)),
  colors: d.cores, description: desc(d.L, /^近海用ショートタイプ/, /^Size&Length/), videos: d.videos });

d = ler('slacklight');
await gravarModelo({ fab: 'bliss', slug: 'slack-light', name: 'Slack Light', nameJa: 'スラックライト', url: END('slacklight'),
  sizes: [...d.plano.matchAll(/(\d+)g (\d+)mm 税抜価格¥([\d,]+)/g)].map(m => ({ weightG: +m[1], lengthMm: +m[2], priceJpy: +m[3].replace(/,/g, '') })),
  colors: [...d.cores, { code: '21', nameJa: 'パイロット', image: new URL('21.jpg', END('slacklight')).href }], description: desc(d.L, /^現在のライトジギング/, /^カラー$/), features: ['エッジの効いた水切れの良い形状とセンターバランス設計が、小刻みで長いフラッシングフォールを実現'], videos: d.videos });

d = ler('nuts_flutter');
await gravarModelo({ fab: 'bliss', slug: 'nuts-flutter', name: 'Nuts Flutter', nameJa: 'ナッツフラッター', url: END('nuts_flutter'),
  sizes: [...d.plano.matchAll(/(\d+)g (\d+) mm ¥([\d,]+)/g)].map(m => ({ weightG: +m[1], lengthMm: +m[2], priceJpy: +m[3].replace(/,/g, '') })),
  colors: d.cores, description: '水を掴んで少ない力でよく動く！\n深い所でもしっかり動き、初心者にも動きが出しやすい優れたアクション性能\n※フックレス仕様となっております。',
  features: d.L.filter(l => /^[🌊⚖️🎯]/u.test(l)).map(t => { const i = d.L.indexOf(t); return t.replace(/^\S+\s*/, '') + '：' + d.L[i + 1]; }) });

d = ler('tachinaro');
const tc = [];
for (const m of d.plano.matchAll(/\[IMG (\S+?)\] ([A-Z]{1,3}\d{0,2}) ([^○\[]+?) ((?:○ ?)+)/g)) tc.push({ code: m[2], nameJa: m[3].trim(), image: new URL(m[1], END('tachinaro')).href, n: (m[4].match(/○/g) || []).length });
await gravarModelo({ fab: 'bliss', slug: 'tachinaro', name: 'Tachinaro', nameJa: 'タチナロ', url: END('tachinaro'),
  sizes: tam(mapa(d.plano.match(/Size&Length.*?Price/)[0], /(\d+)g (\d+)mm/g), mapa(d.plano.match(/Price.*?税抜/)[0], /(\d+)g ¥([\d,]+)/g)),
  colors: tc.map(({ n, ...c }) => c), // a tabela marca os pesos de cada cor com ○, mas sem as colunas vazias não dá para saber quais
  description: desc(d.L, /^タチナロは瀬戸内海/, /^Size&Length/) });
