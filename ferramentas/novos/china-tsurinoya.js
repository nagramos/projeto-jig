// TSURINOYA (钓之屋, Weihai, Shandong, CN): 3 jigs pedidos pelo dono (pd.jsp?id=652, 685 e 799). Só pesos ≤ 60 g.
// As páginas são tiras de imagens em chinês: pesos, comprimentos e cores foram lidos nas próprias imagens; as fotos de cada cor são recortes delas.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import sharp from 'sharp';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, PUBLIC, baixar, lerJson, gravarJson } from '../lib/comum.js';

const H = 'https://www.tsurinoya.com';
gravarFabricante({ id: 'tsurinoya', name: 'Tsurinoya', nameJa: null, country: 'CN', website: 'https://tsurinoya.com/en/',
  summary: 'Marca chinesa de varas, carretilhas e iscas (Weihai Tsurinoya Fishing Tackle Co., Ltd., 威海市钓之屋渔具有限公司), de Weihai, Shandong. O local de fabricação não está confirmado além da sede.', history: '' });
{ const a = path.join(DATA, 'manufacturers/tsurinoya.json'); const d = lerJson(a);
  const dest = path.join(PUBLIC, 'images/manufacturers/tsurinoya/logo.png'); fs.mkdirSync(path.dirname(dest), { recursive: true });
  await sharp(await baixar('https://18521308.s21i.faiusr.com/4/ABUIABAEGAAg7NugzwYokZvF5gYwoAY4yAE!600x600.png', { binario: true })).png().toFile(dest);
  Object.assign(d, { country: 'CN', countrySource: 'declarada', manufacturingCountry: null, headquarters: 'Weihai, Shandong, China', logo: '/images/manufacturers/tsurinoya/logo.png', logoBg: 'dark', logoSource: 'Site oficial da marca (logo branco)' }); gravarJson(a, d); }

const pagina = async id => { const h = await baixar(`${H}/pd.jsp?id=${id}`); const us = []; for (const m of h.matchAll(/(?:src|data-src|data-original)="(\/\/18521308\.s21i\.faiusr\.com\/[^"]+\.(?:jpg|png|jpeg|webp))/g)) if (!us.includes(m[1])) us.push(m[1]); return us.map(u => 'https:' + u); };
// blocos de linhas não brancas (cada jig de uma tira de cores)
async function blocos(buf, gap = 14, minH = 70) {
  const { data, info } = await sharp(buf).greyscale().raw().toBuffer({ resolveWithObject: true });
  const out = []; let ini = null, ult = null;
  for (let y = 0; y < info.height; y++) { let n = 0; for (let x = 0; x < info.width; x++) if (data[y * info.width + x] < 235) n++;
    if (n > 3) { if (ini === null) ini = y; ult = y; } else if (ini !== null && y - ult > gap) { out.push([ini, ult]); ini = null; } }
  if (ini !== null) out.push([ini, ult]);
  return out.filter(([a, b]) => b - a >= minH);
}
const dbg = process.env.DBG;
const dirTmp = fs.mkdtempSync(path.join(os.tmpdir(), 'tsu-'));
// recorta o bloco `i` da imagem; `cortaRotulo` tira a legenda em chinês da base
async function recorte(buf, i, nome, cortaRotulo = 0) {
  const bl = await blocos(buf); const [a, b] = bl[i]; const info = await sharp(buf).metadata(); if (dbg) console.log(nome, bl, info.width, info.height);
  const alt = Math.round((b - a + 1) * (1 - cortaRotulo));
  const f = path.join(dirTmp, nome + '.png');
  const fatia = await sharp(buf).extract({ left: 0, top: a, width: info.width, height: alt }).png().toBuffer();
  await sharp(fatia).trim({ threshold: 20 }).extend({ top: 12, bottom: 12, left: 12, right: 12, background: '#ffffff' }).png().toFile(f);
  return f;
}
const cores = async (id, imgs, mapa, cortaRotulo) => {
  const us = await pagina(id); const out = [];
  for (const [idx, itens] of mapa) { const buf = await baixar(us[idx], { binario: true }); for (const [bloco, code, name, tags] of itens) out.push({ code, name, tags, image: await recorte(buf, bloco, `${id}-${code}`, cortaRotulo) }); }
  return { us, out };
};
const MODELOS = [
  { id: 652, slug: 'bayonet', name: 'Bayonet', w: [[20, 73], [30, 83], [40, 90]], galeria: [0, 4],
    mapa: [[15, [[1, 'A', 'A', ['glow']], [2, 'B', 'B'], [3, 'C', 'C', ['glow']]]], [16, [[0, 'D', 'D', ['glow']], [1, 'E', 'E', ['glow']], [2, 'F', 'F']]], [17, [[0, 'G', 'G', ['glow']], [1, 'H', 'H'], [2, 'I', 'I', ['glow']]]]], corte: 0.24,
    pt: 'Jig de arremesso para pesca de costa (狂刃, "Bayonet"), com corpo achatado de queda ondulada e lenta, que nada em toda a coluna d\'água. Corpo com revestimento laser de alta densidade, olhos realistas e cores com faixas que brilham no escuro (A, C, D, E, G e I). Vem com triplo de cristal com pena na frente e assist hook atrás. Pesos 20, 30 e 40 g, 9 cores.' },
  { id: 685, slug: 'stinger', name: 'Stinger', w: [[20, 70], [30, 80], [40, 90]], galeria: [0, 6],
    mapa: [[17, [[0, 'A', 'A'], [1, 'B', 'B']]], [18, [[0, 'C', 'C', ['glow']], [1, 'D', 'D']]], [19, [[0, 'E', 'E'], [1, 'F', 'F']]], [20, [[0, 'G', 'G'], [1, 'H', 'H']]]], corte: 0.2,
    pt: 'Jig de arremesso para pesca de costa (毒刺, "Stinger"), de corpo fino em forma de folha de salgueiro e estrutura "quilha de navio", que cai com balanço lateral largo. Triplo de cristal com pena na frente e assist hook atrás; a cor C brilha no escuro. Pesos 20, 30 e 40 g, 8 cores.' },
  { id: 799, slug: 'ramble', name: 'Ramble', w: [[40, 83], [60, 95]], galeria: [0],
    mapa: [[9, [[0, '01', 'Prata'], [1, '02', 'Rosa']]], [10, [[0, '03', 'Arco-íris'], [1, '04', 'Laranja'], [2, '05', 'Azul']]]], corte: 0,
    pt: 'Slow jig (遨游, "Ramble") de corpo em forma de folha de salgueiro, com revestimento laser e faixas luminosas nas costas, olho para cima e argola de uma peça. A linha vai de 40 a 250 g (aqui só 40 e 60 g, os que ficam dentro da regra de 60 g). 5 cores, com faixas que brilham no escuro.' },
];
for (const M of MODELOS) {
  const { us, out } = await cores(M.id, null, M.mapa, M.corte);
  const pesos = M.w.map(([g]) => g);
  await gravarModelo({ fab: 'tsurinoya', slug: M.slug, name: M.name, url: `${H}/pd.jsp?id=${M.id}`, sizes: M.w.map(([weightG, lengthMm]) => ({ weightG, lengthMm })),
    colors: out.map(c => ({ code: c.code, name: c.name, nameJa: null, weightsG: pesos, image: c.image, tags: c.tags || [] })), galeria: M.galeria.map(i => us[i]), description: '', features: [] });
  const f = path.join(DATA, 'jigs/tsurinoya', M.slug + '.json'); const j = lerJson(f);
  j.description = { ja: '', en: '', pt: M.pt }; gravarJson(f, j);
}
