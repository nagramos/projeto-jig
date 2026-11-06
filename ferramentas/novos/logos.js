// Logos dos fabricantes novos (endereços tirados das páginas dos sites).
import fs from 'node:fs';
import path from 'node:path';
import { DATA, PUBLIC, lerJson, gravarJson, baixar } from '../lib/comum.js';
const LOGOS = {
  adusta: ['https://static.wixstatic.com/media/dedf3a_311b6bd8930249a5836b80cf2570f68f~mv2.png', 'light'],
  alphatackle: ['https://www.alphatackle.com/wp/wp-content/uploads/2022/10/logo.svg', 'light'],
  aquawave: ['https://vivanet.co.jp/wordpress/wp-content/themes/vivanet/common/img/logo_aquawave.png', 'light'],
  'basic-japan': ['https://basicjapan.jp/img/common/logo.png', 'light'],
  bassday: ['https://www.bassday.co.jp/wp-content/uploads/2026/08/bassday_logo-scaled.png', 'light'],
  boostup: ['https://boostup.co.jp/cdn/shop/files/logo_boostup-white.png?v=1698650668&width=600', 'dark'],
  araka: ['https://araka-official.com/cdn/shop/files/whitelogo_2x_f0f3f297-7311-4fba-aa9f-0faa18506881_400x.png?v=1623225254', 'dark'],
};
for (const [id, [url, bg]] of Object.entries(LOGOS)) {
  try {
    const buf = await baixar(url, { binario: true });
    const ext = /\.svg/.test(url) ? 'svg' : 'png';
    const dir = path.join(PUBLIC, 'images/manufacturers', id); fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'logo.' + ext), buf);
    const arq = path.join(DATA, 'manufacturers', id + '.json'); const m = lerJson(arq);
    gravarJson(arq, { ...m, logo: `/images/manufacturers/${id}/logo.${ext}`, logoBg: bg, logoSource: url });
    console.log('✓', id, buf.length);
  } catch (e) { console.log('✗', id, e.message); }
}
