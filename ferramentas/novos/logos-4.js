// Logos do 4º lote de fabricantes novos (arquivos já baixados dos sites).
// Uso: node ferramentas/novos/logos-4.js <pasta com os arquivos>
import fs from 'node:fs';
import path from 'node:path';
const ORIGEM = process.argv[2];
const LOGOS = {
  deps: ['deps.svg', 'svg', 'light', 'https://webshop.depsweb.co.jp/cdn/shop/t/10/assets/deps-logo.svg'],
  'dreem-up': ['dreem.png', 'png', 'light', 'https://dreem-up.com/wp-content/uploads/2021/06/logo01.png'],
  dress: ['dress.png', 'png', 'light', 'https://f-dress.jp/cdn/shop/files/main-logo.png'],
  'field-hunter': ['fh.png', 'png', 'light', 'https://field-hunter.jp/wp-content/uploads/2024/08/21c5e50698bfd573a31f0a4a1d013051.png'],
  fisherman: ['fisher.svg', 'svg', 'light', 'https://www.fisherman.ne.jp/'],
  fujiwara: ['fuji.png', 'png', 'dark', 'https://fishing-fujiwara.com/wp-content/themes/fujiwara_theme/images/sitetitle01.png'],
  funtool: ['fun.png', 'png', 'dark', 'https://funtool.jp/wp-content/themes/funtool-new/images/common/logo-w.png'],
  geecrack: ['gee.svg', 'svg', 'dark', 'https://www.geecrack.com/'],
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
