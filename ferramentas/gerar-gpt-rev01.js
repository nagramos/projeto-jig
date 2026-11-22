// Gera public/gpt/rev-01/<marca>.txt: prompt REV-01 + cadastro atual da marca, tudo num texto só, para o GPT abrir por endereço público
// (https://jigpedia.com/gpt/rev-01/<marca>.txt) ou para colar na conversa. Roda sozinho antes de cada build; os .txt não vão para o git.
// Para liberar outra marca: acrescentar o id dela em MARCAS.
import fs from 'node:fs';
import path from 'node:path';
import { DATA, PUBLIC, RAIZ, lerJson } from './lib/comum.js';

const MARCAS = ['little-jack', 'major-craft', 'shimano'];
const ALVOS = { 'little-jack': ['Metal Adict Type Zero (já temos Metal Adict 05 e Type03)'], shimano: ['Soare Metal Shot TG'] };
const NOTAS = { shimano: 'A Shimano tem site japonês (fish.shimano.com/ja-JP) e sites globais/regionais com nomes e fotos às vezes diferentes: confira os dois. Varra todas as linhas de jig e de lure (de margem e de barco) e os lançamentos 2025 e 2026. Já decidimos que Wind Lip (jig minnow) e Trident (sinking pencil) estão FORA do escopo; não os reabra. Procure especialmente variantes (por exemplo versões Shot, TG/tungstênio e Spanish Mackerel) que possam estar juntas num registro nosso ou faltando.', 'major-craft': 'O site da Major Craft é grande, com muitas páginas e categorias separadas por linha (Jigpara, Jigpara Vertical, Jigpara Micro, Maki Jig, First Jig, Tachijigi Dojo, Crossride e outras), além de catálogo em PDF (há versão em inglês). Abra TODAS as categorias de jig e de lure, as páginas de produtos antigos ou fora de linha e o catálogo em PDF; não pare na primeira categoria. Hoje 26 dos 33 modelos nossos estão sem comprimento: o catálogo em PDF e as tabelas de especificação costumam trazê-los.' };

const md = fs.readFileSync(path.join(RAIZ, 'docs/prompts-gpt/REV-01.md'), 'utf8');
let prompt = md.match(/```text\n([\s\S]*?)\n```/)[1];
prompt = prompt.replace(/\(pelo cadastro_cores\.csv\)/g, '(pelo cadastro colado acima)').replace(/cadastro_modelos\.csv/g, 'o cadastro colado acima').replace(/ \(os sites oficiais cadastrados estão em cadastro_marcas\.csv\)/g, '');
const ini = prompt.indexOf('MARCA(S) DESTA RODADA'), fim = prompt.indexOf('2. O QUE O JIGPEDIA ACEITA');

const fixos = `PROBLEMAS JÁ CONHECIDOS (confirme cada um e procure outros iguais)
- Fotos: as do Jigpedia são WebP de no máximo 800 px, geradas do que o site mostrava na importação (às vezes miniatura). Queremos o ARQUIVO ORIGINAL ou a maior versão. Algumas fotos de cor mostram exemplar de peso diferente do da linha.
- Nomes de cor: o japonês vem do site; o inglês é tradução AUTOMÁTICA por dicionário, muitas vezes truncada ou estranha (corrija se houver nome oficial em inglês).
- Procure registros nossos que juntam produtos diferentes, ou produtos do site que dividimos em dois.`;

for (const id of MARCAS) {
  const m = lerJson(path.join(DATA, 'manufacturers', id + '.json'));
  const pasta = path.join(DATA, 'jigs', id);
  const js = fs.readdirSync(pasta).sort().map(f => lerJson(path.join(pasta, f)));
  const semC = js.filter(j => j.sizes.every(s => !s.lengthMm)).map(j => j.name), semP = js.filter(j => j.sizes.every(s => !s.priceJpy)).map(j => j.name);
  const linhas = [];
  for (const j of js) {
    linhas.push(`MODELO: ${j.name} | slug ${j.slug} | japonês: ${j.nameJa || '-'} | página: ${j.links.manufacturer}`);
    linhas.push(`  pesos (g): ${j.sizes.map(s => s.weightG).join(' / ')} | comprimentos (mm): ${j.sizes.map(s => `${s.weightG}g=${s.lengthMm ?? '?'}`).join(' / ')} | preços sem imposto (JPY): ${j.sizes.map(s => `${s.weightG}g=${s.priceJpy ?? '?'}`).join(' / ')}`);
    linhas.push(`  fotos: ${j.colors.filter(c => c.image).length} de cor + ${(j.images.gallery || []).length} de galeria; ${j.colors.length} cores (código ; nome japonês ; inglês automático ; pesos):`);
    for (const c of j.colors) linhas.push(`    ${c.code} ; ${c.nameJa || '-'} ; ${c.name || '-'} ; ${(c.weightsG || []).join('/')}`);
  }
  const bloco = `MARCA DESTA RODADA\n- ${m.name} (site oficial cadastrado: ${m.links?.website || '-'}) — ${js.length} modelos no Jigpedia hoje.\n\n` +
    `1. CADASTRO ATUAL DO JIGPEDIA (colado aqui, não há anexos)\nO objetivo é CORRIGIR, COMPLETAR e ACRESCENTAR, não repetir.\n` +
    `Lacunas desta marca: modelos sem NENHUM comprimento: ${semC.join(', ') || 'nenhum'}; sem NENHUM preço: ${semP.join(', ') || 'nenhum'}.\n` +
    (ALVOS[id] ? `Modelos que sabemos que faltam: ${ALVOS[id].join('; ')}.\n` : '') + (NOTAS[id] ? `Atenção com o site desta marca: ${NOTAS[id]}\n` : '') + `\n${fixos}\n\n` + linhas.join('\n') + '\n\n';
  const final = prompt.slice(0, ini) + bloco + prompt.slice(fim);
  const dir = path.join(PUBLIC, 'gpt/rev-01'); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, id + '.txt'), final.replace(/\n10\. ENTREGA/, '\n10. ENTREGA'));
  console.log(`gpt/rev-01/${id}.txt: ${(final.length / 1024).toFixed(1)} KB`);
}
