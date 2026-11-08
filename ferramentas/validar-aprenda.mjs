// Confere os dados da página Aprenda: ids únicos, tempos de início, links com &t=, referências e a palavra proibida.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ler = f => JSON.parse(fs.readFileSync(path.join(raiz, f), 'utf8'));
const ap = ler('data/aprenda.json'); const erros = [];
const arquivos = fs.readdirSync(path.join(raiz, 'data/videos')).filter(f => f.endsWith('.json'));
const vids = arquivos.map(f => ler('data/videos/' + f)); const aprenda = vids.filter(v => v.colecao === 'aprenda');
const ids = aprenda.map(v => v.youtubeId);
if (new Set(ids).size !== ids.length) erros.push('ids repetidos nos registros');
if (ids.length !== 23) erros.push(`esperados 23 vídeos da Aprenda, há ${ids.length}`);
const usados = [...ap.secoes.flatMap(s => s.videos), ...ap.selecao, ap.destaque];
for (const id of usados) if (!ids.includes(id)) erros.push('referência sem registro: ' + id);
const nasSecoes = ap.secoes.flatMap(s => s.videos);
if (new Set(nasSecoes).size !== nasSecoes.length) erros.push('vídeo repetido entre seções');
for (const id of ids) if (!nasSecoes.includes(id)) erros.push('vídeo fora de qualquer seção: ' + id);
const por = id => aprenda.find(v => v.youtubeId === id);
for (const [id, s] of [['lFZvvANX-7I', 272], ['gRgHxqD-wGU', 923]]) {
  const v = por(id); if (v?.inicio !== s) erros.push(`início de ${id} deveria ser ${s}`); if (!v?.youtube.includes(`&t=${s}s`)) erros.push(`link de ${id} sem &t=${s}s`);
}
if (ap.destaque !== 'p2gEqXbjoDQ') erros.push('destaque deveria ser p2gEqXbjoDQ');
for (const id of ids) { const v = por(id); if (!v.titulo || !v.original || !v.canal) erros.push('campos vazios em ' + id); if (/[?&](list|index|si)=/.test(v.youtube)) erros.push('link com list/index/si: ' + id); }
const texto = [fs.readFileSync(path.join(raiz, 'data/aprenda.json'), 'utf8'), ...arquivos.map(f => fs.readFileSync(path.join(raiz, 'data/videos', f), 'utf8'))].join('\n');
if (/academy/i.test(texto)) erros.push('a palavra Academy aparece nos dados');
console.log(`vídeos Aprenda: ${ids.length} | seções: ${ap.secoes.length} | seleção: ${ap.selecao.length} | curtos (Short): ${aprenda.filter(v => v.curto).map(v => v.youtubeId).join(', ')}`);
console.log('seções:', ap.secoes.map(s => `${s.indice}=${s.videos.length}`).join(' '));
console.log('inícios:', aprenda.filter(v => v.inicio).map(v => `${v.youtubeId}=${v.inicio}s`).join(', '));
if (erros.length) { console.log('ERROS:\n - ' + erros.join('\n - ')); process.exit(1); } else console.log('OK: dados conferidos');
