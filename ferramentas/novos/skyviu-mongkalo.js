// Skyviu e Mongkalo (Indonésia, Plered, Kab. Cirebon): as duas marcas são vendidas na loja oficial skyviu.co.id.
// O site é um app React: a própria página carrega o catálogo inteiro (768 produtos) do banco do site; o leitor abre
// a página num navegador (Playwright) e guarda essa resposta em ferramentas/brutos/skyviu/catalogo.json.
// Cada produto do site é uma combinação de modelo + peso + acabamento + cor, codificada no SKU:
//   S-KOK-SIK-GZ-0-C-60-RH-DA60 = Skyviu Koka, motivo Sisik, GID Zebra, sem série especial, acabamento C, 60 g, Red Head, assist duplo.
// Os nomes de motivo e de cor vêm do próprio site (campos "Motif" e "Varian Warna" das descrições).
// Fora: Mongkalo Mekayo (só 80–200 g). Pesos acima de 60 g das famílias com versão ≤ 60 g entram.
// Rodar:  node ferramentas/novos/skyviu-mongkalo.js   (pode ser repetido; --baixar refaz a leitura do site)
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import sharp from 'sharp';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, PUBLIC, RAIZ, lerJson, gravarJson, baixar } from '../lib/comum.js';

const BRUTO = path.join(RAIZ, 'ferramentas/brutos/skyviu/catalogo.json');
const SITE = 'https://skyviu.co.id';

async function lerCatalogo() {
  if (fs.existsSync(BRUTO) && !process.argv.includes('--baixar')) return lerJson(BRUTO);
  const { chromium } = createRequire(import.meta.url)('playwright');
  const b = await chromium.launch(); const p = await b.newPage(); let lista = null;
  p.on('response', async r => {
    if (!r.url().includes('/rest/v1/products?') || !r.url().includes('order=sold.desc')) return;
    try { const j = await r.json(); if (Array.isArray(j) && j.length > (lista?.length || 0)) lista = j; } catch {}
  });
  await p.goto(SITE + '/categories', { waitUntil: 'networkidle', timeout: 90000 }); await p.waitForTimeout(4000);
  await b.close();
  if (!lista?.length) throw new Error('o site não devolveu o catálogo');
  const enxuto = lista.filter(x => x.categories?.name === 'JIG')
    .map(({ id, name, slug, description, price, image_url, images, weight, sku, created_at }) => ({ id, name, slug, description, price, image_url, images, weight, sku, created_at }));
  fs.mkdirSync(path.dirname(BRUTO), { recursive: true }); gravarJson(BRUTO, enxuto);
  console.log(`catálogo: ${lista.length} produtos, ${enxuto.length} jigs`);
  return enxuto;
}

// ---------- vocabulário do SKU (nomes como o site escreve) ----------
const MOTIVO = { SIK: 'Sisik', MYK: 'Minyak', SKP: 'Kipas', GRB: 'Garis Besar', SIS: 'Sisik Naga', SKT: 'Suket', PKC: 'Pecah Kaca',
  DTK: 'Dot Kecil', DTB: 'Dot Besar', MSL: 'Minyak Solar', PNH: 'Panah', TNT: 'Tentaro' };
const GID = { GZ: 'GID Zebra', FG: 'Full GID', FGH: 'Full GID Head' };
const SERIE = { NEMO: 'Nemo', SBT: 'Sabiet', TGR: 'Tiger', TGR2: 'Tiger New', TGRLAMA: 'Tiger (antigo)', ABS: 'Abstrak', BLD: 'Tompel', PTR: 'Petir',
  BFL: 'Blueflash', SMKRK: 'Semangko', BLK: 'Blank', GRS: 'Garis', ZMB: 'Zombie', SCD: 'Scad', KGK: 'King Koi', JBR: 'Jambrong' };
const COR = { RH: 'Red Head', BH: 'Blue Head', B: 'Biru', R: 'Rainbow', R1: 'Rainbow 1', R2: 'Rainbow 2', P: 'Pink', M: 'Merah', U: 'Ungu',
  HM: 'Hijau Mint', H: 'Hijau', K: 'Kuning', Or: 'Orange', MK: 'Merah Kuning' };

