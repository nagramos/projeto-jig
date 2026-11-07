// Logos do 2º lote de fabricantes novos (arquivos já baixados dos sites).
// Uso: node ferramentas/novos/logos-3.js <pasta com os arquivos>
import fs from 'node:fs';
import path from 'node:path';
const ORIGEM = process.argv[2];
const LOGOS = {
  'buddy-works': ['buddy.png', 'png', 'light', 'https://www.buddyworks.jp/_src/3247/bw-logo.png'],
  coreman: ['coreman.png', 'png', 'light', 'https://www.coreman.jp/common/img/logo.png'],
  'cross-two': ['x2.png', 'png', 'dark', 'https://x2jp.co.jp/user_data/packages/JAMtpl/img/common/logo.png'],
  'd-3-custom-lures': ['d3.png', 'png', 'light', 'https://d-3.hokkaido.jp/wp/wp-content/uploads/2018/04/d3-2-1.png'],
  'damiki-japan': ['damiki.png', 'png', 'light', 'https://www.damiki-japan.com/img/logo.png'],
  'cross-factor': ['crossfactor.svg', 'svg', 'dark', 'https://www.hamadashokai.co.jp/img/brand_3.svg'],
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
