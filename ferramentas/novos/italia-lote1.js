// Itália, lote 1 (pesquisa do ChatGPT de 2026-11-11): Artificiali Custom Lab, Talisman Lures, AQS (Acqua Sport Sud),
// Herakles (Colmic) e PantoFish. Regras: só pesos ≤ 60 g; só jigs metálicos; país = origem da marca.
// Rodar:  node ferramentas/novos/italia-lote1.js
// O script pode ser rodado de novo: baixa as fotos e logos que faltam (os sites italianos podem estar
// bloqueados em alguns ambientes; nesse caso o cadastro fica sem foto e é completado na próxima execução).
// Fora desta importação (ver tabela "descartadas" do GPT): Jatsui (falta link individual do produto),
// Jigging Pro, T-Fishing Extreme, Aquarius/Kenbu (origem italiana não comprovada) e as já cadastradas (Molix, Nomura, Rapture, Seaspin, Seika).
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, PUBLIC, baixar, lerJson, gravarJson } from '../lib/comum.js';

const ajusta = (fab, slug, fn) => { const a = path.join(DATA, 'jigs', fab, slug + '.json'); const j = lerJson(a); fn(j); gravarJson(a, j); };

/** Cadastra o fabricante (país IT) e tenta baixar o logo, se houver endereço. */
async function marca(m) {
  gravarFabricante({ id: m.id, name: m.name, nameJa: null, country: 'IT', website: m.site, summary: m.summary, history: '' });
  const a = path.join(DATA, 'manufacturers', m.id + '.json'); const d = lerJson(a);
  const destino = path.join(PUBLIC, 'images/manufacturers', m.id, 'logo.png');
  if (m.logoUrl && !fs.existsSync(destino)) {
    try {
      const buf = await baixar(m.logoUrl, { binario: true });
      fs.mkdirSync(path.dirname(destino), { recursive: true });
      await sharp(buf).resize({ width: 600, height: 600, fit: 'inside', withoutEnlargement: true }).png().toFile(destino);
    } catch (e) { console.log(`   ! logo ${m.id}: ${e.message}`); }
  }
  Object.assign(d, {
    country: 'IT', countrySource: m.countrySource || 'declarada', manufacturingCountry: null, headquarters: m.sede,
    logo: fs.existsSync(destino) ? `/images/manufacturers/${m.id}/logo.png` : (d.logo || null),
    logoBg: m.logoBg || 'light', logoSource: fs.existsSync(destino) ? 'Site oficial da marca' : null,
    links: { website: m.site },
  });
  gravarJson(a, d);
}

// ---------- Artificiali Custom Lab (Placanica, Calabria) ----------
await marca({ id: 'artificiali-custom-lab', name: 'Artificiali Custom Lab', site: 'https://www.artificialicustomlab.it/', sede: 'Placanica, Calabria, Itália',
  summary: 'Marca artesanal da Calábria (Placanica), com loja própria. Aqui está o microjig de ferro zincado da linha de jigging vertical.' });
await gravarModelo({ fab: 'artificiali-custom-lab', slug: 'microjig', name: 'MicroJig', url: 'https://www.artificialicustomlab.it/negozio/saltwater/vertical/jig/microjig/microjig/',
  sizes: [{ weightG: 7, lengthMm: 40 }], colors: [], galeria: [], description: '', features: [] });
ajusta('artificiali-custom-lab', 'microjig', j => {
  j.description.pt = 'Microjig artesanal de ferro zincado, 7 g e 40 mm, da linha de jigging vertical. A página oficial oferece variantes de cor num seletor, mas os nomes não foram lidos; as fotos também ficam para conferir no site.';
});

// ---------- Talisman Lures (Savona, Ligúria) ----------
await marca({ id: 'talisman-lures', name: 'Talisman Lures', site: 'https://www.talismanlures.it/', sede: 'Savona, Ligúria, Itália',
  summary: 'Marca artesanal de Egidio Lo Vece, de Savona (Ligúria), com loja própria. Aqui está o metal jig Cast.' });
await gravarModelo({ fab: 'talisman-lures', slug: 'cast', name: 'Cast', url: 'https://www.talismanlures.it/shop/cast/cast/',
  sizes: [{ weightG: 35 }], colors: [], galeria: [], description: '', features: [] });
ajusta('talisman-lures', 'cast', j => {
  j.description.pt = 'Metal jig artesanal para arremesso. A descrição da loja diz 35 g, mas o campo de informações adicionais diz 40 g: cadastrado 35 g até o fabricante confirmar. Cores: várias, incluindo espelhado e faixas glow, algumas sob encomenda; a página não lista nomes nem mostra foto isolada.';
});

// ---------- AQS (Acqua Sport Sud, Ragusa, Sicília) ----------
await marca({ id: 'aqs', name: 'AQS', site: 'https://www.acquasportsud.com/', sede: 'Ragusa, Sicília, Itália', logoUrl: 'https://www.acquasportsud.com/wp-content/uploads/2020/04/Logo-ACQUASPORT-AQS-340x156-NEW2.png',
  summary: 'Marca da Acqua Sport Sud, empresa de Ragusa (Sicília) com atividade desde 1986 (o ano é da empresa, não necessariamente da marca AQS). A empresa desenvolve produtos exclusivos com as marcas AQS e TRIAL e também distribui outras marcas.' });
await gravarModelo({ fab: 'aqs', slug: 'cobia-jig', name: 'Cobia Jig AQS — New Edition', url: 'https://www.acquasportsud.com/cobia-jig-aqs/',
  sizes: [[10, 48], [20, 60], [30, 65], [40, 70], [60, 75]].map(([weightG, lengthMm]) => ({ weightG, lengthMm })), colors: [], galeria: [], description: '', features: [] });