const MODELOS = [
  { cod: 'S-KOK', fab: 'skyviu', slug: 'koka', name: 'Koka' },
  { cod: 'S-TTR', fab: 'skyviu', slug: 'tantra', name: 'Tantra' },
  { cod: 'S-JPX', fab: 'skyviu', slug: 'jpx', name: 'JPX' },
  { cod: 'M-PLJ', fab: 'mongkalo', slug: 'pelajix', name: 'Pelajix' },
  { cod: 'M-AMB', fab: 'mongkalo', slug: 'ambisious', name: 'Ambisious' },
  { cod: 'M-SLJ', fab: 'mongkalo', slug: 'solujix', name: 'Solujix' },
  { cod: 'M-SLW', fab: 'mongkalo', slug: 'slowjix', name: 'Slowjix' },
  { cod: 'M-BDZ', fab: 'mongkalo', slug: 'bendezig', name: 'Bendezig' },
  { cod: 'M-FLJ', fab: 'mongkalo', slug: 'flowjix', name: 'Flowjix' },
];

const foto = u => u ? u.replace('://cf.shopee.co.id/file/', '://down-id.img.susercontent.com/file/') : null; // mesmo arquivo, servidor liberado
const comprimento = d => { const m = /Panjang\s*:?\s*([\d.,]+)\s*(cm|mm)/i.exec(d || ''); if (!m) return null;
  const v = parseFloat(m[1].replace(',', '.')); return Math.round(m[2].toLowerCase() === 'cm' ? v * 10 : v); };
const moda = arr => { const c = new Map(); for (const v of arr) c.set(v, (c.get(v) || 0) + 1); const o = [...c].sort((a, b) => b[1] - a[1] || a[0] - b[0]); return o.length && !(o[1] && o[1][1] === o[0][1]) ? o[0][0] : null; }; // empate = sem medida
const lista = arr => arr.length < 2 ? arr.join('') : arr.slice(0, -1).join(', ') + ' e ' + arr.at(-1);

const catalogo = await lerCatalogo();

// ---------- fabricantes ----------
async function logo(id, url) {
  const dest = path.join(PUBLIC, 'images/manufacturers', id, 'logo.png');
  if (!fs.existsSync(dest)) { fs.mkdirSync(path.dirname(dest), { recursive: true }); fs.writeFileSync(dest, await sharp(await baixar(url, { binario: true })).png().toBuffer()); }
  return `/images/manufacturers/${id}/logo.png`;
}
// A Mongkalo não publica logo à parte: recorta o emblema do canto da arte oficial do Slowjix (1024 x 1024 px).
async function logoMongkalo() {
  const dest = path.join(PUBLIC, 'images/manufacturers/mongkalo/logo.png');
  if (!fs.existsSync(dest)) { fs.mkdirSync(path.dirname(dest), { recursive: true });
    const arte = await baixar('https://down-id.img.susercontent.com/file/id-11134207-822ws-mp4w249xys5q5d', { binario: true });
    await sharp(arte).extract({ left: 28, top: 52, width: 140, height: 140 }).resize(280, 280, { kernel: 'lanczos3' }).png().toFile(dest); }
  return '/images/manufacturers/mongkalo/logo.png';
}
const fabricante = async (f, extra) => { gravarFabricante(f); const a = path.join(DATA, 'manufacturers', f.id + '.json'); const d = lerJson(a);
  Object.assign(d, { country: 'ID', countrySource: 'declarada', manufacturingCountry: null, ...extra, links: { website: f.website } }); gravarJson(a, d); };
await fabricante({ id: 'skyviu', name: 'Skyviu', website: SITE + '/',
  summary: 'Marca indonésia de Plered, Cirebon (Java Ocidental), com loja oficial própria (skyviu.co.id) que vende jigs de timah das linhas Skyviu e Mongkalo. Cadastrados: Koka, Tantra e JPX.' },
  { headquarters: 'Plered, Cirebon (Java Ocidental), Indonésia', logo: await logo('skyviu', SITE + '/skyviu-logo.png'), logoBg: 'dark', logoSource: 'Site oficial da marca' });
