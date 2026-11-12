// Auditoria de qualidade dos dados da Jigpedia. Só lê; não altera nada.
//   node ferramentas/auditoria.js                 resumo com contagens por verificação
//   node ferramentas/auditoria.js --detalhe cor-sem-foto   lista as fichas daquela verificação (use "tudo" para todas)
//   node ferramentas/auditoria.js --fab samaki    restringe a um fabricante
//   node ferramentas/auditoria.js --links         também confere os links "Ver no fabricante" (rede, ~4 por vez, com pausa)
//   node ferramentas/auditoria.js --json          saída em JSON
//   node ferramentas/auditoria.js --estrito       sai com código 1 se houver erro (não aviso)
import fs from 'node:fs';
import path from 'node:path';
import { DATA, PUBLIC, lerJson } from './lib/comum.js';

const args = process.argv.slice(2);
const opc = n => { const i = args.indexOf(n); return i >= 0 ? (args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : true) : null; };
const filtroFab = opc('--fab'), detalhe = opc('--detalhe'), json = args.includes('--json'), links = args.includes('--links'), estrito = args.includes('--estrito');

const listar = dir => fs.existsSync(dir) ? fs.readdirSync(dir) : [];
const existe = u => !u || !u.startsWith('/') || fs.existsSync(path.join(PUBLIC, u.split('?')[0]));

// nível: erro = dado errado ou arquivo que não existe; aviso = lacuna de conteúdo
const CHECAGENS = {
  'foto-principal-ausente': { nivel: 'aviso', texto: 'Ficha sem foto principal' },
  'imagem-inexistente': { nivel: 'erro', texto: 'Imagem referenciada que não existe em public/' },
  'cor-sem-foto': { nivel: 'aviso', texto: 'Ficha com cor sem foto própria' },
  'sem-cores': { nivel: 'aviso', texto: 'Ficha sem nenhuma cor cadastrada' },
  'cor-duplicada': { nivel: 'erro', texto: 'Nome de cor repetido na mesma ficha/versão' },
  'cor-peso-invalido': { nivel: 'erro', texto: 'Cor ligada a um peso que a ficha não tem' },
  'peso-duplicado': { nivel: 'erro', texto: 'Peso repetido na tabela de medidas' },
  'sem-peso': { nivel: 'erro', texto: 'Ficha sem nenhum peso' },
  'peso-acima-60g': { nivel: 'aviso', texto: 'Peso acima de 60 g (regra do catálogo; pode ser decisão do dono)' },
  'sem-comprimento': { nivel: 'aviso', texto: 'Nenhum peso com comprimento' },
  'sem-descricao-pt': { nivel: 'aviso', texto: 'Sem descrição em português' },
  'sem-link-fabricante': { nivel: 'aviso', texto: 'Sem link "Ver no fabricante"' },
  'link-quebrado': { nivel: 'erro', texto: 'Link do fabricante não respondeu (use --links)' },
  'fab-sem-logo': { nivel: 'erro', texto: 'Fabricante sem logo (ou arquivo ausente)' },
  'fab-sem-site': { nivel: 'aviso', texto: 'Fabricante sem site oficial' },
  'fab-sem-texto': { nivel: 'aviso', texto: 'Fabricante sem resumo nem história' },
  'fab-sem-pais': { nivel: 'erro', texto: 'Fabricante sem país' },
};
const achados = Object.fromEntries(Object.keys(CHECAGENS).map(k => [k, []]));
const marca = (k, id, extra = '') => achados[k].push(extra ? `${id} (${extra})` : id);

