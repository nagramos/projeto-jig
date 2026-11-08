// Lote internacional 01 (Austrália e Coreia): só modelos de metal jig até 60 g com página oficial, pesos e fotos confirmados.
// Halco, Nomad Design, Ocean's Legacy (lojas Shopify, lidas pelo JSON público de cada produto) e Cat's Claw (WooCommerce).
// País = país de ORIGEM DA MARCA (campo "country" do fabricante). País de fabricação fica nulo (não comprovado).
import fs from 'node:fs';
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, baixar, lerJson, gravarJson, pausa } from '../lib/comum.js';

const J = async u => JSON.parse(await baixar(u)); // leitura de JSON público das lojas
const tx = s => (s || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&rsquo;/g, "'").replace(/\s+/g, ' ').trim();
const fabricanteComPais = (f, extra = {}) => {
  gravarFabricante(f);
  const a = path.join(DATA, 'manufacturers', f.id + '.json'); const d = lerJson(a);
  d.country = f.country; d.manufacturingCountry = null; Object.assign(d, extra); gravarJson(a, d);
};
const corDe = (v, pesoRe) => { const t = v.title.replace(pesoRe, '').trim(); const m = t.match(/^([A-Z]{1,2}\d+)\s+(.*)$/); return m ? { code: m[1], name: m[2] } : { code: null, name: t }; };

/** produtos: [{ w, handle, base, colors:[{code,name,image}], url }] (um por peso) */
async function gravarFamilia({ fab, slug, name, nameJa = null, produtos, pt, en, urlGeral }) {
  const pesos = produtos.map(p => p.w).sort((a, b) => a - b);
  const colors = produtos.flatMap(p => p.colors.map(c => ({ code: `${p.w}-${c.code || c.name.replace(/[^\w]+/g, '-')}`, name: c.name, nameJa: null, weightsG: [p.w], image: c.image, fonte: p.url })));
  await gravarModelo({ fab, slug, name, nameJa, url: urlGeral || produtos[0].url, urls: produtos.map(p => p.url), sizes: pesos.map(w => ({ weightG: w })), colors, description: '', features: [] });
  const a = path.join(DATA, 'jigs', fab, slug + '.json'); const j = lerJson(a);
  j.description = { ja: '', en: en || '', pt: pt || '' };
  j.discontinued = false;
  if (produtos.length > 1) {
    j.versions = produtos.sort((x, y) => x.w - y.w).map(p => { const cs = j.colors.filter(c => c.weightsG[0] === p.w); return { id: `${p.w}g`, name: `${p.w} g`, nameJa: null, isNew: false, image: cs.find(c => c.image)?.image || null, sourceImage: null, url: p.url,
      sizes: [{ weightG: p.w, lengthMm: null, widthMm: null, priceJpy: null }], colors: cs }; });
    // lista geral: uma linha por cor, com todos os pesos em que ela existe (a foto é a do menor peso)
    const porNome = new Map();
    for (const c of j.colors) { const k = c.name; if (!porNome.has(k)) porNome.set(k, { ...c, weightsG: [] }); const u = porNome.get(k); u.weightsG.push(...c.weightsG); if (!u.image && c.image) u.image = c.image; }
    j.colors = [...porNome.values()].map(c => ({ ...c, weightsG: [...new Set(c.weightsG)].sort((x, y) => x - y) }));
  }
  gravarJson(a, j);
}
const imgDaVariante = (p, v) => (v.featured_image?.src) || p.images.find(i => i.id === v.image_id)?.src || null;

// ---------- Halco (AU) ----------
fabricanteComPais({ id: 'halco', name: 'Halco', nameJa: null, country: 'AU', website: 'https://halcotackle.com/',
  summary: 'Marca australiana de iscas e jigs para pesca esportiva. O cadastro registra só a origem da marca; o local de fabricação de cada modelo não está confirmado.', history: '' });
{
  const mj = (await J('https://halcotackle.com/products/karcass-micro-jig.json')).product;
  const por = new Map();
  for (const v of mj.variants) { const [cor, g] = v.title.split(' / '); const w = parseInt(g, 10); if (!por.has(w)) por.set(w, []); por.get(w).push({ ...corDe({ title: cor }, /$^/), image: imgDaVariante(mj, v) }); }
  await gravarFamilia({ fab: 'halco', slug: 'karcass-micro-jig', name: 'Karcass Micro Jig', urlGeral: 'https://halcotackle.com/products/karcass-micro-jig',
    produtos: [...por].map(([w, colors]) => ({ w, url: 'https://halcotackle.com/products/karcass-micro-jig', colors })),
    en: tx(mj.body_html), pt: 'Versão fina e de águas rasas do Karcass, para tackle leve. Pesos 5, 7, 10 e 12 g e 8 cores (cada uma com foto por peso).' });
  const kj = [];
  for (const w of [20, 40, 60]) { const h = w === 20 ? 'karcass' : `karcass-jig-${w}g`; const pr = (await J(`https://halcotackle.com/products/${h}.json`)).product;
    kj.push({ w, url: `https://halcotackle.com/products/${h}`, colors: pr.variants.map(v => ({ ...corDe(v, /$^/), image: imgDaVariante(pr, v) })) }); await pausa(300); }
  await gravarFamilia({ fab: 'halco', slug: 'karcass-jig', name: 'Karcass Jig', produtos: kj, en: '',
    pt: 'Jig da Halco em vários pesos (cadastrados 20, 40 e 60 g; a loja também tem 80, 120, 160 e 200 g). Oito cores por peso, com foto de cada uma.' });
}

