// Gera public/gpt/seo-02/<marca>.txt: prompt SEO-02 (docs/prompts-gpt/SEO-02.md) + dados atuais da marca colados no texto (famílias, modelos, pesos, cores, fora de linha),
// para o GPT abrir por endereço público (https://jigpedia.com/gpt/seo-02/<marca>.txt) ou para colar na conversa. Roda sozinho antes de cada build; os .txt não vão para o git.
// Para liberar outra marca: acrescentar o id em MARCAS.
import fs from 'node:fs';
import path from 'node:path';
import { DATA, PUBLIC, RAIZ, lerJson } from './lib/comum.js';

const MARCAS = ['major-craft', 'little-jack', 'shimano'];
const md = fs.readFileSync(path.join(RAIZ, 'docs/prompts-gpt/SEO-02.md'), 'utf8');
const prompt = md.match(/```text\n([\s\S]*?)\n```/)[1];
// O catálogo guarda "Jigpara" como uma série só; o site da marca separa Vertical e Micro como linhas próprias. Para o texto, a Jigpedia usa a divisão do site.
// Shimano: o catálogo não guarda série; para o texto, as famílias são as linhas pelo nome (OCEA, COLTSNIPER, SOARE, SPIN BEAM...).
const famShimano = j => { const n = j.name.toUpperCase(); return /STINGER BUTTERFLY/.test(n) ? 'Ocea Stinger Butterfly' : /^OCEA|LONG WAVER/.test(n) ? 'Ocea' : /COLTSNIPER/.test(n) ? 'Coltsniper' : /^SOARE/.test(n) ? 'Soare' : /SPIN BEAM/.test(n) ? 'Spin Beam' : null; };
const NOTAS = { shimano: 'A página de produto da Shimano (fish.shimano.com) pode bloquear acesso automático; use o navegador, as versões ja-JP e global, o catálogo em PDF e as páginas de conteúdo (fishingstyle, special_contents). Os nomes de família abaixo são agrupamentos da Jigpedia pelo nome dos produtos, não necessariamente linhas oficiais: confirme como a Shimano chama cada linha e, se o nome oficial for outro, explique em "lacunas" sem mudar os nomes dos grupos no JSON. Já decidido: Wind Lip (jig minnow) e Trident (sinking pencil) estão fora do escopo.' };
const famLittleJack = j => (j.slug.startsWith('metal-adict') ? 'Metal Adict' : j.slug.startsWith('micro-adict') ? 'Micro Adict' : j.slug.startsWith('morekeen') ? 'MoreKeen' : null);
const FAMILIA = { shimano: famShimano, 'little-jack': famLittleJack, 'major-craft': j => (j.series === 'Jigpara' ? (j.slug.startsWith('jigpara-vertical') ? 'Jigpara Vertical' : j.slug.startsWith('jigpara-micro') ? 'Jigpara Micro' : 'Jigpara') : j.series) };
const fm = n => String(n).replace('.', ',');

for (const id of MARCAS) {
  const m = lerJson(path.join(DATA, 'manufacturers', id + '.json'));
  const pasta = path.join(DATA, 'jigs', id);
  const js = fs.readdirSync(pasta).sort().map(f => lerJson(path.join(pasta, f))); if (FAMILIA[id]) js.forEach(j => { j.series = FAMILIA[id](j); });
  const pesos = j => j.sizes.map(s => s.weightG);
  const faixa = l => { const t = l.flatMap(pesos); return t.length ? `${fm(Math.min(...t))} a ${fm(Math.max(...t))} g` : '-'; };
  const cont = new Map(); js.forEach(j => j.series && cont.set(j.series, (cont.get(j.series) || 0) + 1));
  const fams = [...cont].filter(([, n]) => n >= 2).map(([s]) => s);
  const grupos = [...fams.map(s => [s, js.filter(j => j.series === s)]), ['Outros (famílias de um modelo só)', js.filter(j => !fams.includes(j.series))]].filter(([, l]) => l.length);
  const linhas = [];
  for (const [nome, l] of grupos) {
    linhas.push(`FAMÍLIA: ${nome} — ${l.length} ${l.length === 1 ? 'modelo' : 'modelos'}, pesos de ${faixa(l)}, ${l.reduce((n, j) => n + j.colors.length, 0)} cores cadastradas`);
    for (const j of l) linhas.push(`  - ${j.name}${j.series && !fams.includes(j.series) ? ` (série ${j.series})` : ''}: pesos ${pesos(j).map(fm).join(' / ')} g; ${j.colors.length} cores${j.discontinued ? '; FORA DE LINHA' : ''}; página oficial ${j.links.manufacturer}`);
  }
  const bloco = `MARCA DESTA RODADA: ${m.name}${m.nameJa ? ` (${m.nameJa})` : ''}\n` +
    `DADOS DO CATÁLOGO (use exatamente estes números)\n- País de origem declarado: ${m.country}; sede: ${m.headquarters || 'não informada'}; fundação: ${m.founded || 'não informada'}\n- Site oficial: ${m.links?.website || '-'}\n` +
    `- Modelos no catálogo: ${js.length}; faixa de peso: ${faixa(js)}; cores cadastradas: ${js.reduce((n, j) => n + j.colors.length, 0)}; fora de linha: ${js.filter(j => j.discontinued).length}\n` +
    `- Resumo atual no site (pode e deve ser melhorado, sem contradizer os dados): ${m.summary?.pt || '-'}\n` + (NOTAS[id] ? `- Atenção com o site desta marca: ${NOTAS[id]}\n` : '') + '\n' + linhas.join('\n') + '\n\n';
  const dir = path.join(PUBLIC, 'gpt/seo-02'); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, id + '.txt'), bloco + prompt);
  console.log(`gpt/seo-02/${id}.txt: ${((bloco + prompt).length / 1024).toFixed(1)} KB`);
}
