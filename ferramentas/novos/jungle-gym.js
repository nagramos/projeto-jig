// Jungle Gym: Pachapy, Pachapy Kiba Tune, Flick Jig e Jupiter (+ códigos J260–J262 na Jaco-Ichi).
// Fontes: catálogo NEW ITEM INFORMATION vol.005 (PDF, Pachapy e Kiba Tune) e as páginas da Sasame
// (distribuidora, para Flick Jig e Jupiter). O site oficial só tem página da Jaco-Ichi.
// As fotos de cada cor foram recortadas do PDF e das tabelas de cores da Sasame e ficam em NOVOS_RAW:
//   pachapy-<cor>.png, kiba-<cor>.png, kiba-g1.png, flick-<cor>.png, flick-g1/g2.jpg, jupiter-<cor>.png, jupiter-g1..g3.jpg
// Uso: NOVOS_RAW=<pasta> node ferramentas/novos/jungle-gym.js
import path from 'node:path';
import { gravarModelo } from './montar.js';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';
const RAW = process.env.NOVOS_RAW;
const r = n => path.join(RAW, n);
const PDF = 'https://junglegym-world.net/wp-content/uploads/2018/01/005.pdf';
const FAB = 'jungle-gym';

// acrescenta o código do produto (J250…) em cada peso e os JAN (4941430 + 6 dígitos) em cada cor
function completar(slug, codigos, jans = {}) {
  const arq = path.join(DATA, 'jigs', FAB, slug + '.json');
  const j = lerJson(arq);
  j.sizes = j.sizes.map(s => ({ ...s, productCode: codigos[s.weightG] ?? s.productCode ?? null }));
  for (const c of j.colors) if (jans[c.code]) c.jan = c.weightsG.map(w => jans[c.code][w]).filter(Boolean).map(n => '4941430' + n);
  gravarJson(arq, j);
}

