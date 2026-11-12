// Ásia, lote 2 (instruções do GPT de 2026-11-12): RYOKO Tackle (TH, 6 jigs) e ZEST (TW, 1 jig com 3 pesos). Só pesos ≤ 60 g.
// Fora: GFF Fishing Gear (loja de motores de popa, barcos e pesca que também revende Daiwa/Shimano/Abu Garcia/Hidea; jigs genéricos com carimbo "GFF": decisão do dono),
//   RYOKO Power Full 80 g e pesos acima de 60 g de ZEST.   Rodar:  node ferramentas/novos/asia-2.js   (pode ser repetido)
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';

const marca = (f, extra) => { gravarFabricante(f); const a = path.join(DATA, 'manufacturers', f.id + '.json'); const d = lerJson(a);
  Object.assign(d, { country: f.country, countrySource: 'declarada', manufacturingCountry: null, logoSource: 'Site oficial da marca', ...extra, links: { website: f.website } }); gravarJson(a, d); };
const S = 'https://nqzcxrfnfykzgxtvjjdy.supabase.co/storage/v1/object/public/product-media/';
const cores = (n, so = null) => (so || Array.from({ length: n }, (_, i) => i + 1)).map(k => ({ code: String(k).padStart(2, '0'), name: `No.${k}`, nameJa: null }));

// ---------- RYOKO Tackle (TH) ----------
marca({ id: 'ryoko-tackle', name: 'RYOKO Tackle', country: 'TH', website: 'https://www.ryokotackle.com/', summary: 'Marca tailandesa de jigs e iscas da T.R.Y. Fishing Tackle Co., Ltd., de Bang Phli (Samut Prakan), com loja própria. A fabricação na Tailândia não está comprovada.', history: '' },
  { logo: '/images/manufacturers/ryoko-tackle/logo.png', logoBg: 'light', headquarters: 'Bang Phli, Samut Prakan, Tailândia' });
const RY = [
  ['chibibi', 'RYOKO Chibibi', 'ryoko-chibibi', S + 'a4ec59bb-eda5-44ce-8cf1-97e7113229a0/media/1781337284858-pnhqd73bu7m.jpg', [[20, 75], [40, 90]], [], 'Jig compacto de 20 g (75 mm) e 40 g (90 mm).'],
  ['chabibo', 'RYOKO Chabibo', 'ryoko-chabibo', S + '9fc0dade-f9cf-4b85-8de3-208dd255bf46/media/1781337379169-bq972z119qk.jpg', [[60, 85]], [], 'Jig de 60 g (85 mm), com assist hook de saia de fibras.'],
  ['power-drip', 'RYOKO Power Drip', 'ryoko-power-drip', S + '8c6eff9d-8827-4632-9e94-fcd2343c7486/media/1781335822796-6hduf4kvmsd.jpg', [[60, 71]], cores(0, [1, 3]), 'Jig de 60 g (71 mm); as cores No.1 e No.3 têm brilho.'],
  ['power-full', 'RYOKO Power Full', 'ryoko-power-full', S + '80dd767d-8c80-4766-8f42-7342d4a9c6ce/media/1781337461481-gme390z99su.jpg', [[60, 85]], cores(8), 'Jig de 60 g (85 mm), 8 cores. A linha tem também 80 g (92 mm), não cadastrado (acima de 60 g).'],
  ['strike-jigging-lure-v2', 'RYOKO Strike Jigging Lure V.2', 'ryoko-strike-v-2', S + 'bc6a005a-11df-4cb3-8eba-95d61b64d9f5/media/1781335933946-m79dlhkqw1.jpg', [[30, 60], [40, 64]], cores(5), 'Jig slow de 30 g (60 mm) e 40 g (64 mm), 5 cores com fibras luminosas.'],
  ['power-drop', 'RYOKO Power Drop', 'ryoko-power-drop', S + '360cef8c-2bc4-4093-84f5-70494c7fb82d/media/1781335733752-mxnywsvlkmc.jpg', [[40, null], [60, 100]], cores(8), 'Jig de 40 g e 60 g (100 mm), 8 cores (as No.1 e No.5 são luminosas). O comprimento do de 40 g não foi cadastrado: as fontes se contradizem.'],
];
for (const [slug, name, handle, foto, tam, cs, pt] of RY) {
  const pesos = tam.map(t => t[0]);
  await gravarModelo({ fab: 'ryoko-tackle', slug, name, url: `https://www.ryokotackle.com/products/${handle}`, urls: [], sizes: tam.map(([weightG, lengthMm]) => ({ weightG, lengthMm })),
    colors: cs.map(c => ({ ...c, weightsG: pesos, image: null })), galeria: [foto], description: '', features: [] });
  const a = path.join(DATA, 'jigs', 'ryoko-tackle', slug + '.json'); const j = lerJson(a);
  j.description = { ja: '', en: '', pt: `${pt} Não há foto por cor na página do fabricante.` };
  j.semFotoIlustrativa = true; // sem foto por cor: os cartões de cor mostram só o código, sem repetir a foto do modelo
  gravarJson(a, j);
}