// ---- fichas ----
let totalJigs = 0;
for (const fab of listar(path.join(DATA, 'jigs'))) {
  if (filtroFab && fab !== filtroFab) continue;
  for (const f of listar(path.join(DATA, 'jigs', fab)).filter(x => x.endsWith('.json'))) {
    const j = lerJson(path.join(DATA, 'jigs', fab, f)); const id = `${fab}/${j.slug || f.replace('.json', '')}`; totalJigs++;
    const versoes = j.versions?.length ? j.versions : [{ name: null, sizes: j.sizes || [], colors: j.colors || [] }];
    const principal = j.images?.main;
    if (!principal && !versoes.some(v => v.image)) marca('foto-principal-ausente', id);
    const imgs = [principal, ...(j.images?.gallery || []), ...versoes.flatMap(v => [v.image, ...(v.colors || []).map(c => c.image)])].filter(Boolean);
    const faltam = [...new Set(imgs.filter(u => !existe(u)))]; if (faltam.length) marca('imagem-inexistente', id, `${faltam.length}`);
    const todosPesos = new Set(versoes.flatMap(v => (v.sizes || []).map(s => s.weightG)));
    if (!todosPesos.size) marca('sem-peso', id);
    if ([...todosPesos].some(w => w > 60)) marca('peso-acima-60g', id, [...todosPesos].filter(w => w > 60).join('/') + ' g');
    if (todosPesos.size && !versoes.some(v => (v.sizes || []).some(s => s.lengthMm))) marca('sem-comprimento', id);
    let semFoto = 0, semCores = true;
    for (const v of versoes) {
      const ps = (v.sizes || []).map(s => s.weightG);
      if (new Set(ps).size !== ps.length) marca('peso-duplicado', id, v.name || '');
      const nomes = new Set();
      for (const c of v.colors || []) {
        semCores = false;
        if (!c.image) semFoto++;
        const n = String(c.name || c.code).trim().toLowerCase();
        if (nomes.has(n)) marca('cor-duplicada', id, c.name); nomes.add(n);
        const ruins = (c.weightsG || []).filter(w => ps.length && !ps.includes(w)); if (ruins.length) marca('cor-peso-invalido', id, `${c.name}: ${ruins.join('/')} g`);
      }
    }
    if (semCores) marca('sem-cores', id); else if (semFoto) marca('cor-sem-foto', id, `${semFoto}`);
    if (!j.description?.pt) marca('sem-descricao-pt', id);
    if (!j.links?.manufacturer) marca('sem-link-fabricante', id);
  }
}
// ---- fabricantes ----
let totalFabs = 0;
for (const f of listar(path.join(DATA, 'manufacturers')).filter(x => x.endsWith('.json'))) {
  const m = lerJson(path.join(DATA, 'manufacturers', f)); if (filtroFab && m.id !== filtroFab) continue; totalFabs++;
  if (!m.logo || !existe(m.logo)) marca('fab-sem-logo', m.id);
  if (!m.links?.website) marca('fab-sem-site', m.id);
  if (!m.summary?.pt && !m.history?.pt) marca('fab-sem-texto', m.id);
  if (!m.country) marca('fab-sem-pais', m.id);
}
// ---- links (opcional; rede) ----
if (links) {
  const urls = new Map();
  for (const fab of listar(path.join(DATA, 'jigs'))) { if (filtroFab && fab !== filtroFab) continue;
    for (const f of listar(path.join(DATA, 'jigs', fab)).filter(x => x.endsWith('.json'))) { const j = lerJson(path.join(DATA, 'jigs', fab, f)); if (j.links?.manufacturer) urls.set(j.links.manufacturer, `${fab}/${j.slug}`); } }
  const fila = [...urls]; let i = 0;
  const trabalhador = async () => { while (i < fila.length) { const [u, id] = fila[i++];
    try { const r = await fetch(u, { method: 'GET', redirect: 'follow', headers: { 'User-Agent': 'Mozilla/5.0 (Jigpedia auditoria)' }, signal: AbortSignal.timeout(20000) }); if (r.status === 404 || r.status === 410) marca('link-quebrado', id, String(r.status)); }
    catch (e) { marca('link-quebrado', id, e.name === 'TimeoutError' ? 'timeout' : 'sem resposta'); }
    await new Promise(r => setTimeout(r, 400)); } };
  await Promise.all(Array.from({ length: 4 }, trabalhador));
}

const resumo = Object.entries(CHECAGENS).map(([k, c]) => ({ id: k, nivel: c.nivel, texto: c.texto, total: achados[k].length }));
if (json) console.log(JSON.stringify({ fichas: totalJigs, fabricantes: totalFabs, resumo, achados: detalhe ? (detalhe === true || detalhe === 'tudo' ? achados : { [detalhe]: achados[detalhe] }) : undefined }, null, 2));
else {
  console.log(`Auditoria: ${totalJigs} fichas, ${totalFabs} fabricantes${filtroFab ? ` (filtro: ${filtroFab})` : ''}\n`);
  for (const nivel of ['erro', 'aviso']) {
    console.log(nivel === 'erro' ? 'ERROS (dado errado)' : 'AVISOS (lacunas)');
    for (const r of resumo.filter(x => x.nivel === nivel)) console.log(`  ${String(r.total).padStart(5)}  ${r.id.padEnd(24)} ${r.texto}`);
    console.log('');
  }
  if (detalhe) for (const [k, l] of Object.entries(achados)) if (detalhe === true || detalhe === 'tudo' || detalhe === k) { console.log(`== ${k} (${l.length})`); l.forEach(x => console.log('  ' + x)); }
  else if (!links) { /* sem detalhe */ }
}
if (estrito && resumo.some(r => r.nivel === 'erro' && r.total)) process.exit(1);
