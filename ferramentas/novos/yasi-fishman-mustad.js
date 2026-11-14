// Nov/2026, a pedido do dono: YASI (Abu Dhabi), Fishman Sting (África do Sul) e cores da Mustad Tracershot Jig.
// Fontes: yasi.abudhabi (Wix; cada cor é um banner "foto + código + nome + pesos"), fishmantackle.co.za (Wix) e mustad-fishing.com (swatches).
// Os recortes/fotos locais ficam em ferramentas/brutos/yasi-fishman/. Pesos > 60 g ficam de fora (YASI Deep Fallen Slow e Slim: 100–280 g).
// A YASI só publica os pesos como faixa (ex.: "15G - 30G / 45G - 60G"); aqui constam os valores impressos nos banners.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, PUBLIC, RAIZ, lerJson, gravarJson, baixar, pausa } from '../lib/comum.js';
const B = path.join(RAIZ, 'ferramentas/brutos/yasi-fishman') + '/';

async function logo(id, arqOrigem, bg, fonte) {
  const dest = path.join(PUBLIC, 'images/manufacturers', id, 'logo.png');
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  await sharp(fs.readFileSync(B + arqOrigem)).trim().png().toFile(dest);
  const a = path.join(DATA, 'manufacturers', id + '.json'); const d = lerJson(a);
  Object.assign(d, { logo: `/images/manufacturers/${id}/logo.png`, logoBg: bg, logoSource: fonte });
  gravarJson(a, d);
}

// ---------- YASI ----------
gravarFabricante({ id: 'yasi', name: 'YASI', country: 'AE', website: 'https://www.yasi.abudhabi/',
  summary: 'Marca de equipamentos de pesca de Abu Dhabi (Emirados Árabes Unidos), com varas, iscas e jigs desenvolvidos pelo laboratório próprio, pensados para o mar e os peixes da região do Golfo.' });
{ const a = path.join(DATA, 'manufacturers/yasi.json'); const d = lerJson(a); Object.assign(d, { headquarters: 'Abu Dhabi, Emirados Árabes Unidos', countrySource: 'declarada', manufacturingCountry: null }); gravarJson(a, d); }
await logo('yasi', 'yasi-logo.png', 'dark', 'Site oficial da marca');
const Y = 'https://www.yasi.abudhabi/';
const cores = (lista, pesos, pre) => lista.map(([arq, code, name, tags]) => ({ code, name, nameJa: null, weightsG: pesos, image: B + arq, tags: tags || [] }));
const GL = ['glow'];

await gravarModelo({ fab: 'yasi', slug: 'garfa-metal-jig', name: 'Garfa Metal Jig', url: Y + 'qarfa-main-jigs', sizes: [{ weightG: 30 }, { weightG: 50 }],
  colors: cores([['qarj-obs.jpg', 'OBS', 'Orange Black Spoty'], ['qarj-ssg.jpg', 'SSG', 'Silver Stripes Glow', GL], ['qarj-st.jpg', 'ST', 'Spotted Trevally'], ['qarj-mcs.jpg', 'MCS', 'Multi Color Stripes'], ['qarj-ggg.jpg', 'GGG', 'Golden Green Glow', GL]], [30, 50]),
  galeria: [B + 'garfa-hero.jpg'], description: '', features: [] });
await gravarModelo({ fab: 'yasi', slug: 'mahi-slow-jig', name: 'Mahi Slow Jig', url: Y + 'mahi-slow-jig', sizes: [{ weightG: 31 }, { weightG: 41 }],
  colors: cores([['yms-01.jpg', 'YMS-01', 'White Lemon'], ['yms-02.jpg', 'YMS-02', 'Spotted Trevally'], ['yms-03.jpg', 'YMS-03', 'Navy Spotted'], ['yms-04.jpg', 'YMS-04', 'Pink Glow Stripes', GL], ['yms-05.jpg', 'YMS-05', 'Green Glow Stripes', GL], ['yms-06.jpg', 'YMS-06', 'Silver Glow Stripes', GL]], [31, 41]),
  galeria: [B + 'mahi-hero.jpg'], description: '', features: [] });
await gravarModelo({ fab: 'yasi', slug: 'mahi-slim-jig', name: 'Mahi Slim Jig', url: Y + 'copy-of-semi-slow-jigs', sizes: [{ weightG: 32 }, { weightG: 42 }],
  colors: cores([['mahi-slim-01-blue-chrome.jpg', '01', 'Blue Chrome'], ['mahi-slim-02-pink-sardine.jpg', '02', 'Pink Sardine'], ['mahi-slim-03-silver-glow-strip.jpg', '03', 'Silver Glow Strip', GL], ['mahi-slim-04-white-tiger.jpg', '04', 'White Tiger'], ['mahi-slim-05-green-mahi.jpg', '05', 'Green Mahi'], ['mahi-slim-06-orange-black-spoty.jpg', '06', 'Orange Black Spoty']], [32, 42]),
  galeria: [B + 'slim-hero.jpg'], description: '', features: [] });