// ---------- ZEST (TW) ----------
marca({ id: 'zest', name: 'ZEST', country: 'TW', website: 'https://starlit-fishing.com.tw/', summary: 'Marca própria de jigs da Taiwan Starlit Trade (Xizhi, Nova Taipé), distribuidora de pesca que existe desde 1990 e registrou a marca ZEST em 2023. "Japanese Style" no nome é estilo, não origem. A fabricação em Taiwan não está comprovada.', history: '' },
  { logo: '/images/manufacturers/zest/logo.png', logoBg: 'light', headquarters: 'Xizhi, Nova Taipé, Taiwan' });
const U = 'https://starlit-fishing.com.tw/wp-content/uploads/2020/08/';
const ZC = [ // código, nome original, pesos, foto
  ['SS33', '粉紅SS33', [30, 40, 60], U + 'ZE001-01_1-12.jpg'], ['HS30', '紫背HS30', [30, 60], U + 'ZE001-01_1-9.jpg'], ['GL33', '粉紅夜光肚GL33', [30, 40, 60], U + 'ZE001-01_1-3.jpg'],
  ['HL31', '黑背直紋HL31', [30, 40, 60], U + 'ZE001-01_1-8.jpg'], ['SF31', '黑背橫紋SF31', [30, 40, 60], U + 'ZE001-01_1-11.jpg'], ['HB30', '藍背HB30', [30, 40, 60], U + 'ZE001-01_1-7.jpg'],
  ['SS30', '藍背SS30', [40, 60], U + 'ZE001-01_1-13.jpg'], ['HB33', '粉紅HB33', [40, 60], U + 'ZE001-41_1-12.jpg'],
];
const P = 'https://starlit-fishing.com.tw/product/';
await gravarModelo({ fab: 'zest', slug: 'metal-jig', name: 'ZEST Metal Jig', nameJa: null, url: P + 'zest-%E9%90%B5%E6%9D%BF%E8%B7%AF%E4%BA%9E-16%E8%89%B2-30g/',
  urls: [P + 'zest-%E9%90%B5%E6%9D%BF%E8%B7%AF%E4%BA%9E-16%E8%89%B2-40g/', P + 'zest-%E9%90%B5%E6%9D%BF%E8%B7%AF%E4%BA%9E-16%E8%89%B2-60g/'],
  sizes: [{ weightG: 30 }, { weightG: 40 }, { weightG: 60 }],
  colors: ZC.map(([code, nome, w, img]) => ({ code, name: nome, nameJa: null, weightsG: w, image: img })),
  galeria: [U + 'ZE001-01_1-1.jpg', U + 'ZE001-01_1-2.jpg'], description: '', features: [] });
{ const a = path.join(DATA, 'jigs', 'zest', 'metal-jig.json'); const j = lerJson(a);
  j.name = 'ZEST Metal Jig (鐵板路亞)'; j.images.main = j.images.gallery[0];
  j.description = { ja: '', en: '', pt: 'Metal jig da ZEST para arremesso da costa e pesca de barco, para peixe-sabre (tachiuo), bonito e outros predadores. Cadastrado só em 30, 40 e 60 g (a linha vai até 370 g). 8 cores com o nome original em chinês; nem toda cor existe em todo peso, conforme a página de cada peso. Fotos das cores e da galeria da própria loja.' }; gravarJson(a, j); }