ajusta('aqs', 'cobia-jig', j => {
  j.description.pt = 'Metal jig da linha AQS em edição nova, com nova gama de cores (nomes não informados na página). Pesos 10, 20, 30, 40 e 60 g, com comprimentos de 48, 60, 65, 70 e 75 mm. Vendido por revendedores autorizados; a disponibilidade deve ser pedida a eles.';
});

// ---------- Herakles (Colmic Italia, Reggello, Toscana) ----------
const HB = 'https://herakles-fishing.it/';
await marca({ id: 'herakles', name: 'Herakles', site: HB + 'en', sede: 'Reggello (Florença), Toscana, Itália', logoUrl: HB + 'assets/images/herakles-logo.png',
  summary: 'Marca de jigging da Colmic Italia (Reggello, Toscana). Marca industrial, maior que os artesanais do catálogo, com localizador de revendedores no site.' });
await gravarModelo({ fab: 'herakles', slug: 'keen-jig', name: 'Keen Jig', url: HB + 'en/product/keen-jig',
  sizes: [7, 14, 21, 28, 42].map(weightG => ({ weightG })), galeria: [HB + 'uploads/product/images/variants/KEEN-JIG_v_1.jpg'],
  colors: ['1', '2', '3', '4', '5', '8', '9'].map(n => ({ code: n, name: `COL. ${n}`, image: null, fonte: HB + 'en/product/keen-jig' })), description: '', features: [] });
ajusta('herakles', 'keen-jig', j => { j.description.pt = 'Metal jig da Herakles, pesos de 7 a 42 g. A página lista as cores por código (COL. 1 a 9, sem 6 e 7); a foto mostrada é a da primeira variante.'; });
await gravarModelo({ fab: 'herakles', slug: 'kutter-jig', name: 'Kutter Jig', url: HB + 'en/product/kutter-jig',
  sizes: [8, 15, 21, 29, 45].map(weightG => ({ weightG })), galeria: [HB + 'uploads/product/images/variants/KUTTER-JIG_v_1.jpg'],
  colors: ['Acciuga', 'Pink Sarda', 'Trishad', 'Muggine Magma', 'Golden Shad', 'Holo Magma', 'Pelagic Pearl', 'Holochart Evo', 'Sardina Evo']
    .map((name, i) => ({ code: String(i + 1).padStart(2, '0'), name, image: null, fonte: HB + 'en/product/kutter-jig' })), description: '', features: [] });
ajusta('herakles', 'kutter-jig', j => { j.description.pt = 'Metal jig da Herakles, pesos de 8 a 45 g, com cores de nomes italianos (acciuga = anchova, sarda e sardina = sardinha, muggine = tainha). A foto mostrada é a da primeira variante.'; });
await gravarModelo({ fab: 'herakles', slug: 'cross-jig', name: 'Cross Jig', url: HB + 'en/product/cross-jig',
  sizes: [{ weightG: 60 }], galeria: [HB + 'uploads/product/images/variants/CROSS-JIG_v_1.jpg'],
  colors: ['2', '4', '5', '7', '8'].map(n => ({ code: n, name: `COL. ${n}`, weightsG: [60], image: null, fonte: HB + 'en/product/cross-jig' })), description: '', features: [] });
ajusta('herakles', 'cross-jig', j => { j.description.pt = 'Metal jig da Herakles. A família vai de 60 a 180 g (60, 80, 120, 150 e 180); aqui está só o de 60 g. Cores por código (COL. 2, 4, 5, 7 e 8). A foto mostrada é a da variante de 60 g, COL. 2.'; });

// ---------- PantoFish (Sicília) ----------
await marca({ id: 'pantofish', name: 'PantoFish', site: 'https://pantofish.it/', sede: 'Sicília, Itália', logoUrl: 'https://pantofish.it/shop/wp-content/uploads/2024/11/logo-sito-bianco.png', logoBg: 'dark', countrySource: 'declarada_sem_prova',
  summary: 'Projeto de Maurizio Alfieri, da Sicília, com loja própria. Confiança média: não há prova de que a marca fabrique os microjigs (a categoria "By PantoFish" da loja não os lista), então a autoria precisa de revisão. A loja cita entregas na Itália; envio ao Brasil não documentado.' });
const PF = 'https://pantofish.it/shop/prodotto/';
for (const [slug, name, w, path_, pt] of [
  ['micro-jig-3-2g', 'Micro Jig 3,2 g', 3.2, 'micro-jig-3-2-gr-pantofish/', 'Microjig de 3,2 g vendido em kit de 5 unidades (8,50 €).'],
  ['micro-jig-4-5g', 'Micro Jig 4,5 g', 4.5, 'micro-jig-45-gr/', 'Microjig de 4,5 g vendido em kit de 4 unidades (8,90 €), em cores variadas (multicolor; sem nomes na página).'],
  ['micro-jig-argento-7g', 'Micro Jig Argento 7 g', 7, 'micro-jig-argento-7-gr/', 'Microjig prateado (argento) de 7 g, vendido por unidade (3,90 €).'],
]) {
  await gravarModelo({ fab: 'pantofish', slug, name, url: PF + path_, sizes: [{ weightG: w }], galeria: [], description: '', features: [],
    colors: slug.includes('argento') ? [{ code: '01', name: 'Argento (Silver)', image: null, fonte: PF + path_ }] : [] });
  ajusta('pantofish', slug, j => { j.description.pt = pt + ' Preços da loja em 2026-11-11; a origem de fabricação do jig não está comprovada.'; });
}
