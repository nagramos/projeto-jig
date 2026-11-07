// Logos do 5º lote (Jungle Gym, Madness, Mangrove, Mc Works', Mg-CRAFT, O.S.P e ON THE BLUE).
// Uso: node ferramentas/novos/logos-5.js <pasta com os arquivos>
import fs from 'node:fs';
import path from 'node:path';
const ORIGEM = process.argv[2];
const LOGOS = {
  'jungle-gym': ['jg.svg', 'svg', 'light', 'https://junglegym-world.net/wp-content/themes/junglegym/img/logo.svg'],
  madness: ['mad.png', 'png', 'light', 'https://www.madness.co.jp/c/wp-content/uploads/madness_logoicon.png'],
  'mangrove-studio': ['mangrove.gif', 'gif', 'light', 'https://mangrove-studio.com/mangrove_s/img/m_logo.gif'],
  'mc-works': ['mc.svg', 'svg', 'dark', 'https://www.mcworks.jp/wp-content/themes/mc_works/images/logo.svg'],
  'mg-craft': ['mgc.jpg', 'jpg', 'light', 'https://mg-craft.co.jp/image/top_logobar.jpg'],
  osp: ['osp-w.png', 'png', 'dark', 'https://www.o-s-p.net/img/osplogo_white.png'],
  'on-the-blue': ['otb.png', 'png', 'light', 'https://ontheblue.jp/img/common/header_logo.png'],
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
