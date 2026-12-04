// Importa um pacote de fabricante gerado pelo ChatGPT (prompt padrão: docs/prompts-gpt/PADRAO-coleta-fabricante.md).
//   npm run importar:pacote -- <parte-1.zip> [<parte-2.zip> ...] [--verificar] [--build]
//     --verificar  só confere, não grava nada
//     --build      depois de gravar, roda o build e conta os arquivos do dist (limite do Cloudflare: 20.000)
// O pacote é tratado só como dados: o ZIP é lido na memória (sem extrair), só entram caminhos da lista permitida
// (data/manufacturers, data/jigs, public/images da própria marca) e nada do pacote é executado. Nunca sobrescreve:
// marca existente é reutilizada (se for diferente, só avisa) e modelo ou imagem existente é erro.
// Saída curta: totais, erros, avisos e as pendências do pacote. Código 1 se houver erro.
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { unzipSync, strFromU8 } from 'fflate';

const RAIZ = path.resolve(import.meta.dirname, '..');
const args = process.argv.slice(2);
const SO_VERIFICAR = args.includes('--verificar'), BUILD = args.includes('--build');
const zips = args.filter(a => !a.startsWith('--'));
if (!zips.length) { console.error('Uso: npm run importar:pacote -- <zip> [<zip>...] [--verificar] [--build]'); process.exit(1); }

const erros = [], avisos = [];
const LIMITE_ZIP = 20 * 1024 * 1024;
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const CATEGORIAS = new Set(['metal-jig', 'tai-rubber', 'jig-hibrido']);
const EXT_IMG = /\.(webp|png|jpe?g)$/;

