// Mapa de imagens para o Google: cada página de jig e de marca (em português e em inglês) com as fotos que ela mostra.
// O Google só usa <image:loc> (título e legenda foram descontinuados em 2022). Envie este endereço no Search Console, em Sitemaps.
import { jigs, fabricantes, urlJig, urlFab } from '../lib/dados.js';
import { SITE } from '../lib/i18n.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// Nomes de arquivo com caracteres fora do ASCII (ex.: japonês) vão com %XX: sem isso o Google corta o endereço (404 em .../chirimen-jig/_).
const abs = p => (p ? (p.startsWith('http') ? p : SITE + encodeURI(p)) : null);
const unicas = l => [...new Set(l.map(abs).filter(Boolean))].slice(0, 1000);

export function GET() {
  const paginas = [];
  for (const f of fabricantes) {
    const fotos = unicas([f.logo, ...f.jigs.map(j => j.images?.main)]).slice(0, 60);
    if (fotos.length) for (const l of ['pt', 'en', 'ja']) paginas.push([SITE + urlFab(f, l), fotos]);
  }
  for (const j of jigs) {
    const fotos = unicas([j.images?.main, ...(j.colors || []).map(c => c.image), ...(j.images?.gallery || [])]);
    if (fotos.length) for (const l of ['pt', 'en', 'ja']) paginas.push([SITE + urlJig(j, l), fotos]);
  }
  const linhas = paginas.map(([u, fs]) => `<url><loc>${esc(u)}</loc>${fs.map(f => `<image:image><image:loc>${esc(f)}</image:loc></image:image>`).join('')}</url>`);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${linhas.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
