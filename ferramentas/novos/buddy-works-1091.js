// Buddy Works OFF BAIT: 3 cores 1091 (いれぐい), série de cores da distribuidora Fuchuya (Toyohashi, Aichi) sobre produtos de fabricantes.
// Fotos de lojas (BackLash e a foto do jig fornecida pelo dono), não do fabricante; a prancha das três cores foi recortada. Pesos 30 e 35 g (conforme a embalagem e a BackLash).
// Rodar:  node ferramentas/novos/buddy-works-1091.js   (pode ser repetido)
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { DATA, PUBLIC, RAIZ, lerJson, gravarJson } from '../lib/comum.js';
const B = path.join(RAIZ, 'ferramentas/brutos/buddy-works-1091') + '/';
const arq = path.join(DATA, 'jigs', 'buddy-works', 'offbait.json'); const j = lerJson(arq);
const pasta = path.join(PUBLIC, 'images/jigs/buddy-works/offbait'); fs.mkdirSync(pasta, { recursive: true });
const FONTE = 'https://www.backlash.co.jp/sp/item/4573338537792/';
const novas = [['1091-FL', 'flower', 'flower', 'Flower', 'cor-flower.png'], ['1091-EW', '遠州Ｗオレンジ', 'Enshu W Orange', 'Enshu W Orange', 'cor-enshu-w-orange.png'], ['1091-PH', 'ピンクＷホタル', 'Pink W Hotaru', 'Pink W Hotaru', 'cor-pink-w-hotaru.png']];
j.colors = j.colors.filter(c => !String(c.code).startsWith('1091-'));
for (const [code, ja, en, , f] of novas) {
  const dest = path.join(pasta, code + '.webp');
  await sharp(B + f).resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toFile(dest);
  j.colors.push({ code, nameJa: ja, name: en, nameReviewed: false, tags: ['1091 (いれぐい), edição de loja'], isNew: false, weightsG: [30, 35], image: `/images/jigs/buddy-works/offbait/${code}.webp`, sourceImage: FONTE, jan: [] });
}
if (!j.description.pt) j.description.pt = 'Jig de centro de gravidade centralizado pensado para chegar às áreas que só um jig alcança, mas recolhido um pouco mais devagar: sobe em velocidade média-lenta e, nessa velocidade, nada com o balanço suave de um sinking pencil, como um peixe-isca desatento, um bom alvo para o linguado. 68 mm, anzóis #8 na frente e #6 atrás.';
j.description.pt = j.description.pt.replace(/\s*Cores 1091:.*$/s, '') + ' Cores 1091 (いれぐい): flower, 遠州Ｗオレンジ e ピンクＷホタル são uma série de cores da distribuidora Fuchuya (Toyohashi) vendida em lojas como a Marukan, e não do catálogo regular da Buddy Works. As fotos vêm de lojas (BackLash e uma foto avulsa), não do fabricante; os pesos 30 e 35 g seguem a embalagem e a BackLash, e os outros pesos não foram confirmados.';
gravarJson(arq, j); console.log('OFF BAIT agora com', j.colors.length, 'cores');