// 1) ler os ZIPs (só a lista permitida)
const arquivos = new Map(); // caminho -> Uint8Array (primeira ocorrência; repetidos precisam ser idênticos)
const pendencias = [];
let marcaId = null;
for (const z of zips) {
  const tam = fs.statSync(z).size;
  if (tam > LIMITE_ZIP) avisos.push(`${path.basename(z)}: ${(tam / 1048576).toFixed(1)} MB (acima de 20 MB)`);
  const conteudo = unzipSync(new Uint8Array(fs.readFileSync(z)));
  for (const [nome, dados] of Object.entries(conteudo)) {
    if (nome.endsWith('/')) continue;
    const n = nome.replace(/^\.?\//, '');
    if (n.includes('..') || path.isAbsolute(n) || n.includes('\\')) { erros.push(`caminho inválido no ZIP: ${n}`); continue; }
    if (n === 'LEIA-ME-CLAUDE.md' || n === 'imagens.txt') continue;
    if (n === 'relatorios/pendencias.md') { const t = strFromU8(dados).trim(); if (t && !pendencias.includes(t)) pendencias.push(t); continue; }
    if (n.startsWith('relatorios/')) continue;
    const m = n.match(/^data\/manufacturers\/([a-z0-9-]+)\.json$/) || n.match(/^data\/jigs\/([a-z0-9-]+)\/[a-z0-9-]+\.json$/)
      || n.match(/^public\/images\/(?:jigs|manufacturers)\/([a-z0-9-]+)\/[a-z0-9\/._-]+$/);
    if (!m) { erros.push(`arquivo fora do formato (ignorado): ${n}`); continue; }
    if (n.startsWith('public/') && !EXT_IMG.test(n)) { erros.push(`imagem com extensão não permitida: ${n}`); continue; }
    if (marcaId && m[1] !== marcaId) { erros.push(`mais de uma marca no pacote: ${marcaId} e ${m[1]}`); continue; }
    marcaId = m[1];
    if (arquivos.has(n)) { if (Buffer.compare(Buffer.from(arquivos.get(n)), Buffer.from(dados))) erros.push(`arquivo repetido e diferente entre partes: ${n}`); continue; }
    arquivos.set(n, dados);
  }
}
if (!marcaId) { console.log('ERRO: nenhum dado de marca encontrado no pacote.'); process.exit(1); }

// 2) marca
const caminhoFab = `data/manufacturers/${marcaId}.json`;
const destFab = path.join(RAIZ, caminhoFab);
const fabExiste = fs.existsSync(destFab);
const json = n => { try { return JSON.parse(strFromU8(arquivos.get(n))); } catch (e) { erros.push(`JSON inválido: ${n} (${e.message})`); return null; } };
let fab = arquivos.has(caminhoFab) ? json(caminhoFab) : null;
if (!fab && !fabExiste) erros.push(`falta ${caminhoFab}`);
if (fab) {
  if (fab.id !== marcaId) erros.push(`marca: id "${fab.id}" difere do arquivo "${marcaId}"`);
  for (const k of ['name', 'country', 'summary', 'links']) if (fab[k] == null) erros.push(`marca: falta ${k}`);
  if (fab.country && !/^[A-Z]{2}$/.test(fab.country)) erros.push(`marca: country deve ter 2 letras maiúsculas (${fab.country})`);
  const norm = s => (s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  for (const f of fs.readdirSync(path.join(RAIZ, 'data/manufacturers'))) {
    if (f === `${marcaId}.json`) continue;
    const o = JSON.parse(fs.readFileSync(path.join(RAIZ, 'data/manufacturers', f), 'utf8'));
    if (norm(o.name) && norm(o.name) === norm(fab.name)) erros.push(`já existe marca com o mesmo nome: ${f}`);
  }
  if (fabExiste && fs.readFileSync(destFab, 'utf8') !== strFromU8(arquivos.get(caminhoFab))) avisos.push('marca já existia e o pacote traz versão diferente: mantida a do site');
}

// 3) modelos
const jigs = [];
const pesosDe = l => new Set((l || []).map(s => s.weightG));
const conferirCores = (id, cores, pesos, onde) => {
  for (const c of cores || []) {
    if (typeof c.name !== 'string' && typeof c.nameJa !== 'string') erros.push(`${id}: cor sem nome${onde}`);
    for (const w of c.weightsG || []) if (!pesos.has(w)) avisos.push(`${id}: cor "${c.name || c.nameJa}" com peso ${w} g fora de sizes${onde}`);
  }
};
for (const n of [...arquivos.keys()].filter(k => k.startsWith('data/jigs/'))) {
  const j = json(n); if (!j) continue;
  const slug = path.basename(n, '.json'), id = `${marcaId}/${slug}`;
  if (j.slug !== slug || j.id !== id || j.manufacturer !== marcaId) erros.push(`${id}: slug/id/manufacturer não batem com o arquivo`);
  if (!SLUG.test(slug)) erros.push(`${id}: slug fora do padrão`);
  if (!j.name) erros.push(`${id}: falta name`);
  if (!CATEGORIAS.has(j.category)) erros.push(`${id}: category inválida (${j.category})`);
  if (!Array.isArray(j.sizes) || !j.sizes.length) avisos.push(`${id}: sem pesos`);
  for (const s of j.sizes || []) if (typeof s.weightG !== 'number') erros.push(`${id}: weightG não numérico`);
  if (fs.existsSync(path.join(RAIZ, n))) erros.push(`${id}: já existe no site (não sobrescrito)`);
  if ('modalidade' in j && (j.modalidade !== 'vertical' || !/^https:\/\//.test(j.modalidadeFonte?.url || '') || !(j.modalidadeFonte?.trecho || '').trim()))
    erros.push(`${id}: modalidade sem fonte válida (url https + trecho)`);
  conferirCores(id, j.colors, pesosDe(j.sizes), '');
  // "versions" no site = abas com pesos e cores próprios. Oferta/preço/anúncio sem id e sem pesos/cores vai para "offers".
  if (Array.isArray(j.versions) && j.versions.length) {
    const reais = j.versions.every(v => v && v.id && v.name && (v.sizes?.length || v.colors?.length));
    if (!reais) {
      j.offers = [...(j.offers || []), ...j.versions]; delete j.versions;
      avisos.push(`${id}: "versions" eram ofertas/preços e foram gravadas em "offers"`);
    } else for (const v of j.versions) conferirCores(id, v.colors, pesosDe(v.sizes), ` (versão ${v.id})`);
  }
  jigs.push({ n, j });
}
if (!jigs.length) erros.push('nenhum modelo no pacote');

// 4) imagens: referências x arquivos
const refs = new Set();
const coletar = v => { if (typeof v === 'string' && v.startsWith('/images/')) refs.add(v); else if (v && typeof v === 'object') Object.values(v).forEach(coletar); };
if (fab) coletar(fab); jigs.forEach(x => coletar(x.j));
const imgs = [...arquivos.keys()].filter(k => k.startsWith('public/'));
const noPacote = new Set(imgs.map(k => k.slice('public'.length)));
for (const r of refs) if (!noPacote.has(r) && !fs.existsSync(path.join(RAIZ, 'public', r))) erros.push(`imagem citada e ausente: ${r}`);
const soltas = [...noPacote].filter(r => !refs.has(r));
if (soltas.length) avisos.push(`${soltas.length} imagem(ns) do pacote sem uso (não copiadas)`);
const novas = imgs.filter(k => refs.has(k.slice('public'.length)));
for (const k of novas) if (fs.existsSync(path.join(RAIZ, k)) && !(k.includes('/manufacturers/') && fabExiste)) erros.push(`imagem já existe no site: ${k}`);

// 5) gravar
const tot = {
  marca: marcaId, marcaNova: !fabExiste, modelos: jigs.length,
  pesos: jigs.reduce((s, x) => s + (x.j.sizes?.length || 0), 0),
  cores: jigs.reduce((s, x) => s + (x.j.colors?.length || 0) + (x.j.versions || []).reduce((t, v) => t + (v.colors?.length || 0), 0), 0),
  imagens: novas.length,
};
const relatar = () => {
  console.log(JSON.stringify(tot));
  if (erros.length) console.log(`ERROS (${erros.length}):\n- ${erros.slice(0, 30).join('\n- ')}${erros.length > 30 ? `\n- … mais ${erros.length - 30}` : ''}`);
  if (avisos.length) console.log(`AVISOS (${avisos.length}):\n- ${avisos.slice(0, 15).join('\n- ')}${avisos.length > 15 ? `\n- … mais ${avisos.length - 15}` : ''}`);
  if (pendencias.length) { const t = pendencias.join('\n').split('\n').filter(l => l.trim()).slice(0, 20).join('\n'); console.log(`PENDÊNCIAS DO PACOTE:\n${t.length > 2500 ? t.slice(0, 2500) + ' …' : t}`); }
};
if (erros.length || SO_VERIFICAR) { relatar(); console.log(erros.length ? 'Nada foi gravado.' : 'Verificação ok (nada gravado: --verificar).'); process.exit(erros.length ? 1 : 0); }

if (!fabExiste) fs.writeFileSync(destFab, strFromU8(arquivos.get(caminhoFab)));
fs.mkdirSync(path.join(RAIZ, 'data/jigs', marcaId), { recursive: true });
for (const { n, j } of jigs) fs.writeFileSync(path.join(RAIZ, n), JSON.stringify(j, null, 2) + '\n');
for (const k of novas) {
  const d = path.join(RAIZ, k);
  if (fs.existsSync(d)) continue; // logo de marca já existente
  fs.mkdirSync(path.dirname(d), { recursive: true }); fs.writeFileSync(d, arquivos.get(k));
}

// 6) validação do repositório
let invalidos = 0;
const varrer = d => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const q = path.join(d, e.name); if (e.isDirectory()) varrer(q); else if (q.endsWith('.json')) { try { JSON.parse(fs.readFileSync(q, 'utf8')); } catch { invalidos++; erros.push(`JSON inválido no site: ${path.relative(RAIZ, q)}`); } } } };
varrer(path.join(RAIZ, 'data'));
try { execSync('node ferramentas/validar-vertical.js', { cwd: RAIZ, stdio: 'pipe' }); } catch (e) { erros.push('validar-vertical: ' + String(e.stdout || e.stderr).trim().split('\n').slice(-3).join(' | ')); }
if (BUILD && !erros.length) {
  try {
    execSync('npm run build', { cwd: RAIZ, stdio: 'pipe', maxBuffer: 1 << 28 });
    let n = 0; const contar = d => { for (const e of fs.readdirSync(d, { withFileTypes: true })) e.isDirectory() ? contar(path.join(d, e.name)) : n++; };
    contar(path.join(RAIZ, 'dist')); tot.arquivosDist = n;
    if (n > 20000) erros.push(`dist com ${n} arquivos (limite do Cloudflare: 20.000)`);
  } catch (e) { erros.push('build falhou: ' + String(e.stdout || e.stderr).trim().split('\n').slice(-5).join(' | ')); }
}
relatar();
console.log(erros.length ? 'Gravado, mas há erros acima.' : 'Importado e validado.');
process.exit(erros.length ? 1 : 0);