await gravarModelo({ fab: 'yasi', slug: 'anchovy-jig', name: 'Anchovy Jig', url: Y + 'yasi-anchovy-jig', sizes: [{ weightG: 15 }, { weightG: 30 }, { weightG: 45 }, { weightG: 60 }],
  colors: cores([['anchj-obs.jpg', 'OBS', 'Orange Black Spoty'], ['anchj-ssg.jpg', 'SSG', 'Silver Stripes Glow', GL], ['anchj-st.jpg', 'ST', 'Spotted Trevally'], ['anchj-gs.jpg', 'GS', 'Green Sardine'], ['anchj-bs.jpg', 'BS', 'Black Sardine'], ['anchj-ggg.jpg', 'GGG', 'Golden Green Glow', GL]], [15, 30, 45, 60]),
  galeria: [B + 'anchovy-hero.jpg'], description: '', features: [] });
await gravarModelo({ fab: 'yasi', slug: 'semi-slow-jig', name: 'Semi Slow Jig', url: Y + 'semi-slow-jigs', sizes: [{ weightG: 10 }, { weightG: 20 }, { weightG: 27 }, { weightG: 35 }, { weightG: 60 }],
  colors: cores([['yss-01.jpg', 'YSS-1', 'Green Sardine'], ['yss-02.jpg', 'YSS-2', 'Pink Sardine'], ['yss-03.jpg', 'YSS-3', 'Red Blue Sardine'], ['yss-04.jpg', 'YSS-4', 'Real Sardine'], ['yss-05.jpg', 'YSS-5', 'Yellow Sardine'], ['yss-06.jpg', 'YSS-6', 'Gray Mullet'], ['yss-07.jpg', 'YSS-7', 'Spotted Trevally', GL], ['yss-08.jpg', 'YSS-8', 'White Shell'], ['yss-09.jpg', 'YSS-9', 'White Shell (red dots)'], ['yss-10.jpg', 'YSS-10', 'Rainbow Orange'], ['yss-11.jpg', 'YSS-11', 'Orange Stripes Glow', GL], ['yss-12.jpg', 'YSS-12', 'Spotted Stripes Glow', GL]], [10, 20, 27, 35, 60]),
  galeria: [B + 'semi-hero.jpg'], description: '', features: [] });

const pt = {
  'garfa-metal-jig': 'Jig metálico compacto (garfa), de perfil pequeno e corpo arredondado e denso, que funciona bem em correnteza forte. Cai com um balanço plano, como isca morta (rear balance). Pesos de 30 a 50 g (a marca também faz de 80 a 100 g, que ficam fora do catálogo).',
  'mahi-slow-jig': 'Jig de desenho novo inspirado no dourado (mahi-mahi): responde ao menor movimento da vara e da manivela, imitando um peixe ferido. No jerk vibra e desliza para cima, rolando; na queda faz um balanço irregular lado a lado e muda o ritmo, o que funciona bem em correntes complexas. Recomenda-se vários puxões para cima e deixar cair até o fundo. Pesos de 31 e 41 g (o de 61 g fica fora do catálogo).',
  'mahi-slim-jig': 'Versão esguia do Mahi para jigging e casting do costão ao offshore, feita para imitar iscas naturais. A aleta superior dá ação vibrante e forte mesmo em recolhida rápida; ação lado a lado, com jigging rápido ou moderado. Pesos de 32 e 42 g, em seis cores.',
  'anchovy-jig': 'Jig de casting e jigging do costão ao offshore, feito para imitar a anchova (isca natural). O peso afilado atrás dá grande alcance de lançamento e uma nadada oscilante, mesmo em recolhida rápida; balança de lado a lado e agita a cauda no jerk, com jigging rápido ou moderado. Pesos de 15 a 30 g e de 45 a 60 g (a YASI publica só os extremos de cada faixa).',
  'semi-slow-jig': 'Jig semi-slow para peixes de fundo e carangídeos (trevally), imitando uma isca ferida que cai devagar. Em slow pitch de um quarto ou meia volta de manivela, sobe suave contra a correnteza e, na queda, desliza e balança num planeio contínuo, bem visível. Pesos de 10 a 20 g, 27 a 35 g e 60 g (o de 80 g fica fora do catálogo); 12 cores, algumas brilham no escuro.',
};
for (const [slug, texto] of Object.entries(pt)) {
  const a = path.join(DATA, 'jigs/yasi', slug + '.json'); const j = lerJson(a);
  j.description.pt = texto; j.status = 'extracted';
  if (j.images.gallery.length) { j.images.main = j.images.gallery[0]; j.images.gallery = []; } // destaque = foto de produto da página
  if (slug === 'semi-slow-jig') j.images.main = j.colors[0].image; // a foto de capa da página é um detalhe de perto
  gravarJson(a, j);
}

