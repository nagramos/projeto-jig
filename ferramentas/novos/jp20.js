// JP-20 (resultado do GPT Pro, 16/11/2026): Jackall Good Meal Makiesa Jig (3/5/7/20 g) e Ocean Ruler (Gungun Jig II, SJ, Mini II, Original).
import path from 'node:path';
import { gravarModelo } from './montar.js';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';
const patch = (fab, slug, fn) => { const a = path.join(DATA, 'jigs', fab, slug + '.json'); const j = lerJson(a); fn(j); gravarJson(a, j); };
const BG = 'https://begood-funegg.jackall.co.jp/ge-common/wp-content/uploads/2022/06/MAKIESA_JIG_';
const mk = [['サンサンオレンジ', 'sso'], ['レッドゴールド', 'rg'], ['グリーンゴールド', 'gg'], ['グローエッジストライプ', 'ges']];
await gravarModelo({ fab: 'jackall', slug: 'good-meal-makiesa-jig', name: 'GOOD MEAL MAKIESA JIG', nameJa: 'グッドミール 巻きエサジグ', url: 'https://begood-funegg.jackall.co.jp/item/good/lure-rig/good-meal-makiesa-jig/',
  sizes: [{ weightG: 3, lengthMm: 29, priceJpy: 500 }, { weightG: 5, lengthMm: 38, priceJpy: 500 }, { weightG: 7, lengthMm: 41, priceJpy: 520 }, { weightG: 20, lengthMm: 59, priceJpy: 540 }],
  colors: mk.map(([n, c], i) => ({ code: String(i + 1).padStart(2, '0'), nameJa: n, name: n, image: `${BG}${c}.png`, weightsG: [3, 5, 7, 20] })), galeria: [BG + 'main.jpg'], videos: ['WrB6GniuHmY'],
  description: 'ルアーの操作感・アピール力と、エサの集魚力・喰わせ力を合わせた新コンセプトジグ『グッドミール 巻きエサジグ』。スリムで後方重心のボディ形状は飛距離アップに繋がります。着水と同時に水を掴みヒラヒラとフォールして魚を誘います。イソメ/ゴカイやオキアミ、サバの切り身などを付けて使用でき、堤防や砂浜、河口など様々なエリアに対応します。', features: [] });
patch('jackall', 'good-meal-makiesa-jig', j => { j.images.main = j.images.gallery[0] || j.images.main;
  j.description.pt = 'Jig de metal "com isca": une a ação e o apelo visual de uma isca artificial com o poder de atração e de mordida de uma isca natural (minhoca/gokai, krill, filé de cavala) presa ao anzol. Corpo fino com peso atrás, que voa longe e, ao cair, "segura a água" e desce planando. Os de 3, 5 e 7 g têm o anzol "Ken-tsuki Ryūsen" (não deixa a isca escorregar; bom para kisu e peixes de boca pequena) e o de 20 g tem o anzol grosso "Koiso" para peixes maiores (garoupas, chinu, robalo). Dá para usar com varas de egi, bass e seabass. 3, 5, 7 e 20 g (29, 38, 41 e 59 mm), 4 cores; a foto de cada cor é a oficial do pacote.';
  j.status = 'extracted'; });

// ---------- Ocean Ruler (marca já cadastrada): Gungun Jig SJ e Mini II (dados do JP-20 + fotos oficiais verificadas em oceanruler.jp) ----------
import fs from 'node:fs';
const D = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const OR = 'https://www.oceanruler.jp/or_n/product/lure/';
for (const [key, slug, name, ja, page, dir, pt] of [
  ['Gungun Jig SJ', 'gungun-jig-sj', 'Gungun Jig SJ', 'ガンガンジグ SJ', 'gungunjig_sj/gungunjig_sj.html', 'gungunjig_sj', 'Versão do Gungun Jig desenhada para o shore, um slow jig (queda lenta e ação de "slide") de metal para pesca de costa. 20, 30 e 40 g, 13 cores; as cores キンアジ, UVゴールド, パープル, イワシグリーン, アカキン, ブルピン, ゼブラグロー, イワシブルー, イワシチェリー, UVシルバー, バレンシアゴールド, イカナゴゴールド e ピンクコットンキャンディ. Os códigos JAN trazem o prefixo 4989801.'],
  ['Gungun Jig Mini II', 'gungun-jig-mini-ii', 'Gungun Jig Mini II', 'ガンガンジグ ミニ II', 'gugunjigu_mini2/gungunjigu_mini2.html', 'gugunjigu_mini2', 'Versão micro do Gungun Jig, "o metal jig que pega muito": 3, 5 e 7 g, 7 cores (ブルー, ピンク, ブルピン, アカキン, パープル, UVシルバー e ゼブラグロー), para pesca leve de costa.']]) {
  const cores = Object.entries(D.v[key]); const pesos = [...new Set(cores.flatMap(([, w]) => Object.keys(w).map(Number)))].sort((a, b) => a - b);
  await gravarModelo({ fab: 'ocean-ruler', slug, name, nameJa: ja, url: OR + page, sizes: pesos.map(w => ({ weightG: w })),
    colors: cores.map(([c, w], i) => ({ code: String(i + 1).padStart(2, '0'), nameJa: c, name: c, image: D.img[key]?.[c] || null, weightsG: Object.keys(w).map(Number).sort((a, b) => a - b) })), galeria: [`${OR}${dir}/img/main.jpg`], videos: [], description: '', features: [] });
  patch('ocean-ruler', slug, j => { j.images.main = j.images.gallery[0] || j.images.main;
    for (const c of j.colors) c.jan = Object.entries(D.v[key][c.nameJa] || {}).sort((a, b) => a[0] - b[0]).map(x => x[1]).filter(x => /^\d{13}$/.test(x));
    j.description.pt = pt; j.status = 'extracted'; });
}
