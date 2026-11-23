// Painel de andamento do projeto "pesca vertical", do editorial (SEO-02) e dos vídeos. Só lê `data/`; não altera nada, não precisa de build.
//   node ferramentas/progresso-projeto.js           tabelas no terminal
//   node ferramentas/progresso-projeto.js --md      mesma saída em Markdown (para colar no guia)
// A coluna "Vertical" mostra "–" enquanto o campo `modalidade` não existir nos jigs (ele nasce na base técnica do projeto).
import fs from 'node:fs';
import path from 'node:path';

const DATA = path.resolve(import.meta.dirname, '..', 'data');
const md = process.argv.includes('--md');

const VERTICAL = [
  ['seafloor-control', 'Seafloor Control'], ['beat', '&beat'], ['shout', 'Shout!'], ['uroco', 'Uroco'], ['xesta', 'Xesta'],
  ['sea-falcon-bluing-hearts', 'Sea Falcon / Bluing Hearts'], ['tailwalk', 'Tailwalk'], ['deepliner', 'Deep Liner'],
  ['nature-boys', 'Nature Boys'], ['cb-one', 'CB ONE'], ['mc-works', 'MC Works'], ['bozles', 'Bozles'],
];
const EDITORIAL = [['jackall', 'Jackall'], ['jackson', 'Jackson'], ['megabass', 'Megabass'], ['hayabusa', 'Hayabusa'], ['maria', 'Maria'], ['blueblue', 'BlueBlue'], ['breaden', 'Breaden']];
const VIDEOS = [['daiwa', 'Daiwa'], ['jackall', 'Jackall'], ['major-craft', 'Major Craft']];

const lerJson = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const jigsDe = id => {
  const dir = path.join(DATA, 'jigs', id);
  return fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => f.endsWith('.json')).map(f => lerJson(path.join(dir, f))) : [];
};
const marca = id => { const f = path.join(DATA, 'manufacturers', id + '.json'); return fs.existsSync(f) ? lerJson(f) : {}; };
const temComprimento = j => (j.sizes || []).some(s => s.lengthMm);

function linha(id, nome) {
  const js = jigsDe(id), n = js.length, m = marca(id);
  const pt = js.filter(j => j.description?.pt).length, en = js.filter(j => j.description?.en).length;
  const vid = js.filter(j => (j.videos || []).length).length, comp = js.filter(temComprimento).length;
  const campo = js.some(j => 'modalidade' in j), vert = campo ? js.filter(j => j.modalidade === 'vertical').length : '–';
  return { id, nome, n, pt, en, vid, comp, vert, ed: m.editorial ? 'sim' : 'não' };
}
const pct = (a, b) => (b ? `${a}/${b}` : '–');
function tabela(titulo, lista, colunas) {
  const linhas = lista.map(([id, nome]) => linha(id, nome));
  const cab = colunas.map(c => c[0]);
  const corpo = linhas.map(l => colunas.map(c => String(c[1](l))));
  console.log(`\n${md ? '### ' : ''}${titulo}`);
  if (md) {
    console.log(`| ${cab.join(' | ')} |\n|${cab.map(() => '---').join('|')}|`);
    corpo.forEach(r => console.log(`| ${r.join(' | ')} |`));
  } else {
    const larg = cab.map((c, i) => Math.max(c.length, ...corpo.map(r => r[i].length)));
    const f = r => r.map((x, i) => x.padEnd(larg[i])).join('  ');
    console.log(f(cab)); console.log(larg.map(w => '-'.repeat(w)).join('  ')); corpo.forEach(r => console.log(f(r)));
  }
}

console.log(`${md ? '## ' : ''}Andamento do projeto (dados de ${new Date().toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' })})`);
tabela('Projeto vertical: 12 marcas', VERTICAL, [
  ['Marca', l => l.nome], ['Jigs', l => l.n], ['Desc. PT', l => pct(l.pt, l.n)], ['Desc. EN', l => pct(l.en, l.n)],
  ['Com vídeo', l => pct(l.vid, l.n)], ['Comprimento', l => pct(l.comp, l.n)], ['Vertical', l => l.vert], ['Editorial', l => l.ed],
]);
tabela('Editorial (SEO-02) das demais marcas grandes', EDITORIAL, [
  ['Marca', l => l.nome], ['Jigs', l => l.n], ['Desc. PT', l => pct(l.pt, l.n)], ['Desc. EN', l => pct(l.en, l.n)], ['Editorial', l => l.ed],
]);
tabela('Vídeos por marca (fichas com pelo menos um vídeo)', VIDEOS, [
  ['Marca', l => l.nome], ['Jigs', l => l.n], ['Com vídeo', l => pct(l.vid, l.n)],
]);
const todos = fs.readdirSync(path.join(DATA, 'jigs')).flatMap(m => jigsDe(m));
console.log(`\n${md ? '### ' : ''}Catálogo todo: ${todos.length} jigs, ${todos.filter(j => (j.videos || []).length).length} com vídeo, ${todos.filter(temComprimento).length} com comprimento.`);
