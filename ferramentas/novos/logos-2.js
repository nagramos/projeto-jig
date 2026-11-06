// Logos que não estavam nas páginas dos produtos: tirados das páginas iniciais dos sites.
// Uso: node ferramentas/novos/logos-2.js <pasta com os arquivos baixados>
import fs from 'node:fs';
import path from 'node:path';
const ORIGEM = process.argv[2];
const LOGOS = {
  'abu-garcia': ['abu.png', 'png', 'dark', 'https://abugarcia.jp/cdn/shop/files/logo.png?v=1773371666&width=600'],
  apia: ['apia.svg', 'svg', 'light', 'https://www.apiajapan.com/ (símbolo #logo do site, cor ajustada para #1a1a1a)'],
  arms: ['arms.png', 'png', 'dark', 'https://arms-sw.jp/wp/wp-content/uploads/hpb-media/img/image51.png'],
  arukazik: ['aruka.jpg', 'jpg', 'light', 'https://arukazik.com/wp/wp-content/uploads/2019/10/company_c.jpg'],
  bliss: ['bliss.jpg', 'jpg', 'light', 'https://www.blissjig.com/blissrogo1.jpg'],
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
