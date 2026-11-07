// Jungle Gym (Jaco-ichi) e Mangrove Studio (Wipeout MID).
// Uso: NOVOS_RAW=<pasta> node ferramentas/novos/junglegym-mangrove.js
import fs from 'node:fs';
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { texto } from './texto.js';
const RAW = process.env.NOVOS_RAW;
// ───────── Jungle Gym ─────────
gravarFabricante({ id: 'jungle-gym', name: 'JUNGLEGYM', nameJa: 'ジャングルジム', website: 'https://junglegym-world.net/' });
{
  const L = texto(fs.readFileSync(path.join(RAW, 'jg-1137'), 'utf8'), { img: true }).split('\n').map(s => s.trim()).filter(Boolean);
  const N = L.map(s => s.normalize('NFKC'));
  const iSpec = N.indexOf('定価'), iCor = N.indexOf('Color');
  const peso = {}, preco = {}; const cores = new Map();
  for (let k = iSpec + 1; k < iCor; k += 5) { const m = N[k + 2].match(/^#(\d+) (.+)$/); if (!m) continue; const w = parseFloat(N[k + 3]); (peso[m[1]] ??= []).push(w); preco[w] = +N[k + 4].replace(/\D/g, ''); cores.set(m[1], m[2]); }
  const imgs = {}; for (let k = iCor; k < N.length; k++) { const m = N[k].match(/^#(\d+)\/(.+)$/); if (m) imgs[m[1]] = L[k - 1].match(/^\[IMG (\S+)\]$/)[1].replace(/-\d+x\d+(\.\w+)$/, '$1'); }
  const iDesc = N.indexOf('商品概要');
  const desc = N.slice(iDesc + 1, N.indexOf('Spec')).filter(l => l !== '動画はこちら').join('\n');
  const galeria = L.slice(0, iDesc).filter(l => /^\[IMG \S*uploads\/20\d\d\/\d\d\/\S+\.jpg\]$/.test(l)).map(l => l.match(/^\[IMG (\S+)\]/)[1]);
  await gravarModelo({ fab: 'jungle-gym', slug: 'jaco-ichi', name: 'Jaco-Ichi', nameJa: 'ジャコイチ', url: 'https://junglegym-world.net/1137/',
    sizes: [1, 1.5, 2].map(w => ({ weightG: w, priceJpy: preco[w] })),
    colors: [...cores].map(([c, ja]) => ({ code: c, nameJa: ja, image: imgs[c], weightsG: peso[c] })),
    description: desc, features: ['アシストフック2本付', '価格は定価（税抜表記）'], galeria });
}
// ───────── Mangrove Studio ─────────
gravarFabricante({ id: 'mangrove-studio', name: 'Mangrove Studio', nameJa: 'マングローブスタジオ', website: 'https://mangrove-studio.com/' });
{
  const B = 'https://mangrove-studio.com/mangrove_s/products/ocean/WipeMid/';
  const cor = (ja, en) => ({ nameJa: ja, name: en });
  const C = [['ML-20', 'シルバー/グローアイ（レンズホロ）', 'Silver / Glow Eye (Lens Holo)'], ['BH-2g', 'マイワシ/グローベリー（ボーダーホロ）', 'Sardine / Glow Belly (Border Holo)'], ['LM-2g', 'ダークマイワシ/グローベリー（ラインマグマホロ）', 'Dark Sardine / Glow Belly (Line Magma Holo)'],
    ['ML-4', 'ブルーピンク（レンズホロ）', 'Blue Pink (Lens Holo)'], ['ML-7g', 'ピンクシルバー/グローベリー（レンズホロ）', 'Pink Silver / Glow Belly (Lens Holo)'], ['LM-7e', 'シルバーピンクアイ/グローベリー（ラインマグマホロ）', 'Silver Pink Eye / Glow Belly (Line Magma Holo)'],
    ['ML-10g', 'シルバー･ブルーグリーン/グローベリー（レンズホロ）', 'Silver Blue Green / Glow Belly (Lens Holo)'], ['BH-16e', 'グリーンゴールド/グローアイ（ボーダーホロ）', 'Green Gold / Glow Eye (Border Holo)'], ['ML-17', 'レッドゴールド（レンズホロ）', 'Red Gold (Lens Holo)'], ['AG-7e', 'オールグロー/ピンクアイ', 'All Glow / Pink Eye']];
  await gravarModelo({ fab: 'mangrove-studio', slug: 'wipeout-mid', name: 'Wipeout MID', nameJa: 'ワイプアウトMID', url: 'https://mangrove-studio.com/mangrove_s/products/ocean/ocj-wmd.html',
    sizes: [{ weightG: 130, lengthMm: 155, priceJpy: 2000 }, { weightG: 150, lengthMm: 165, priceJpy: 2100 }, { weightG: 180, lengthMm: 168, priceJpy: 2400 }],
    colors: C.map(([code, ja, en]) => ({ code, nameJa: ja, name: en })),
    description: 'ドテラ流しの「ベベルポジション」での釣りに特化した、「ワイプアウトMID」130＆150ｇ。\n180gは、ラインが船の下方向に入っていく、「バーチカルポジション」に対応！\n130＆150gは、ドテラ流しや遠投して斜め方向から引く時に、１アクションでの移動距離を短く魅力的なアクションが出る設計。\n180gは、真下方向から丁寧にアクションさせて誘うのに適している。\nタフコンディションで使用される、１ランク細いラインにも機敏に反応する「ワイプアウトＭＩＤ」。ミディアムサイズ、センター重心の左右非対称形状はイレギュラーな動きを作り出し、水深20〜80mで標準的な3〜５号タックルはもちろん、2〜2.5号タックルでも、小さな力で思い描くアクションを容易に操作することを可能にした。',
    features: ['価格は税抜（税込：130g 2,200／150g 2,310／180g 2,640）', '左右非対称・センター重心のミディアムサイズ', '適合水深：20〜80m（3〜5号タックル／2〜2.5号タックルでも可）'],
    galeria: ['wmd2.jpg', 'cl3_1.jpg', 'cl3_2.jpg', 'asym.jpg', 'wmd_size2.jpg'].map(n => B + n) });
}
