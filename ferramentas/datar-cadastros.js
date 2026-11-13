// Registra quando cada jig foi cadastrado (data e hora do commit que criou o arquivo) em data/cadastro-datas.json.
// Serve à ordem de "Atualizações" e da página "Últimos jigs" (o campo addedAt só tem o dia, e centenas de jigs entram no mesmo dia).
// Jigs novos importados por montar.js já gravam a hora em addedTs; este script só completa os que ainda não têm.
//   node ferramentas/datar-cadastros.js        (pode ser repetido; só acrescenta o que falta)
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { DATA, RAIZ, lerJson, gravarJson } from './lib/comum.js';

const arq = path.join(DATA, 'cadastro-datas.json');
const mapa = lerJson(arq, {});
let novos = 0;
// uma única passada pelo histórico: para cada commit que ADICIONOU arquivos, "<data ISO>" seguido dos nomes (do mais novo ao mais antigo)
const saida = execFileSync('git', ['log', '--diff-filter=A', '--name-only', '--format=#%cI', '--', 'data/jigs'], { cwd: RAIZ, maxBuffer: 1 << 28 }).toString();
let quando = '';
const criado = {};
for (const linha of saida.split('\n')) {
  if (linha.startsWith('#')) { quando = linha.slice(1); continue; }
  const m = linha.match(/^data\/jigs\/([^/]+)\/([^/]+)\.json$/);
  if (m) criado[`${m[1]}/${m[2]}`] = quando; // o último valor lido é o commit mais antigo (a criação)
}
for (const fab of fs.readdirSync(path.join(DATA, 'jigs'))) {
  for (const f of fs.readdirSync(path.join(DATA, 'jigs', fab))) {
    const id = `${fab}/${f.replace(/\.json$/, '')}`;
    if (mapa[id]) continue;
    const iso = criado[id] || lerJson(path.join(DATA, 'jigs', fab, f))?.addedAt || '';
    if (iso) { mapa[id] = iso; novos++; }
  }
}
gravarJson(arq, Object.fromEntries(Object.entries(mapa).sort(([a], [b]) => a.localeCompare(b))));
console.log(`cadastro-datas.json: ${Object.keys(mapa).length} jigs (${novos} novos)`);