// ---------- Nomad Design (AU) ----------
fabricanteComPais({ id: 'nomad-design', name: 'Nomad Design', nameJa: null, country: 'AU', website: 'https://www.nomadtackle.com.au/',
  summary: 'Marca australiana de iscas e jigs (Nomad Tackle); a origem está no histórico da própria marca. O local de fabricação não está confirmado.', history: '' });
{
  const col = (await J('https://www.nomadtackle.com.au/collections/jigs/products.json?limit=250')).products;
  const FAM = [['Buffalo Jr.', 'buffalo-jr', /^The Buffalo Jr\./, 'Jig micro Buffalo Jr.: 5, 8, 12, 16 e 20 g, em 8 cores por peso.'],
    ['Buffalo Jig', 'buffalo-jig', /^The Buffalo \d/, 'Jig de slow pitch (flatfall) com centro de gravidade no meio, que mantém uma queda ondulada longa e brilhante. Cadastrados 40 e 60 g; a página também vende pesos maiores.'],
    ['Gypsea Jig', 'gypsea-jig', /^The Gypsea/, 'Jig tradicional de deslize para trás (formato gota), de ação lenta a média; muda de direção quando se faz twitch. Cadastrados 40 e 60 g.'],
    ['Ridgeback Jig', 'ridgeback-jig', /^The Ridgeback/, 'Jig híbrido: funciona em slow pitch e em high pitch sem trocar de isca. Cadastrados 40 e 60 g.'],
    ['Streaker Jig', 'streaker-jig', /^The Streaker/, 'Jig de high pitch, feito para trabalho rápido e queda veloz. Cadastrado só o 60 g; os pesos maiores ficam para extensão futura.']];
  for (const [nome, slug, re, pt] of FAM) {
    const ps = col.filter(p => re.test(p.title)).map(p => ({ p, w: parseInt(p.title.match(/(\d+)g/)[1], 10) })).filter(x => x.w <= 60);
    const unicos = [...new Map(ps.map(x => [x.w, x])).values()];
    await gravarFamilia({ fab: 'nomad-design', slug, name: nome, produtos: unicos.map(({ p, w }) => ({ w, url: `https://www.nomadtackle.com.au/products/${p.handle}`,
      colors: p.variants.map(v => ({ code: null, name: v.title, image: imgDaVariante(p, v) })) })), en: tx(unicos[0].p.body_html).slice(0, 900), pt });
  }
}

// ---------- Ocean's Legacy (AU) ----------
fabricanteComPais({ id: 'oceans-legacy', name: "Ocean's Legacy", nameJa: null, country: 'AU', website: 'https://oceanslegacy.com/',
  summary: "Marca com operação australiana. A sede e a identidade jurídica ainda precisam de confirmação; não se afirma fabricação na Austrália.", history: '' });
{
  const ps = (await J('https://oceanslegacy.com/collections/micro-jigs/products.json?limit=250')).products.filter(p => /^Micro Roven/.test(p.title));
  await gravarFamilia({ fab: 'oceans-legacy', slug: 'micro-roven', name: 'Micro Roven',
    produtos: ps.map(p => ({ w: parseInt(p.title.match(/(\d+)g/)[1], 10), url: `https://oceanslegacy.com/products/${p.handle}`, colors: p.variants.map(v => ({ code: null, name: v.title, image: imgDaVariante(p, v) })) })),
    en: tx(ps[0].body_html).slice(0, 900), pt: 'Micro jig de pitch com folha mista que dá muito brilho e uma queda lenta, quase horizontal, balançando de lado. Pesos 3, 6, 10, 15 e 25 g, com 9–10 cores por peso.' });
}

// ---------- Cat's Claw (KR) ----------
fabricanteComPais({ id: 'cats-claw', name: "Cat's Claw", nameJa: null, country: 'KR', website: 'https://cats-eye.co.kr/',
  summary: "Marca sul-coreana de iscas de pesca (캣츠크로우), de Hongcheon (Gangwon). O catálogo atacadista indica 'Made in Korea' para o Anchovy Jig; o país de fabricação dos demais modelos não foi verificado.", history: '' });
{
  const AC = 'https://cats-eye.co.kr/product/anchovy-jig-2/';
  await gravarModelo({ fab: 'cats-claw', slug: 'anchovy-jig', name: 'Anchovy Jig', nameJa: null, url: AC,
    sizes: [30, 38, 50, 60].map(w => ({ weightG: w })), colors: [], galeria: ['https://cats-eye.co.kr/wp-content/uploads/2021/11/메인_N-159.jpg'], description: '', features: [] });
  const a = path.join(DATA, 'jigs', 'cats-claw', 'anchovy-jig.json'); const j = lerJson(a);
  j.description = { ja: '', en: '', pt: 'Metal jig em formato de anchova (멸치지그). A página oferece os pesos 30, 38, 50, 60, 80 e 100 g (cadastrados só até 60 g) e dois tipos de anzol, duplo ou triplo, em cor prata ou vermelha escolhida ao acaso. Foto única, sem lista de cores.' };
  j.nameKo = '멸치지그'; j.discontinued = false; gravarJson(a, j);
}
