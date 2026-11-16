// CLUE Axcel (60/80 g). Assault (150/200 g), Base (80–160 g) e Fleet (100–150 g) não têm versão até 60 g e ficam fora (a menos que o dono libere).
import path from 'node:path';
import { gravarModelo } from './montar.js';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';
const U = 'https://clue-inc.co.jp/test/wp-content/uploads/2021/10/axel';
const codes = ['001', '002', '003', '004', '005', '006', '008', '101', '102', '103', '105', '106', '107', '108'];
await gravarModelo({ fab: 'clue', slug: 'axcel', name: 'AXCEL', nameJa: 'アクセル', url: 'https://clue-inc.co.jp/products/axcel/',
  sizes: [{ weightG: 60, lengthMm: 77, priceJpy: 1100 }, { weightG: 80, lengthMm: 87, priceJpy: 1200 }],
  colors: codes.map(c => ({ code: c, nameJa: null, name: c, image: `${U}${c}.png`, weightsG: [60, 80] })), galeria: [], videos: [],
  description: 'アクセルはバーチカルジギングでの動きに加え、横方向でのジギング時の泳ぎをも追求したスイミングジグです。ベイトフィッシュライクな形状は、横引きでの効果的なアクションを出すためのデザイン。センターからややテールよりのバランスをもつためフォールではイレギュラーなスライドフォールを発生し、シーバスやタチウオのフォールパターンにも対応します。', features: [] });
const a = path.join(DATA, 'jigs/clue/axcel.json'); const j = lerJson(a);
j.description.pt = 'Jig "swimming" que, além do vertical, busca bom nado na recolhida lateral (como um minnow): para jigging de robalo junto a estruturas, tachiuo em águas bem rasas no verão e cardumes de pelágicos e robalo que caçam na superfície. O formato de peixe-isca serve a esse movimento. O balanço levemente atrás do centro faz uma queda irregular em slide, que funciona para robalo e tachiuo na queda. 60 g (77 mm) e 80 g (87 mm); as cores são identificadas só por código (001 a 108).';
j.status = 'extracted'; gravarJson(a, j);
