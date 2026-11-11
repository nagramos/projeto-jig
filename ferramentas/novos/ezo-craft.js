// ezo craft (Japão; a loja não informa a região): jigs artesanais Toroto e Toroto-glitch. Lido em https://ezocraft.base.shop/ em 2026-11-11.
// Entram Toroto (35/40/50 g) e Toroto-glitch (50 g), da categoria "メタルジグ". Ficam de fora: Okome 45/55 g (isca de salmão da categoria "鮭ルアー", corpo com copo/côncavo, não é jig),
// ganchos, porta-carretilhas e o Toroto 35 g "Full Pink" B品 (peça com defeito, venda única). A categoria Toroto 45 g e Ruwepe estão vazias.
// Rodar:  node ferramentas/novos/ezo-craft.js   (idempotente; baixa as fotos que faltam)
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';

const SHOP = 'https://ezocraft.base.shop/';
const IMG = 'https://baseec-img-mng.akamaized.net/images/item/origin/';
gravarFabricante({ id: 'ezo-craft', name: 'ezo craft', nameJa: 'ezocraft', country: 'JP', website: SHOP,
  summary: 'Marca artesanal japonesa de iscas feitas à mão, com foco em sakura-masu e salmão. Os metal jigs Toroto são de chumbo duro com revestimento de uretano.', history: '' });
const mp = path.join(DATA, 'manufacturers', 'ezo-craft.json'); const md = lerJson(mp);
Object.assign(md, { country: 'JP', countrySource: 'declarada', headquarters: null, links: { website: SHOP } }); gravarJson(mp, md);

async function modelo(slug, name, nameJa, tamanhos, cores, desc) {
  const mapa = new Map();
  for (const [w, id, ja, nome, foto] of cores) {
    if (!mapa.has(ja)) mapa.set(ja, { ja, nome, pesos: [], foto, fonte: `${SHOP}items/${id}` });
    mapa.get(ja).pesos.push(w);
  }
  const colors = [...mapa.values()].map((c, i) => ({ code: String(i + 1).padStart(2, '0'), nameJa: c.ja, name: c.nome, weightsG: c.pesos, image: IMG + c.foto + '.jpg', fonte: c.fonte }));
  await gravarModelo({ fab: 'ezo-craft', slug, name, nameJa, url: SHOP + 'items/' + cores[0][1], sizes: tamanhos, colors, description: '', features: [], galeria: [] });
  const a = path.join(DATA, 'jigs', 'ezo-craft', slug + '.json'); const j = lerJson(a); j.description.pt = desc; gravarJson(a, j);
}
await modelo('toroto', 'Toroto', 'トロト', [{ weightG: 35, lengthMm: 85 }, { weightG: 40 }, { weightG: 50 }], [
  [35, 102341744, 'パープル バブルホロ', 'Purple Bubble Holo', 'f652ea370f13294cc8d242a26b59cae0'],
  [35, 102346143, 'ブラック ウェーブホロ', 'Black Wave Holo', 'a0cddbffbc181fb32ce670514aff9c67'],
  [40, 139641517, 'パープルゴールドパーマーク', 'Purple Gold Perma Mark', '5da2df2e3fbc37f2e2aef1e82ed6d793'],
  [40, 139642106, 'アカキンパーマーク', 'Aka Kin Perma Mark (red gold)', '8b3785f190aab87e886e8507499accad'],
  [50, 133757265, 'カタクチ', 'Katakuchi (anchovy)', 'e33fe3e0fe6e51e19eb9896c0caa256f'],
  [50, 139638617, 'アカキンパーマーク', 'Aka Kin Perma Mark (red gold)', 'ddf64913f73a11c73db5ff8ee0ffc301'],
], 'Metal jig artesanal de chumbo duro com revestimento de uretano duro, para sakura-masu. Recolhimento lento a rápido; o 35 g (85 mm) faz balanço com rolagem estável em toda a faixa de velocidade. Nos modelos 40 e 50 g a loja descreve ação irregular no recolhimento simples e recomenda gancho simples. Pesos com tolerância de ±2 g; a loja não informa o comprimento do 40 e do 50 g. Há também uma peça 35 g Full Pink de segunda (B品), não cadastrada.');
await modelo('toroto-glitch', 'Toroto-glitch', 'トロト グリッチ', [{ weightG: 50 }], [
  [50, 139639886, 'レッドパーマーク', 'Red Perma Mark', '9a35992f1105ce5a9a80fc4378743888'],
], 'Variação do Toroto em 50 g (±2 g), chumbo duro com uretano duro. O nome vem de "glitch" (erro, ação acidental): a loja diz que foi desenhado para gerar ação irregular forte no recolhimento simples; aceita gancho simples ou duplo sem quebra de ação.');
