// MSJIGS (Grécia): Iwashi Jig 25 g e, vendido na mesma loja sob a marca JYG PRO FISHING, o Mycro Jygs 7/14 g.
// (Lite Game 50 g já estava cadastrado; o Wyld 20/60 g da JYG Pro também já existia.)
import path from 'node:path';
import { gravarModelo } from './montar.js';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';

const IW = 'https://msjigs.gr/shop/texnita-dolomata/shore-jigging/iwashi/iwashi-jig-25g/';
const MY = 'https://msjigs.gr/shop/texnita-dolomata/shore-jigging/jyg-pro-mycro-jigs/jyg-pro-mycro-jygs-7-14-g/';
const U = 'https://msjigs.gr/wp-content/uploads/2025/';
const cor = (code, name, image) => ({ code, name, nameJa: null, weightsG: [25], image: image ? U + '01/' + image : null });
await gravarModelo({ fab: 'msjigs', slug: 'iwashi-jig', name: 'Iwashi Jig', url: IW, sizes: [{ weightG: 25 }],
  colors: [cor('01', 'Freeliner Glow'), cor('02', 'Freeliner Neon'), cor('03', 'Freeliner Gylos'), cor('04', 'Mackerel', 'IWASGI-25g-04.-MACKEREL-scaled.webp'), cor('05', 'Silver Dots'), cor('06', 'Golden Dots'), cor('07', 'Purple Dots'),
    cor('08', 'Gylos Orange', 'IWASGI-25g-08.-GYLOS-ORANGE-scaled.webp'), cor('09', 'Gylos Gold', 'IWASGI-25g-09.-GYLOS-GOLD-scaled.webp'), cor('10', 'Gylos Black', 'IWASGI-25g-10.-GYLOS-BLACK-scaled.webp'), cor('11', 'Mosaic'), cor('12', 'Mosaic Special Edition'), cor('13', 'Omu'), cor('14', 'Pink Gold', 'IWASGI-25g-14.-PINK-GOLD-scaled.webp'), cor('15', 'Tropi'), cor('16', 'Orange Zebra')],
  galeria: [U + '01/IWASGI-25g-COVER-PIC-02-version-02-scaled.webp'], description: '', features: [] });
{ const a = path.join(DATA, 'jigs/msjigs/iwashi-jig.json'); const j = lerJson(a);
  j.description = { ja: '', en: '', pt: 'A linha de jigs artesanais Iwashi (MSJIGS, Grécia) é feita para a pesca de costa (shore slow) e para light jigging de barco. 25 g, em 16 cores artesanais (Freeliner, Mackerel, Silver, Golden e Purple Dots, Gylos, Mosaic e outras), com preços de €10,50 a €19,50 na loja (as cores Mosaic são as mais caras). Só algumas cores têm foto própria na página; nas demais vale a foto de capa.' };
  j.images = { main: j.images.main, gallery: j.images.gallery }; gravarJson(a, j); }
await gravarModelo({ fab: 'jyg-pro-fishing', slug: 'mycro-jygs', name: 'Mycro Jygs', url: MY, sizes: [{ weightG: 7 }, { weightG: 14 }],
  colors: [{ code: '01', name: 'Pink', nameJa: null, weightsG: [7, 14], image: U + '09/MYCRO_-_Pink_1800x1800.png' }, { code: '02', name: 'Pink Crackle', nameJa: null, weightsG: [7, 14], image: U + '09/MYCRO_-_Pink_Crackle_1800x1800.png' }],
  galeria: [], description: '', features: [] });
{ const a = path.join(DATA, 'jigs/jyg-pro-fishing/mycro-jygs.json'); const j = lerJson(a);
  j.description = { ja: '', en: '', pt: 'Micro jigs inovadores com acabamento fosforescente (glow), feitos para pesca com pouca luz e em grandes profundidades. Construção wire-through (fio passante) resistente e revestimento de resina epóxi, que dá brilho e proteção duradoura. Imitam o movimento natural da presa na queda (ação "fluttering") e servem para muitos peixes, de água doce e salgada. 7 e 14 g, 2 cores (Pink e Pink Crackle); preço de €11 a €12 na loja da MSJIGS, que os vende da marca JYG PRO FISHING.' };
  gravarJson(a, j); }
