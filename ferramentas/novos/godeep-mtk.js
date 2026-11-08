// GoDeeP MTK (Montauk, EUA): https://godeepmtk.com/products/<modelo>
// Site em Next.js: fotos vêm de cdn.sanity.io, lidas pelo próprio proxy de imagens do site.
// Preços ficam em dólar no site e não são gravados (o cadastro só guarda iene).
import sharp from 'sharp';
import { gravarModelo, gravarFabricante } from './montar.js';
import { baixar } from '../lib/comum.js';
const BASE = 'https://godeepmtk.com/';
const limpar = s => s.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/\s+/g, ' ').trim();

const MODELOS = [
  { p: 'slob-slammer-butterfly', slug: 'slob-slammer-hybrid-epoxy', name: 'Slob Slammer Hybrid Epoxy' },
  { p: 'slob-slammer-slo-pitch', slug: 'slob-slammer-slo-pitch', name: 'Slob Slammer Slo Pitch' },
  { p: 'slob-slammer-butterfly-jigs', slug: 'slob-slammer-butterfly-jigs', name: 'Slob Slammer Butterfly Jigs', cores: ['Silver', 'Pink', 'Green Blue', 'Blue'] },
  { p: 'slob-slammer-slo-pitch-squid', slug: 'slob-slammer-slo-pitch-squid', name: 'Slob Slammer Slo Pitch Squid' },
  // cores e fotos conferidas na página: fotos 2..5 = translúcido, rosa, verde, amarelo
  { p: 'squid-skirt-jigs', slug: 'squid-skirt-jigs', name: 'Squid Skirt Jigs', cores: [['Pink', 2], ['Yellow Shimmer', 4], ['Translucent', 1], ['Green', 3]] },
];
const fotoUrl = src => BASE.slice(0, -1) + src.replace(/&amp;/g, '&').replace(/&w=\d+&q=\d+/, '') + '&w=1920&q=90';
async function branca(buf) {   // fundo branco nas 4 bordas e cantos = foto de produto
  const { width: w, height: h } = await sharp(buf).metadata();
  const pontos = [[0, 0], [w - 20, 0], [0, h - 20], [w - 20, h - 20], [0, Math.floor(h / 2)], [w - 20, Math.floor(h / 2)], [Math.floor(w / 2), 0], [Math.floor(w / 2), h - 20]];
  const medias = await Promise.all(pontos.map(([l, t]) => sharp(buf).extract({ left: l, top: t, width: 20, height: 20 }).stats().then(x => x.channels.reduce((a, c) => a + c.mean, 0) / 3)));
  return medias.reduce((a, m) => a + m, 0) / medias.length;   // quanto mais branca a borda, mais é foto de produto
}

gravarFabricante({ id: 'godeep-mtk', name: 'GoDeeP MTK', nameJa: null, country: 'US', headquarters: 'East Hampton, NY', website: BASE });
for (const m of MODELOS) {
  const url = `${BASE}products/${m.p}`;
  const html = await baixar(url);
  const texto = limpar(html);
  const corpo = texto.slice(texto.indexOf(m.name.replace(' Hybrid Epoxy', ' Hybrid Expoxy')) + 0, texto.indexOf('Do you Go Deep'));
  const sizes = [...corpo.matchAll(/(\d+)G\s*\$?\s*[\d.]+/g)].map(x => ({ weightG: parseInt(x[1], 10) }));
  const desc = corpo.replace(/(\d+G-)+\d+G/g, '').replace(/(\d+)G\s*\$?\s*[\d.]+/g, '').replace(/^.*?Menu\s+/, '').replace(/\bColor\b.*$/, '').replace(m.name.replace(' Hybrid Epoxy', ' Hybrid Expoxy'), '').replace(/^(Slob Slammer|Squid Skirt)\s+/, '').trim();
  // fotos (sem o logo da marca)
  const todas = [];
  for (const mm of html.matchAll(/<img[^>]+src="(\/_next\/image\?url=[^"]+)"/g)) { const u = fotoUrl(mm[1]); if (!/a7c58d18/.test(u) && !todas.includes(u)) todas.push(u); }
  const info = [];
  for (const u of todas) info.push({ u, brilho: await branca(await baixar(u, { binario: true })) });
  const colors = (m.cores || []).map((c, i) => Array.isArray(c)
    ? { code: String(i + 1).padStart(2, '0'), nameJa: null, name: c[0], image: todas[c[1]] }
    : { code: String(i + 1).padStart(2, '0'), nameJa: null, name: c, image: null });
  const usadas = new Set(colors.map(c => c.image).filter(Boolean));
  const galeria = info.sort((a, b) => b.brilho - a.brilho).map(x => x.u).filter(u => !usadas.has(u)).slice(0, 12);
  await gravarModelo({ fab: 'godeep-mtk', slug: m.slug, name: m.name, nameJa: null, url, sizes, colors, description: desc, features: [], galeria });
}