await fabricante({ id: 'mongkalo', name: 'Mongkalo', website: SITE + '/',
  summary: 'Linha indonésia de jigs de timah vendida na loja oficial da Skyviu (skyviu.co.id, Plered, Cirebon), além de lojas próprias no Tokopedia e na Lazada. A Mongkalo não tem site próprio. O Mekayo (só 80 a 200 g) ficou de fora.' },
  { headquarters: 'Plered, Cirebon (Java Ocidental), Indonésia', logo: await logoMongkalo(), logoBg: 'dark',
    logoSource: 'Recorte da arte oficial do Slowjix na loja skyviu.co.id (a marca não tem site próprio; exceção aprovada pelo dono em 28/11/2026)',
    links: { website: SITE + '/', tokopedia: 'https://www.tokopedia.com/mongkalo', lazada: 'https://www.lazada.co.id/mongkalo-124496864/' } });
{ const a = path.join(DATA, 'manufacturers/mongkalo.json'); const d = lerJson(a);
  d.links = { website: SITE + '/', tokopedia: 'https://www.tokopedia.com/mongkalo', lazada: 'https://www.lazada.co.id/mongkalo-124496864/' }; gravarJson(a, d); }

// ---------- modelos ----------
const relatorio = [];
for (const m of MODELOS) {
  const prods = catalogo.filter(p => (p.sku || '').startsWith(m.cod + '-')).sort((a, b) => a.weight - b.weight || a.sku.localeCompare(b.sku));
  const pesos = [...new Set(prods.map(p => p.weight))].sort((a, b) => a - b);
  const sizes = pesos.map(w => ({ weightG: w, lengthMm: moda(prods.filter(p => p.weight === w).map(p => comprimento(p.description)).filter(Boolean)) }));
  const grupos = new Map();
  for (const p of prods) {
    const [, , mot, gid, serie, acab, , cor] = p.sku.split('-');
    const code = [mot, gid, serie, acab, cor].join('-');
    if (!grupos.has(code)) grupos.set(code, { code, partes: { mot, gid, serie, acab, cor }, prods: [] });
    grupos.get(code).prods.push(p);
  }
  const nomes = new Map();
  const colors = [...grupos.values()].map(g => {
    const { mot, gid, serie, acab, cor } = g.partes;
    const desenho = [MOTIVO[mot], GID[gid], SERIE[serie], acab === 'NKD' ? 'Naked' : null].filter(Boolean).join(' ') || 'Liso';
    const name = COR[cor] ? `${desenho} · ${COR[cor]}` : desenho;
    nomes.set(name, (nomes.get(name) || 0) + 1);
    const comFoto = g.prods.find(p => p.image_url) || g.prods[0];
    return { code: g.code, name, nameJa: null, weightsG: [...new Set(g.prods.map(p => p.weight))].sort((a, b) => a - b),
      image: foto(comFoto.image_url), fonte: `${SITE}/product/${comFoto.slug}`,
      tags: [gid ? 'glow' : null, ['FG', 'FGH'].includes(gid) ? 'uv' : null].filter(Boolean) };
  });
  for (const c of colors) if (nomes.get(c.name) > 1) c.name += ` (${c.code})`; // mesmo nome, códigos diferentes no site
  colors.sort((a, b) => a.name.localeCompare(b.name));
  const timah = prods.filter(p => /Bahan\s*:\s*Timah/i.test(p.description || '')).length;
  const marca = m.fab === 'skyviu' ? 'Skyviu' : 'Mongkalo';
  const medidas = sizes.filter(s => s.lengthMm);
  const desc = `Jig ${marca} da loja oficial skyviu.co.id (Plered, Cirebon, Indonésia). ` +
    (timah ? 'Segundo o site, é de timah, com hologram japonês importado e três camadas de verniz. ' : '') +
    `${lista(pesos.map(String))} g` + (medidas.length ? `, com ${lista(medidas.map(s => String(s.lengthMm)))} mm de comprimento${medidas.length < sizes.length ? ' (nos pesos com medida no site)' : ''}` : '') +
    `, em ${colors.length} combinações de desenho e cor. Cada combinação é vendida em página própria no site, nem sempre em todos os pesos.`;
  await gravarModelo({ fab: m.fab, slug: m.slug, name: m.name, url: `${SITE}/product/${prods[0].slug}`, sizes, colors, description: '', features: [] });
  const a = path.join(DATA, 'jigs', m.fab, m.slug + '.json'); const j = lerJson(a);
  j.description = { ja: '', en: '', pt: desc }; gravarJson(a, j);
  relatorio.push(`${marca} ${m.name}: ${prods.length} páginas, pesos ${pesos.join('/')} g, comprimentos ${sizes.map(s => s.lengthMm ?? '—').join('/')} mm, ${colors.length} cores`);
}
console.log('\n' + relatorio.join('\n'));