// ───────── Pachapy ─────────
{
  const pesos = [5, 7, 10, 15, 20, 30, 40];
  const preco = { 5: 560, 7: 560, 10: 580, 15: 610, 20: 680, 30: 710, 40: 740 };
  const cod = { 5: 'J250', 7: 'J251', 10: 'J252', 15: 'J253', 20: 'J254', 30: 'J255', 40: 'J256' };
  const cores = [['18', 'ピンク'], ['19', 'コットンシルバー'], ['20', 'シラスグロー'], ['21', 'イワシオレンジ'], ['22', 'レッドゴールド'], ['23', 'てんとうベリー'], ['24', 'ゼブラグロー'], ['25', 'フルシルバー']];
  const so = { '20': [5, 7, 10, 15], '23': [5, 7, 10, 15], '24': [20, 30, 40], '25': [20, 30, 40] };
  // tabela do catálogo: código JAN (6 últimos dígitos) por cor e peso
  const jan = {
    '18': [204094, 204155, 204216, 204278, 204339, 204391, 204452], '19': [204100, 204162, 204223, 204285, 204346, 204407, 204469],
    '20': [204117, 204179, 204230, 204292], '21': [204124, 204186, 204247, 204308, 204353, 204414, 204476],
    '22': [204131, 204193, 204254, 204315, 204360, 204421, 204483], '23': [204148, 204209, 204261, 204322],
    '24': [, , , , 204377, 204438, 204490], '25': [, , , , 204384, 204445, 204506],
  };
  const jans = Object.fromEntries(Object.entries(jan).map(([c, l]) => [c, Object.fromEntries(pesos.map((w, i) => [w, l[i]]).filter(([, n]) => n))]));
  await gravarModelo({ fab: FAB, slug: 'pachapy', name: 'Pachapy', nameJa: 'パチャピー', url: PDF,
    sizes: pesos.map(w => ({ weightG: w, priceJpy: preco[w] })),
    colors: cores.map(([c, ja]) => ({ code: c, nameJa: ja, image: r(`pachapy-${c}.png`), fonte: PDF, weightsG: so[c] || pesos })),
    description: 'スイミング特化型ジグ「パチャピー」\nShore casting jig — THE JIG VIBRATION & WAVE',
    features: ['※#20、#23は5g〜15gのみ、#24・25は20〜40gのみ', '価格は希望小売価格（税抜）'] });
  completar('pachapy', cod, jans);
}
// ───────── Pachapy Kiba Tune ─────────
{
  const pesos = [20, 30, 40];
  const cores = [['63', '太刀魚パープルチャート'], ['64', 'サゴシBPイワシ'], ['65', 'サゴシRGゼブラ'], ['66', 'サゴシGGグロー']];
  const jan = { '63': [205466, 205503, 205541], '64': [205473, 205510, 205558], '65': [205480, 205527, 205565], '66': [205497, 205534, 205572] };
  await gravarModelo({ fab: FAB, slug: 'pachapy-kiba-tune', name: 'Pachapy Kiba Tune', nameJa: 'パチャピー牙チューン', url: PDF,
    sizes: [{ weightG: 20, priceJpy: 680 }, { weightG: 30, priceJpy: 710 }, { weightG: 40, priceJpy: 740 }],
    colors: cores.map(([c, ja]) => ({ code: c, nameJa: ja, image: r(`kiba-${c}.png`), fonte: PDF })),
    description: 'スイミング特化型ジグ「パチャピー」に、太刀魚・サゴシ狙いに最適な牙チューン追加。',
    features: ['鋭利な牙でも安心なナイロンコートワイヤー採用', 'リアフック装着でショートバイトもしっかり掛けられる', '価格は希望小売価格（税抜）'],
    galeria: [r('kiba-g1.png')] });
  completar('pachapy-kiba-tune', { 20: 'J257', 30: 'J258', 40: 'J259' },
    Object.fromEntries(Object.entries(jan).map(([c, l]) => [c, Object.fromEntries(pesos.map((w, i) => [w, l[i]]))])));
}
// ───────── Flick Jig ─────────
{
  const U = 'https://www.sasame.net/junglegym_item/16620/';
  const cores = [['92', 'タチウオPG'], ['93', 'オールラウンドシルバー'], ['94', '超ブルピン'], ['95', 'GGイワシ'], ['96', 'RGイワシ']];
  await gravarModelo({ fab: FAB, slug: 'flick-jig', name: 'Flick Jig', nameJa: 'フリックジグ', url: U,
    sizes: [{ weightG: 30 }, { weightG: 40 }],
    colors: cores.map(([c, ja]) => ({ code: c, nameJa: ja, image: r(`flick-${c}.png`), fonte: 'https://www.sasame.net/wp-content/uploads/2020/09/445c6e17b3ac3d1d3eedaafa1f472df3.png' })),
    description: 'タチウオ専用キャスティングジグ\nFLICK ACTION FOR SABER FISH',
    features: ['ラインアイにはスイベルを使用しライントラブルを軽減', '後方重心で小粒ながらぶっ飛び！', '耐久力の高いワイヤーでしっかりガード', '専用アシストでバラシ軽減', 'デイゲームに有効！'],
    galeria: [r('flick-g1.jpg'), r('flick-g2.jpg')] });
  completar('flick-jig', { 30: 'J263', 40: 'J264' });
}
// ───────── Jupiter ─────────
{
  const U = 'https://www.sasame.net/junglegym_item/16622/';
  const cores = [['22', 'レッドゴールド'], ['70', 'アミエビシルバー'], ['85', 'ちりめんゴールド'], ['86', 'プランクトンスポット'], ['97', 'ブルピンイワシ'], ['98', 'ナイトゲームブラック']];
  await gravarModelo({ fab: FAB, slug: 'jupiter', name: 'Jupiter', nameJa: 'ジュピター', url: U,
    sizes: [{ weightG: 3 }, { weightG: 5 }, { weightG: 7 }],
    colors: cores.map(([c, ja]) => ({ code: c, nameJa: ja, image: r(`jupiter-${c}.png`), fonte: 'https://www.sasame.net/wp-content/uploads/2020/09/214d1bf198383e3529ff0e03804ad01c.png' })),
    description: 'ライトゲーム専用ジグ。ヒラヒラ スローフォールで喰ってくる！\nターゲット：アジ・メバル・メッキ・カマス他',
    features: ['アシストフック フロントに2本付', 'リトリーブ時は細かくお尻を振るアクション', 'フォール時は細かくヒラヒラと左右に木の葉のように落ちる', '#85 グロー塗装、#86・#98 グロースポット塗装'],
    galeria: [r('jupiter-g1.jpg'), r('jupiter-g2.jpg'), r('jupiter-g3.jpg')] });
  completar('jupiter', { 3: 'J265', 5: 'J266', 7: 'J267' });
}
// ───────── Jaco-Ichi: só os códigos do produto (o resto já está atualizado) ─────────
completar('jaco-ichi', { 1: 'J260', 1.5: 'J261', 2: 'J262' });
