// JP-19 (resultado do GPT, 15/11/2026): Endo Craft (Samometa, Samometa Semilong), SOULS (Himepon, Taipon), Go-Phish (P-Boy std GP 28 g) e ECLIPSE (SeaRide Eclipse Tune, Metal Magic TG Eclipse Colors).
// Fora por falta de foto direta, logo ou acesso: Guide Service Seven (Tai-R, Makie), HIGHCHORD/Stocklures (Zig Zone etc.), Good Bait C50, BREED (Otter Tail, Boccone: logo não encontrado), Ocean Ruler Gungun Jig original.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, PUBLIC, RAIZ, lerJson, gravarJson, baixar } from '../lib/comum.js';
const B = path.join(RAIZ, 'ferramentas/brutos/jp19') + '/';
const patch = (fab, slug, fn) => { const a = path.join(DATA, 'jigs', fab, slug + '.json'); const j = lerJson(a); fn(j); gravarJson(a, j); };
const logo = async (id, url, bg) => { const dest = path.join(PUBLIC, `images/manufacturers/${id}/logo.png`); fs.mkdirSync(path.dirname(dest), { recursive: true });
  await sharp(await baixar(url, { binario: true })).trim().resize({ width: 500, withoutEnlargement: false }).png().toFile(dest);
  const a = path.join(DATA, 'manufacturers', id + '.json'); const d = lerJson(a); Object.assign(d, { logo: `/images/manufacturers/${id}/logo.png`, logoBg: bg, logoSource: url, countrySource: 'declarada', manufacturingCountry: null }); gravarJson(a, d); };
