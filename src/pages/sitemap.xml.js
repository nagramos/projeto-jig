// Mapa do site para os buscadores: todas as páginas em português e em inglês, com os endereços alternativos (hreflang).
import { totalPaginas, marcasComVideo } from '../views/videos-paginas.js';
import { registrosAulas, paginasAulas, totalPaginasLista, tem } from '../lib/aulas.js';
import { jigs, jigsVerticais, fabricantes, urlJig, urlFab, atualizadoEm, noticias, videosCatalogo } from '../lib/dados.js';
import { SITE, rota } from '../lib/i18n.js';
import { glossario, guias, urlArtigo, urlLista, parDoArtigo, listaArtigos } from '../lib/artigos.js';
import { hubsPeso, hubsPais } from '../lib/hubs.js';
import { termosCor, urlCores, urlTermoCor } from '../lib/cores.js';

const dia = ms => new Date(ms || Date.now()).toISOString().slice(0, 10);
const hoje = dia();

export function GET() {
  const itens = []; // { pt?, en?, lastmod }
  const comPar = (caminho, lastmod = hoje) => itens.push({ pt: caminho, en: rota('en', caminho), lastmod });
  comPar('/'); comPar('/fabricantes/'); comPar('/jigs/'); comPar('/videos/');
  if (jigsVerticais.length) comPar('/jigs/pesca-vertical/', dia(Math.max(...jigsVerticais.map(atualizadoEm)))); // só entra no mapa quando há jigs marcados
  comPar('/jigs-a-venda/'); comPar('/projeto/'); comPar('/contato/'); comPar('/jogos/jiglab/'); comPar('/app/bora/');
  const ultimoJig = dia(Math.max(...jigs.map(atualizadoEm)));
  comPar('/ultimos/', ultimoJig);
  comPar('/noticias/', noticias[0]?.data || hoje);
  itens.push({ pt: '/aprenda/', lastmod: hoje }); // a página Aprenda existe só em português
  { const regs = registrosAulas(); for (let n = 2; n <= totalPaginasLista(regs.length); n++) itens.push({ pt: `/aprenda/pagina/${n}/`, lastmod: hoje });
    for (const p of paginasAulas()) { itens.push({ pt: p.caminho, lastmod: hoje }); for (let n = 2; n <= totalPaginasLista(regs.filter(x => tem(x, p.eixo, p.valor)).length); n++) itens.push({ pt: `${p.caminho}pagina/${n}/`, lastmod: hoje }); } }
  for (const tipo of ['glossario', 'guias']) itens.push({ pt: urlLista(tipo), ...(listaArtigos(tipo, 'en').length ? { en: urlLista(tipo, 'en') } : {}), lastmod: hoje });
  for (const a of [...glossario, ...guias]) { const en = parDoArtigo(a); itens.push({ pt: urlArtigo(a), ...(en ? { en: urlArtigo(en) } : {}), lastmod: en && en.revisado > a.revisado ? en.revisado : a.revisado }); }
  for (const id of new Set(videosCatalogo().filter(v => v.fab).map(v => v.fab.id))) comPar(`/videos/${id}/`);
  for (let n = 2; n <= totalPaginas(); n++) comPar(`/videos/pagina/${n}/`);
  for (const f of marcasComVideo()) for (let n = 2; n <= totalPaginas(f.id); n++) comPar(`/videos/${f.id}/pagina/${n}/`);
  comPar(urlCores(), ultimoJig);
  for (const t of termosCor.filter(x => x.fotos.length)) comPar(urlTermoCor(t), ultimoJig);
  for (const h of hubsPeso) comPar(`/peso/${h.id}/`);
  for (const h of hubsPais) comPar(`/pais/${h.slug}/`);
  for (const f of fabricantes) itens.push({ pt: urlFab(f), en: urlFab(f, 'en'), lastmod: dia(Math.max(0, ...f.jigs.map(atualizadoEm))) });
  for (const j of jigs) itens.push({ pt: urlJig(j), en: urlJig(j, 'en'), lastmod: dia(atualizadoEm(j)) });

  const loc = c => SITE + c;
  const alt = it => it.en
    ? `<xhtml:link rel="alternate" hreflang="pt-BR" href="${loc(it.pt)}"/><xhtml:link rel="alternate" hreflang="en" href="${loc(it.en)}"/><xhtml:link rel="alternate" hreflang="x-default" href="${loc(it.en)}"/>`
    : '';
  const linhas = [];
  for (const it of itens) {
    for (const c of [it.pt, it.en].filter(Boolean)) linhas.push(`<url><loc>${loc(c)}</loc><lastmod>${it.lastmod}</lastmod>${alt(it)}</url>`);
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${linhas.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
