// AREA NORTH fishing productions (Hokkaido): jig artesanal PESCADO. Lido na loja oficial https://areanorth.theshop.jp/ em 2026-11-11.
// Entra só o PESCADO (25 g e 35 g, cada cor é um produto da loja). Ficam de fora: TROUT ASH (minnow, "em breve") e o serviço de fotoprint.
// Comprimento não é informado nas páginas. Rodar:  node ferramentas/novos/area-north.js   (idempotente)
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';

const SHOP = 'https://areanorth.theshop.jp/';
const IMG = 'https://baseec-img-mng.akamaized.net/images/item/origin/';
gravarFabricante({ id: 'area-north', name: 'AREA NORTH', nameJa: 'AREA NORTH fishing productions', country: 'JP', website: SHOP,
  summary: 'Marca artesanal de iscas de Hokkaido que faz à mão, do molde ao acabamento e à pintura. O metal jig PESCADO foi pensado para lagos (Shikotsu, Toya) e mar calmo, para brown trout, amame e sakura-masu.', history: '' });
const mp = path.join(DATA, 'manufacturers', 'area-north.json'); const md = lerJson(mp);
Object.assign(md, { country: 'JP', countrySource: 'declarada', headquarters: null, links: { website: SHOP } }); gravarJson(mp, md);

// [peso, [[id, nameJa, name, foto], ...]]
const P = [
  [25, [[91316862, 'レッド&ゴールド', 'Red & Gold', '4783f17b263dd49d2b0e85fb36fa7096'], [106183321, 'グリーン&ゴールド', 'Green & Gold', '650483b620f02a275ddc0930fa4d8fa7'], [102523417, 'シコツトンギョ', 'Shikotsu Tongyo', '9bdee58e60360b45928ac4b9f3589433'],
    [83425939, 'ブラックシェル(日本アワビ)', 'Black Shell (Japanese abalone)', '6d5bd7ca4fe205dcb93314084f9719b1'], [106183413, 'パープル&シルバー', 'Purple & Silver', 'cae0d8ce3dcd957dfdd72bf2822a8671'], [106183368, 'パープル&ゴールド', 'Purple & Gold', '20b8477c1b66a3b66ccac7b188317b28'],
    [106183445, 'ブルー&ピンク', 'Blue & Pink', '194e35d4a3de21e08ff00db5cb7e9c7f'], [80226647, 'パールピンクシェル', 'Pearl Pink Shell', 'a6367a87e6127a4b40d77187ef8b66e9']]],
  [35, [[106183512, 'フルグリーン', 'Full Green', '277f74abd794664e88fc759b70c32040'], [102523006, 'カタクチ', 'Katakuchi (anchovy)', 'cf95f711221573a7adf0ad4ffe058a80'], [99004334, 'ピンクシェル', 'Pink Shell', '3a223ec6440912e0d74995e525ad4322'],
    [102522667, 'グリーンシェル', 'Green Shell', 'b01ec926baef75ec3f37b5dec80b68b0'], [106183490, 'ブルー&ピンク', 'Blue & Pink', '6df51e08ea8734f9af23ead9516c48ed'], [97696605, 'ブラックシェル(日本アワビ)', 'Black Shell (Japanese abalone)', '1232d1429b0ba8def05e081c454aa692']]],
];
const mapa = new Map();
for (const [w, itens] of P) for (const [id, ja, name, foto] of itens) {
  if (!mapa.has(ja + name)) mapa.set(ja + name, { ja, name, pesos: [], foto, fonte: `${SHOP}items/${id}` });
  mapa.get(ja + name).pesos.push(w);
}
const colors = [...mapa.values()].map((c, i) => ({ code: String(i + 1).padStart(2, '0'), nameJa: c.ja, name: c.name, weightsG: c.pesos, image: IMG + c.foto + '.jpg', fonte: c.fonte }));
await gravarModelo({ fab: 'area-north', slug: 'pescado', name: 'PESCADO', nameJa: 'ペスカド', url: SHOP + 'items/91316862', sizes: [{ weightG: 25 }, { weightG: 35 }], colors, description: '', features: [], galeria: [] });
const a = path.join(DATA, 'jigs', 'area-north', 'pescado.json'); const j = lerJson(a);
j.description.pt = 'Metal jig artesanal feito à mão (molde, polimento, desenho do rosto, pintura e revestimento). O 25 g foi projetado para lagos grandes (Shikotsu, Toya) e mar calmo: no recolhimento lento balança de forma natural e, na queda, rola devagar para provocar peixes arredios; há relatos de brown trout, amame e sakura-masu. O 35 g cobre a faixa de 30 a 45 g da pesca de trutas no mar, versátil em recolhimento lento ou rápido. Acabamentos holográficos ou com concha (abalone). A loja não informa comprimento; as páginas dizem "cerca de" 25 e 35 g (uma delas cita 37 g no texto).';
gravarJson(a, j);
