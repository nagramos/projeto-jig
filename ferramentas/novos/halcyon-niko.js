// Halcyon System e Niko Design Office (nov/2026), guiado pelos CSVs do dono (cores_e_imagens, variantes_ate_60g, modelos).
// Entra: SpinLeaf, Shadknife FAT II, Shadknife SLIM II (Halcyon); Mamesaya Jig, Niko Vib, Niko Vib Chinu Limited (Niko Design Office, marca listada no site da Halcyon).
// Fora: "N"Shico 77 e 96 (iscas vibratórias de plástico com nadadeira, tipo "REVISAR" na lista) e os pesos acima de 60 g do Mamesaya.
// Pesos por cor não confirmados pela página: cada cor vale para todos os pesos do modelo. Rodar: node ferramentas/novos/halcyon-niko.js <cores.csv> <variantes.csv>
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, PUBLIC, RAIZ, lerJson, gravarJson } from '../lib/comum.js';
const B = path.join(RAIZ, 'ferramentas/brutos/halcyon') + '/';
const [coresCsv, varCsv] = process.argv.slice(2);
function csv(f) { const t = fs.readFileSync(f, 'utf8').replace(/^﻿/, ''); const rows = []; let row = [], cur = '', q = false;
  for (let i = 0; i < t.length; i++) { const ch = t[i];
    if (q) { if (ch === '"') { if (t[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += ch; }
    else if (ch === '"') q = true; else if (ch === ',') { row.push(cur); cur = ''; } else if (ch === '\n' || ch === '\r') { if (ch === '\r' && t[i + 1] === '\n') i++; row.push(cur); if (row.some(x => x)) rows.push(row); row = []; cur = ''; } else cur += ch; }
  if (cur || row.length) { row.push(cur); rows.push(row); }
  const [h, ...r] = rows; return r.map(x => Object.fromEntries(h.map((k, i) => [k, x[i] ?? '']))); }
const cores = csv(coresCsv), vars = csv(varCsv);
const patch = (fab, slug, fn) => { const a = path.join(DATA, 'jigs', fab, slug + '.json'); const j = lerJson(a); fn(j); gravarJson(a, j); };

// ---------- fabricantes ----------
gravarFabricante({ id: 'halcyon-system', name: 'Halcyon System', nameJa: 'ハルシオンシステム', country: 'JP', website: 'https://halcyon.jp/',
  summary: 'Fabricante japonês de iscas e acessórios de pesca (marca HAL), conhecido pelas iscas de bass, trutas e saltwater como Shadknife e SpinLeaf. Em seu site também apresenta os produtos da Niko Design Office.' });
gravarFabricante({ id: 'niko-design-office', name: 'Niko Design Office', nameJa: 'ニコデザインオフィス', country: 'JP', website: 'https://halcyon.jp/products/products_list_m.php?ca_1_id=3&e=',
  summary: 'Marca japonesa de iscas desenhadas por Niko, comercializada e apresentada no site da Halcyon System. Aqui entram o Mamesaya Jig e o Niko Vib.' });
for (const [id, arq, w, bg, src, crop] of [['halcyon-system', 'hal-logo-cor.gif', 400, 'light', 'https://halcyon.jp/image/top_imgtop_s.gif', null], ['niko-design-office', 'products_1_301.jpg', 600, 'light', 'Foto oficial do Mamesaya Jig (logo NIKO)', { left: 500, top: 12, width: 215, height: 52 }]]) {
  const dest = path.join(PUBLIC, `images/manufacturers/${id}/logo.png`); fs.mkdirSync(path.dirname(dest), { recursive: true });
  let s = sharp(B + arq); if (crop) s = s.extract(crop); else s = s.trim();
  await s.resize({ width: w, withoutEnlargement: false }).png().toFile(dest);
  const a = path.join(DATA, 'manufacturers', id + '.json'); const d = lerJson(a);
  Object.assign(d, { logo: `/images/manufacturers/${id}/logo.png`, logoBg: bg, logoSource: src, countrySource: 'declarada', manufacturingCountry: null }); gravarJson(a, d); }
patch0('manufacturers', 'niko-design-office', d => { d.parent = 'halcyon-system'; });
function patch0(dir, id, fn) { const a = path.join(DATA, dir, id + '.json'); const d = lerJson(a); fn(d); gravarJson(a, d); }

// ---------- modelos ----------
const modelos = [
  { id: 'HAL-SPINLEAF', fab: 'halcyon-system', slug: 'spinleaf', name: 'SpinLeaf', nameJa: 'スピンリーフ', galeria: ['products_1_432'], pro: 432, ca: 54,
    ja: '左右非対称でセンターバランスのボディー形状が、不規則なフォールアクションを起こし、リアクションバイトを誘発。細身で葉っぱのような薄いボディーは、ただ巻きでもスピンやウォブリングなど不規則アクションを起こします。ジャークでは、抵抗の少ない形状で移動距離の大きなダートをさせる事が可能。フォール時のアクションは、クルクル回転するスピンフォールと、ヒラヒラ揺れながら沈むスライドフォールの2種類のアクションが、ランダムに発生し魚を誘います。ターゲットは、海アメマスや海サクラマスはもちろん、イナダ、サワラなどの青物、シーバスやヒラメなど多種に対応。',
    pt: 'Metal jig de casting para a costa, com corpo fino e achatado como uma folha, assimétrico e de balanço no centro. Isso causa ações irregulares: na recolhida simples gira e balança (wobbling); no jerk dá "darts" longos com pouca resistência; na queda alterna o giro (spin fall) e o balanço lateral (slide fall) de forma aleatória, provocando ataques de reação. Alvos: amemasu e sakuramasu do mar, inada, sawara, robalo (seabass) e linguado. Vem sem anzol (hook less). As cores de Hokkaido (H-1, H-2, H-3) são edição limitada na mesma página.' },
  { id: 'HAL-SHAD-FAT2', fab: 'halcyon-system', slug: 'shadknife-fat-ii', name: 'Shadknife FAT II', nameJa: 'シャッドナイフ ファットⅡ', galeria: ['products_2_291'], pro: 291, ca: 48,
    ja: '楽しい小物釣りをエンジョイしよう！シャッドナイフ・ファットⅡ は ３.５ｇ・５ｇ・７ｇ の３タイプ。左右非対称のボディー形状。片面に山型のデッパリがあり、水流を受けて魅惑的なアクションを演出。メバル・カサゴなどの根魚から、アジ・カマス・メッキなどの小型回遊魚まで、何でも釣れちゃうメタルジグです。',
    pt: 'Micro metal jig de corpo largo e assimétrico, com um ressalto em forma de montanha em um dos lados: ao receber a água, gera uma ação sedutora de dart e deslocamento irregular. Para a pesca leve de costa (light shore jigging): peixes de pedra como mebaru e kasago e pequenos migradores como aji, kamasu e mekki. Três pesos: 3,5, 5 e 7 g, com anzol Cultiva STBL-36 #16.' },
  { id: 'HAL-SHAD-SLIM2', fab: 'halcyon-system', slug: 'shadknife-slim-ii', name: 'Shadknife SLIM II', nameJa: 'シャッドナイフ スリムⅡ', galeria: ['products_1_306', 'products_2_306'], pro: 306, ca: 48,
    ja: 'アジ、メバル、カサゴ・・・何でも釣れるメタルジグ!!シャッドナイフ・スリムⅡ は ３.５ｇ・５ｇ・７ｇ の３タイプをラインナップ。左右非対称のボディー形状。片面に山型のデッパリがあり、水流を受けて魅惑的なアクションを演出。メバル・カサゴなどの根魚から、アジ・カマス・メッキなどの小型回遊魚まで、何でも釣れちゃうメタルジグです。',
    pt: 'Versão estreita do Shadknife (corpo mais fino que o FAT II), assimétrica, com o ressalto lateral em forma de montanha que reage ao fluxo da água. Micro metal jig para aji, mebaru, kasago, kamasu e mekki na pesca leve de costa. Três pesos: 3,5, 5 e 7 g, com anzol Cultiva STBL-36 #16.' },
  { id: 'NIKO-MAMESAYA', fab: 'niko-design-office', slug: 'mamesaya-jig', name: 'Mamesaya Jig', nameJa: '豆さやジグ', galeria: ['products_1_301'], pro: 301, ca: 49, videos: ['Tsr-Fd_zMw0', 'OCLIfJNpx18'],
    ja: '上下非対称なボディーで、バランスを分散させたセンターバランス設計により、イレギュラーなアクションを発生しやすい豆莢形状のジギング用メタルジグ。ジャーク時の引き重りを軽減させるシャープなヘッド形状。ワイドなフラットサイドが、フラッシングアピールを生み出します。バーチカルのジャークでは、ヒラ打ちダートアクション。横及び斜め引きでは、ロール＆ウォブリングのミノーアクションで、弱ったベイトを演出。スローなジャークやリトリーブでは、豆の莢のような形状が水の抵抗を受けて細やかな揺らぎアクションを起こし、スレた魚には抜群に威力を発揮。タチウオからマダイ、ブリ他青物など多彩な魚種に効果があります。',
    pt: 'Metal jig de jigging em forma de vagem de feijão ("mamesaya"): corpo assimétrico entre cima e baixo e balanço distribuído no centro, que gera ações irregulares. A cabeça afilada reduz o peso ao jerkar e o lado plano e largo dá bastante flashing. Em jerks verticais faz darts planos; puxado de lado ou na diagonal, rola e balança como um minnow, imitando isca ferida; em jerks lentos ou recolhida lenta, a forma da vagem pega a água e cria uma oscilação fina, boa para peixes arredios. Funciona de tachiuo a madai, buri e outros peixes pelágicos, de barco e em casting. Sem anzol (hook less). A linha vai até 200 g; aqui entram só 40 e 60 g.' },
  { id: 'NIKO-VIB', fab: 'niko-design-office', slug: 'niko-vib', name: 'Niko Vib', nameJa: 'ニコバイブ', galeria: ['products_1_376', 'products_2_376'], pro: 376, ca: 34,
    ja: 'ニコバイブは、0.8mm硬質ステンレス薄板プレート仕様で、あらゆるスピードにレスポンス良く反応し、キレのあるアクションでターゲットにアピール。初心者でも使い易いようキャスト時・フォール時のトラブルを極力減らし、ストレスなく釣りに専念出来ます。ニコバイブ10ｇは全長55ｍｍ、ニコバイブ15ｇは全長56ｍｍのひとくちサイズボディーで、シーバス、クロダイ、メバル他あらゆる魚種に使え、25ｇはシーバスは勿論、青物、ヒラメやマゴチなどに効果的です。',
    pt: 'Metal vibration de chapa de aço inox rígido de 0,8 mm que reage bem a qualquer velocidade de recolhida e dá uma ação "cortante" que chama o alvo. Feita para dar poucos problemas no arremesso e na queda (queda reta, sem enrolar a linha), para qualquer pescador. As de 10 g (55 mm) e 15 g (56 mm) têm corpo de "uma bocada" e 3 olhais de linha (rápido, normal e lento: lift & fall, fundo); a de 25 g (70 mm), 2 olhais, serve para robalo, peixes pelágicos, linguado e marubá. Entrou por decisão do dono (vibração, fora do padrão de metal jig).' },
  { id: 'NIKO-VIB-CHINU', fab: 'niko-design-office', slug: 'niko-vib-chinu-limited', name: 'Niko Vib Chinu Limited', nameJa: 'ニコバイブ チヌ攻略カラー', galeria: ['products_2_444'], pro: 444, ca: 20,
    ja: 'ニコバイブ　チヌ攻略カラー 根掛かり回避率UPのダブルフック仕様', pt: 'Edição limitada do Niko Vib em quatro cores para chinu (tai preto), com anzóis duplos (double hook) em vez dos triplos, para reduzir enroscos. Pesos de 10 e 15 g, com as dimensões do Niko Vib regular. Entrou por decisão do dono (vibração, fora do padrão de metal jig).' },
];
for (const m of modelos) {
  const vs = vars.filter(v => v.id_modelo === m.id);
  const sizes = vs.map(v => ({ weightG: parseFloat(v.peso_g), lengthMm: parseFloat(v.comprimento_mm) || null, priceJpy: v.preco_oficial_jpy_com_imposto ? Math.round(parseInt(v.preco_oficial_jpy_com_imposto, 10) / 1.1) : null }));
  const ws = sizes.map(s => s.weightG);
  const cs = cores.filter(c => c.id_modelo === m.id).map((c, i) => ({ code: c.codigo_cor, nameJa: c.cor_original, name: c.cor_display, image: c.imagem_oficial_url, weightsG: ws, tags: [] }));
  await gravarModelo({ fab: m.fab, slug: m.slug, name: m.name, nameJa: m.nameJa, url: `https://halcyon.jp/products/products_01.php?pro_id=${m.pro}&ca_1_id=${m.ca}`,
    sizes, colors: cs, galeria: m.galeria.map(f => B + f + '.jpg'), videos: m.videos || [], description: m.ja, features: [] });
  patch(m.fab, m.slug, j => { j.description.pt = m.pt; j.images.main = j.images.gallery[0] || j.images.main; j.status = 'extracted'; });
}