// ---------- FISHMAN ----------
gravarFabricante({ id: 'fishman', name: 'FISHMAN', country: 'ZA', website: 'https://www.fishmantackle.co.za/',
  summary: 'Marca de pesca da Fishman Tackle Wholesalers (África do Sul), com varas, iscas, anzóis e acessórios; a mesma empresa distribui a Hearty Rise.' });
{ const a = path.join(DATA, 'manufacturers/fishman.json'); const d = lerJson(a); Object.assign(d, { countrySource: 'declarada', manufacturingCountry: null }); gravarJson(a, d); }
await logo('fishman', 'fishman-logo.png', 'dark', 'Site oficial da marca');
const W = 'https://static.wixstatic.com/media/14905d_';
const fc = (i, name, id, tags) => ({ code: String(i).padStart(2, '0'), name, nameJa: null, weightsG: [10, 15, 20, 30, 40], image: W + id + '~mv2.png', tags: tags || [] });
await gravarModelo({ fab: 'fishman', slug: 'sting', name: 'Sting', url: 'https://www.fishmantackle.co.za/product-page/sting', sizes: [10, 15, 20, 30, 40].map(weightG => ({ weightG })),
  colors: [fc(1, 'Black Silver', '6c0674b28a17490e9ff9a870a791ff58'), fc(2, 'Candy', 'd315d55668fd495584382d49f3bde866', ['glow']), fc(3, 'Blue', '2b472a32232849b09478fe73face85b2'), fc(4, 'Blue Pink', 'a517b66c267240d4b4ba45c04e016524'), fc(5, 'Pink', '8c9e986abf804de3bbce88ade1d8a3f4'), fc(6, 'Bunker', '2e560a2c032d46958efdf068bf9e7a63'), fc(7, 'Blue Mackerel', 'cc671b2f1d874260b771bb6411c663fd'), fc(8, 'Red Eye Sardine', 'd2c3adb32a9c47e1848f3167c3d003f5')],
  galeria: [], description: '', features: [] });
{ const a = path.join(DATA, 'jigs/fishman/sting.json'); const j = lerJson(a);
  j.description = { ja: '', en: "Fishman's Sting is a micro jig suited to light tackle jigging for smaller benthic species and all types of baitfish. Exhibiting a realistic falling leaf swimming action and flash, almost all fish find this bait irresistible.", pt: 'Micro jig para pesca leve (light jigging) de peixes de fundo menores e de todo tipo de peixe que se alimenta de iscas pequenas. Tem uma nadada realista de folha caindo e muito brilho (flash), e quase todo peixe acha a isca irresistível. Pesos de 10, 15, 20, 30 e 40 g; oito cores.' };
  gravarJson(a, j); }

// ---------- MUSTAD Tracershot Jig: cores ----------
{
  const html = await baixar('https://mustad-fishing.com/no/products/mjig07');
  const sw0 = [...html.matchAll(/aria-label="Choose color ([^"]+)"[^>]*><img alt="[^"]*" src="([^"]+)"/g)].map(m => [m[1].replace(/&amp;/g, '&'), m[2].replace(/&amp;/g, '&').replace(/[?&]width=\d+/, '').replace(/\?v=/, '?v=')]);
  const vistos = new Set(); const sw = sw0.filter(([n]) => !vistos.has(n) && vistos.add(n)); // o carrossel repete as cores
  const a = path.join(DATA, 'jigs/mustad/tracershot-jig.json'); const j = lerJson(a);
  const pesos = j.sizes.map(s => s.weightG);
  const pasta = path.join(PUBLIC, 'images/jigs/mustad/tracershot-jig');
  j.colors = [];
  for (const [i, [nome, url]] of sw.entries()) {
    const code = String(i + 1).padStart(2, '0'); const arq = `${code.padStart(3, '0')}.webp`;
    let image = null;
    try { const buf = await baixar(url + (url.includes('?') ? '&' : '?') + 'width=800', { binario: true }); await sharp(buf).resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toFile(path.join(pasta, arq)); image = `/images/jigs/mustad/tracershot-jig/${arq}`; } catch (e) { console.log('foto mustad', nome, e.message); }
    j.colors.push({ code, nameJa: null, name: nome, nameReviewed: false, tags: /glow/i.test(nome) ? ['glow'] : [], isNew: false, weightsG: pesos, image, sourceImage: url, jan: [] });
    await pausa(150);
  }
  gravarJson(a, j);
  console.log('mustad tracershot:', j.colors.length, 'cores', j.colors.filter(c => c.image).length, 'fotos');
}