function csv(f) { const t = fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, ''); const rows = []; let row = [], cur = '', q = false;
  for (let i = 0; i < t.length; i++) { const ch = t[i];
    if (q) { if (ch === '"') { if (t[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += ch; }
    else if (ch === '"') q = true; else if (ch === ';') { row.push(cur); cur = ''; } else if (ch === '\n' || ch === '\r') { if (ch === '\r' && t[i + 1] === '\n') i++; row.push(cur); if (row.some(x => x)) rows.push(row); row = []; cur = ''; } else cur += ch; }
  if (cur || row.length) { row.push(cur); rows.push(row); }
  const [h, ...r] = rows; return r.map(x => Object.fromEntries(h.map((k, i) => [k, x[i] ?? '']))); }
const imgs = csv(process.argv[2]);
const foto = (marca, modelo, cor) => (imgs.find(i => i.marca === marca && i.modelo === modelo && i[Object.keys(i)[2]] === cor) || {})[Object.keys(imgs[0])[3]] || null;

// ---------- Endo Craft ----------
gravarFabricante({ id: 'endo-craft', name: 'Endo Craft', nameJa: 'エンドウクラフト', country: 'JP', website: 'https://encra.net/', summary: 'Ateliê japonês de iscas feitas à mão (handmade lure), de Hokkaido, com jigs para surf e shore, salmão, trutas e peixes de mar.' });
await logo('endo-craft', 'https://encra.net/wp-content/uploads/2018/07/rogo.gif', 'light');
const cEndo = ['リフレクトブルー', 'リフレクトレッド', 'リフレクトオレンジ', 'サクラピンク', 'サクラシルバー', 'ブルー', 'ブルーピンク', 'オールブルー', 'ピンクドット', 'レッドドットパック', 'ピンクシェル/グロー', 'ブルピンシェル/グロー', 'アップルマンゴーシェル/グロー', 'ケイムラブラックシェル'];
for (const [slug, name, ja, page, img, ptx] of [
  ['samometa', 'Samometa', 'サモメタ', '2021/05/12/samometa/', 'samometa.jpg', 'Metal jig achatado e largo, em forma de "folha", de ação de balanço e queda lenta; 14 cores (reflect, sakura, shell/glow, pink dot e outras). 35, 45 e 55 g; a página oficial cita também 65 g, fora do limite.'],
  ['samometa-semilong', 'Samometa Semilong', 'サモメタセミロング', '2021/05/14/samometasl/', 'samometasl.jpg', 'Versão mais comprida (semilong) do Samometa, com as mesmas 14 cores. 35, 45 e 55 g; a página oficial cita também 65 g, fora do limite.']]) {
  await gravarModelo({ fab: 'endo-craft', slug, name, nameJa: ja, url: 'https://encra.net/' + page, sizes: [35, 45, 55].map(w => ({ weightG: w })),
    colors: cEndo.map((c, i) => ({ code: String(i + 1).padStart(2, '0'), nameJa: c, name: c, weightsG: [35, 45, 55] })), galeria: [B + img], videos: [], description: '', features: [] });
  patch('endo-craft', slug, j => { j.images.main = j.images.gallery[0]; j.description.pt = ptx + ' A foto oficial é uma montagem com as cores; cada cor usa essa foto como ilustração. O site da marca está em manutenção parcial.'; j.status = 'extracted'; }); }

// ---------- SOULS ----------
gravarFabricante({ id: 'souls', name: 'SOULS', nameJa: 'ソウルズ', country: 'JP', website: 'https://souls.jp/', summary: 'Fabricante japonês (Soul\'s Ltd.) de iscas para trutas, salmonídeos e peixes de mar (salt lure): jigs, minnows, ligados a pesca de lago e rio e a pelágicos. Aqui entram seus metal jigs.' });
await logo('souls', 'https://souls.jp/wp-content/uploads/2024/09/logo_wh-1.png', 'dark');

const hpCores = ['キンアカ', 'ピンク', '蛍光オレンジ', 'グリーン', 'オレンジ', 'グリーンゴールド', 'ワカサギ', 'マイワシ', 'マサバ', 'シラス', 'キンクロオレンジベリー', 'ケイコウグリーンバック'];
const hpW = [6, 9, 12, 15, 20, 25, 30, 40, 60], hpL = [45, 50, 55, 60, 65, 73, 80, 85, 93];
await gravarModelo({ fab: 'souls', slug: 'himepon', name: 'Himepon', nameJa: 'ヒメポン', url: 'https://souls.jp/products/trout-lure/', sizes: hpW.map((w, i) => ({ weightG: w, lengthMm: hpL[i] })),
  colors: hpCores.map((c, i) => ({ code: String(i + 1).padStart(2, '0'), nameJa: c, name: c, image: foto('SOULS', 'Himepon', c === 'キンアカ' ? 'foto principal' : c), weightsG: i >= 10 ? [6, 9, 12, 15, 20] : hpW })),
  galeria: [], videos: [], description: '元々ヒメマス用として開発されたジグ。よく釣れたという喜びのお声が多数。濁っている時は、ピンクやグリーンなどヒメポン特有のカラーを。透明度が高い時にはナチュラルカラーを。ベイトフィッシュが多い時にはマイワシなどを使うことを推奨。豊富な特徴的カラーで天候、水温、水色に合わせて自由に使い分け可能', features: [] });
patch('souls', 'himepon', j => { j.description.pt = 'Jig desenvolvido originalmente para himemasu (salmão-kokanee), com muitos relatos de boa pesca. Em água turva use as cores típicas do Himepon (rosa, verde); em água clara, as naturais; com muitos peixes-isca, as de sardinha. Nove pesos, de 6 a 60 g (45 a 93 mm), e 12 cores; as cores キンクロオレンジベリー e ケイコウグリーンバック existem só de 6 a 20 g. O site imprime os comprimentos com "nn" no lugar de "mm"; aqui foram lidos como milímetros.'; j.images.main = j.colors.find(c => c.image)?.image || j.images.main; j.status = 'extracted'; });
await gravarModelo({ fab: 'souls', slug: 'taipon', name: 'Taipon', nameJa: 'タイポン', url: 'https://souls.jp/products/salt-lure/', sizes: [30, 40, 60].map(w => ({ weightG: w })), colors: [], galeria: ['https://souls.jp/wp-content/uploads/2024/10/3O6A1933.jpg'], videos: [],
  description: '「タイがポンポン釣れる！」からネーミングされたヤバイルアー。ライトジギング設計のメタルジグ。極小フォルムで、これまでの真鯛ジギングの常識を破る自由な使い方が可能。', features: [] });
patch('souls', 'taipon', j => { j.images.main = j.images.gallery[0]; j.description.pt = 'Metal jig de light jigging feito para madai (pargo vermelho): o nome vem de "tai ga pon-pon tsureru" ("o madai sai um atrás do outro"). Corpo muito pequeno, que permite uso livre e quebra o padrão do jigging de madai; funciona também para isaki, garoupas, robalo e pelágicos. 30, 40 e 60 g. A página não traz comprimentos nem lista de cores.'; j.status = 'extracted'; });

// ---------- Go-Phish ----------
gravarFabricante({ id: 'go-phish', name: 'Go-Phish', nameJa: 'ゴーフィッシュ', country: 'JP', website: 'https://go-phish.com/', headquarters: 'Hannan, Osaka', summary: 'Marca japonesa de equipamentos de pesca de Hannan (Osaka), com varas, iscas personalizadas em parceria com outras marcas e acessórios.' });
await logo('go-phish', 'https://go-phish.com/wp-content/uploads/2019/05/mainlogo1-02.png', 'light');
await gravarModelo({ fab: 'go-phish', slug: 'p-boy-std-gp-28g-tachiuo', name: 'P-BOY std GP 28g Tachiuo', nameJa: 'P-BOY std GP 28g タチウオ', url: 'https://go-phish.com/item/p-boystd_28tachiuo/', sizes: [{ weightG: 28 }],
  colors: ['ブルーレッドパール', 'ピンクシルバー', 'オレキンRH', 'レモングロー', 'パープルグロー', 'Fグリーンゴールド'].map((c, i) => ({ code: `#${i + 1}`, nameJa: c, name: c, weightsG: [28] })), galeria: ['https://go-phish.com/wp-content/uploads/2026/07/p-poyjig_tachiuo_0001.jpg'], videos: [],
  description: 'ここから始まった日本のメタルジグP-Boy。広範囲そして様々なレンジを攻略するスライド＆スイミングジグ。この沈み過ぎない形状とアクションは最新のPEタックルによるキャスティングタチウオや青物にも効果的！', features: [] });
patch('go-phish', 'p-boy-std-gp-28g-tachiuo', j => { j.images.main = j.images.gallery[0]; j.description.pt = 'Edição personalizada (GP) do metal jig P-Boy, "o jig japonês que começou aqui": faz slide e nado em várias faixas de profundidade, sem afundar demais, bom para tachiuo e pelágicos com tackle de PE. 28 g, 6 cores, argola #3 e anzol ST-36MF #5. O modelo original é de outra marca (Tackle House); aqui consta a edição da Go-Phish. Esgotado no site oficial.'; j.status = 'extracted'; });

// ---------- ECLIPSE ----------
const E = 'https://eclipse.rings-fishing.jp';
const sr = ['#EC-01ブルピンイワシ', '#EC-02レンズキャンディーグローベリー', '#EC-03デイライトフラッシュ', '#EC-04サンライズチャート', '#EC-05シルクミラージュ'];
await gravarModelo({ fab: 'eclipse', slug: 'searide-eclipse-tune', name: 'SeaRide Eclipse Tune', nameJa: 'シーライド エクリプスチューン', url: E + '/page2/sea-ride/', sizes: [{ weightG: 20, priceJpy: 830 }, { weightG: 30, priceJpy: 890 }, { weightG: 40, priceJpy: 960 }],
  colors: sr.map((c, i) => ({ code: c.slice(1, 6), nameJa: c.slice(6), name: c.slice(6), image: `${E}/wp-content/uploads/2015/07/1-4-14-${i + 1}.jpg`, weightsG: [20, 30, 40] })), galeria: [], videos: [], description: '', features: [] });
patch('eclipse', 'searide-eclipse-tune', j => { j.description.pt = 'Edição limitada ECLIPSE do jig SeaRide da BlueBlue (colaboração): jig de casting para sombras de piers, boils, linhas de maré e fundos de ponte, os locais "intocados" pelos outros pescadores. 20, 30 e 40 g, 5 cores ECLIPSE.'; j.status = 'extracted'; });
const mt = [['T-104', 'UV Wサンライズチャート'], ['T-105', 'UVサンライズチャート'], ['T-106', 'マイティシルバー']];
await gravarModelo({ fab: 'eclipse', slug: 'metal-magic-tg-eclipse-colors', name: 'Metal Magic TG Eclipse Colors', nameJa: 'メタルマジックTG エクリプスカラー', url: E + '/page2/metal-magictg/', sizes: [{ weightG: 30, priceJpy: 1800 }, { weightG: 40, priceJpy: 2000 }],
  colors: mt.map(([c, n], i) => ({ code: c, nameJa: n, name: n, image: `${E}/wp-content/uploads/2022/11/1-4-26-${i + 1}.png`, weightsG: [30, 40] })), galeria: [], videos: [],
  description: 'タングステン製ボディの高比重テールスピンジグ【メタルマジックTG】にECLIPSEコラボカラーが登場！小型ボディのメリットを生かしたテールフック１本仕様で、フッキング率を落とすことなくトラブルを低減しています。極小シルエットがマイクロベイトを偏食しているセレクティブな状況でも効果抜群！', features: [] });
patch('eclipse', 'metal-magic-tg-eclipse-colors', j => { j.description.pt = 'Cores ECLIPSE do Metal Magic TG (colaboração com a Aquawave/Vivanet): tail spin jig de tungstênio, de alta densidade, com um só anzol na cauda para reduzir enroscos sem perder a taxa de fisgada. Silhueta mínima, eficaz quando os peixes comem micro-iscas. Afunda rápido e mantém postura estável em recolhidas lentas a muito rápidas. 30 e 40 g, 3 cores. Jig com lâmina na cauda.'; j.status = 'extracted'; });
