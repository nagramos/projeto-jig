// Logos do 6º lote (OZ Design, Predge, Hamada Shokai, RISE JAPAN, Sammys e SAURUS).
// Uso: node ferramentas/novos/logos-6.js <pasta com os arquivos>
import fs from 'node:fs';
import path from 'node:path';
const ORIGEM = process.argv[2];
const LOGOS = {
  'oz-design': ['oz.png', 'png', 'light', 'https://www.oz-tackle.jp/image/logo.png'],
  predge: ['predge.png', 'png', 'dark', 'https://predge-fishing.com/assets/img/common/logo.png'],
  'hamada-shokai': ['hamada.svg', 'svg', 'light', 'https://hamadashokai.co.jp/img/logo.svg'],
  'rise-japan': ['rise.png', 'png', 'light', 'https://rise-japan.jp/wp/wp-content/themes/RISEJAPAN/assets/img/img_logo.png'],
  sammys: ['sammys.png', 'png', 'light', 'https://www.sammys.jp/wp/wp-content/themes/sammys/images/common/logo.png'],
  saurus: ['saurus.png', 'png', 'light', 'https://www.saurus50.jp/shop-now'],
};
for (const [id, [arquivo, ext, bg, fonte]] of Object.entries(LOGOS)) {
  const dir = path.join('public/images/manufacturers', id);
  fs.mkdirSync(dir, { recursive: true });
  fs.copyFileSync(path.join(ORIGEM, arquivo), path.join(dir, 'logo.' + ext));
  const arq = path.join('data/manufacturers', id + '.json');
  const m = JSON.parse(fs.readFileSync(arq, 'utf8'));
  Object.assign(m, { logo: `/images/manufacturers/${id}/logo.${ext}`, logoBg: bg, logoSource: fonte });
  fs.writeFileSync(arq, JSON.stringify(m, null, 2) + '\n');
  console.log('✓', id);
}
