// Waterland: Spin Sonic (https://www.waterland1984.com/スピンソニック) — página Wix: as informações estão em imagens
// (tabela de pesos/medidas/preço e fotos legendadas de cada cor), lidas e conferidas à mão.
// Há duas linhas de cores na página: o Spin Sonic (IMG_0988–0997) e o "原点回帰モデル" (IMG_1105–1117).
import { gravarModelo, gravarFabricante } from './montar.js';
import { baixar } from '../lib/comum.js';
const URL = 'https://www.waterland1984.com/%E3%82%B9%E3%83%94%E3%83%B3%E3%82%BD%E3%83%8B%E3%83%83%E3%82%AF';
const html = await baixar(URL);
const id = {}; for (const m of html.matchAll(/static\.wixstatic\.com\/media\/(e28a04_[0-9a-f]+~mv2\.png)\/v1\/[^"]+?\/(IMG_\d+_PNG\.png)/g)) id[m[2]] = `https://static.wixstatic.com/media/${m[1]}`;
const spec = html.match(/media\/(e28a04_[0-9a-f]+~mv2\.png)\/v1\/[^"]+?\/Photoroom_20260827_105503_PNG\.png/);
const NOMES = { 'パープルシルバー': 'Purple Silver', 'ドチャート': 'Do-Chartreuse', 'グリーンゴールド': 'Green Gold', 'ゴールド': 'Gold', 'ブルーシルバー': 'Blue Silver', 'オレンジゴールド': 'Orange Gold', 'アルミ': 'Aluminum',
  'レッドゴールド': 'Red Gold', 'ブラックゴールド': 'Black Gold', 'シルバー': 'Silver', 'チャートシルバー': 'Chartreuse Silver', 'ブラック': 'Black', 'パープルゴールド': 'Purple Gold', 'ピンクシルバー': 'Pink Silver', 'レッドヘッドゴールド': 'Red Head Gold' };
const linha1 = [['0988', 'パープルシルバー'], ['0989', 'ドチャート'], ['0990', 'グリーンゴールド'], ['0991', 'ゴールド'], ['0992', 'ブルーシルバー'], ['0993', 'オレンジゴールド'], ['0994', 'アルミ'], ['0995', 'レッドゴールド'], ['0996', 'ブラックゴールド'], ['0997', 'シルバー']];
const linha2 = [['1105', 'チャートシルバー'], ['1106', 'ゴールド'], ['1107', 'ブラック'], ['1108', 'パープルゴールド'], ['1109', 'アルミ'], ['1110', 'レッドゴールド'], ['1111', 'グリーンゴールド'], ['1112', 'ブルーシルバー'], ['1113', 'シルバー'], ['1114', 'ドチャート'], ['1115', 'ピンクシルバー'], ['1116', 'ブラックゴールド'], ['1117', 'レッドヘッドゴールド']];
const cores = l => l.map(([n, ja], i) => ({ code: String(i + 1).padStart(2, '0'), nameJa: ja, name: NOMES[ja], image: id[`IMG_${n}_PNG.png`] }));
// tabela da página: 重さ / 長さ / 針 / 価格
const sizes = [[6.5, 35, 900], [10, 40, 900], [14, 40, 950], [18, 45, 950]].map(([weightG, lengthMm, priceJpy]) => ({ weightG, lengthMm, priceJpy }));
gravarFabricante({ id: 'waterland', name: 'Waterland', nameJa: 'ウォーターランド', website: 'https://www.waterland1984.com/' });
const desc = '販売数400万個突破！国内ルアー売り上げ数1位獲得！\nメタルボディならではの圧倒的な飛距離とサーチ能力。抜群のアピール力で様々な魚種を釣り上げたウォーターランドを代表するルアー。';
const extra = [spec && `https://static.wixstatic.com/media/${spec[1]}`].filter(Boolean);
await gravarModelo({ fab: 'waterland', slug: 'spin-sonic', name: 'Spin Sonic', nameJa: 'スピンソニック', url: URL, sizes, colors: cores(linha1), description: desc, features: [], galeria: extra });
await gravarModelo({ fab: 'waterland', slug: 'spin-sonic-genten-kaiki', name: 'Spin Sonic Genten Kaiki', nameJa: 'スピンソニック 原点回帰モデル', url: URL, sizes, colors: cores(linha2), description: desc, features: [], galeria: [] });
