// Basic Japan: a Bayex é a marca/linha de iscas da Basic Japan (ベイシックジャパン); o Micro Jig Set é vendido como "bayex micro JIG set".
// Acrescenta o nome Bayex ao texto da marca e da ficha, e as fotos dos conjuntos A e B de 3 g (foto de um anúncio do Yahoo Auctions, recortada; não é foto do fabricante).
// Rodar:  node ferramentas/novos/bayex.js   (pode ser repetido)
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { DATA, PUBLIC, RAIZ, lerJson, gravarJson } from '../lib/comum.js';
const B = path.join(RAIZ, 'ferramentas/brutos/basic-japan') + '/';
const ma = path.join(DATA, 'manufacturers', 'basic-japan.json'); const m = lerJson(ma);
const nota = 'Marca de pesca de Basic Japan (株式会社ベイシックジャパン). A linha de iscas e acessórios é vendida também com o nome "Bayex", que aparece nas embalagens, por exemplo no Micro Jig Set.';
if (!(m.summary.pt || '').includes('Bayex')) m.summary.pt = ((m.summary.pt || '') + ' ' + nota).trim();
gravarJson(ma, m);
const ja = path.join(DATA, 'jigs', 'basic-japan', 'micro-jig-set.json'); const j = lerJson(ja);
const pasta = path.join(PUBLIC, 'images/jigs/basic-japan/micro-jig-set'); fs.mkdirSync(pasta, { recursive: true });
for (const [code, f] of [['A', 'bayex-conjunto-a-3g.jpg'], ['B', 'bayex-conjunto-b-3g.jpg']]) {
  const c = j.colors.find(x => x.code === code); if (!c) continue;
  await sharp(B + f).resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toFile(path.join(pasta, `set-${code}-3g.webp`));
  c.image = `/images/jigs/basic-japan/micro-jig-set/set-${code}-3g.webp`; c.sourceImage = 'Foto de anúncio no Yahoo Auctions (vendedor), recortada';
}
j.description.pt = 'Kit de 3 micro jigs com assist hook com tinsel já montado (anzol Ise-ama nº 4), para light game: é só arremessar, deixar afundar e recolher. Serve a mebaru, aji, kamasu e mekki em molhes e outros pontos. A embalagem leva a marca Bayex ("micro JIG set"). Pesos 1,5 g (22 mm) e 3 g (28 mm), cada um em quatro conjuntos de cor (A a D, com 3 cores cada). As fotos dos conjuntos A e B de 3 g vêm de um anúncio de leilão (vendedor), não do fabricante; os conjuntos C e D ainda não têm foto.';
gravarJson(ja, j); console.log('Micro Jig Set atualizado');
