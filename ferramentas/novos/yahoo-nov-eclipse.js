// ECLIPSE (Tsunemi & Co.): Howeruler Namigoe Jig (30/40 g). Os Howeruler Temminck/Linne (80–180 g) ficam fora (acima de 60 g).
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, PUBLIC, lerJson, gravarJson, baixar } from '../lib/comum.js';
const S = 'https://eclipse.rings-fishing.jp';
gravarFabricante({ id: 'eclipse', name: 'ECLIPSE', nameJa: 'エクリプス', country: 'JP', website: S + '/', summary: 'Marca japonesa de iscas e varas da Tsunemi & Co. (Rings Fishing), com linhas de rockfish, aji, tachiuo e jigs. Aqui entra o Howeruler Namigoe Jig.' });
{ const dest = path.join(PUBLIC, 'images/manufacturers/eclipse/logo.png'); fs.mkdirSync(path.dirname(dest), { recursive: true });
  const buf = await baixar(S + '/wp-content/themes/tunemi/img/logo_eclipse.jpg', { binario: true });
  await sharp(buf).trim().resize({ width: 500, withoutEnlargement: true }).png().toFile(dest);
  const a = path.join(DATA, 'manufacturers/eclipse.json'); const d = lerJson(a); Object.assign(d, { logo: '/images/manufacturers/eclipse/logo.png', logoBg: 'light', logoSource: S + '/wp-content/themes/tunemi/img/logo_eclipse.jpg', countrySource: 'declarada', manufacturingCountry: null }); gravarJson(a, d); }
const U = S + '/wp-content/uploads/2022/04/1-1-33';
const cs = ['イワシ', 'アカキン', 'オレキン', 'ミドキン', 'ブルピン', 'ブルーシルバー', 'ピンクシルバー', 'イエローシルバー', 'ピンクゼブラ', 'ホワイトゼブラ'];
await gravarModelo({ fab: 'eclipse', slug: 'howeruler-namigoe-jig', name: 'Howeruler Namigoe Jig', nameJa: 'HOWERULER なみ越えジグ', url: S + '/page2/howeruler-namigoejig/',
  sizes: [{ weightG: 30, priceJpy: 820 }, { weightG: 40, priceJpy: 850 }],
  colors: cs.map((c, i) => ({ code: String(i + 1).padStart(2, '0'), nameJa: c, name: c, image: `${U}-${i + 1}.png`, weightsG: [30, 40] })), galeria: [U + '.png'], videos: [],
  description: 'シチュエーションを選ばないマルチキャスティングジグ！新登場の【なみ越えジグ】は、堤防、港湾、サーフとシチュエーションを選ばず使え、対象魚は多種多様なマルチキャスティングジグです。通常のライトなキャスティングロッドや、サーフで使用するようなロングロッドでも扱いやすい30ｇと40ｇのウェイトをラインナップ。', features: [] });
{ const a = path.join(DATA, 'jigs/eclipse/howeruler-namigoe-jig.json'); const j = lerJson(a); j.images.main = j.images.gallery[0] || j.images.main;
  j.description.pt = 'Jig de casting "multiuso" para qualquer situação: molhe, porto e surf. Os pesos de 30 e 40 g são fáceis de usar tanto com varas de casting leves quanto com varas longas de surf. 10 cores, para pelágicos, peixes de pedra, achatados, robalo, madai e quase tudo que se pesca com isca artificial. Preço baixo, para não temer perder a isca. As outras linhas Howeruler (Temminck e Linne) têm 80 a 180 g e ficam fora.'; j.status = 'extracted'; gravarJson(a, j); }
