// Gera public/gpt/seo-02/<marca>.txt: prompt SEO-02 (docs/prompts-gpt/SEO-02.md) + dados atuais da marca colados no texto (famílias, modelos, pesos, cores, fora de linha),
// para o GPT abrir por endereço público (https://jigpedia.com/gpt/seo-02/<marca>.txt) ou para colar na conversa. Roda sozinho antes de cada build; os .txt não vão para o git.
// Para liberar outra marca: acrescentar o id em MARCAS.
import fs from 'node:fs';
import path from 'node:path';
import { DATA, PUBLIC, RAIZ, lerJson } from './lib/comum.js';

const MARCAS = ['major-craft', 'little-jack', 'shimano', 'daiwa', 'palms', 'duo'];
const md = fs.readFileSync(path.join(RAIZ, 'docs/prompts-gpt/SEO-02.md'), 'utf8');
const prompt = md.match(/```text\n([\s\S]*?)\n```/)[1];
// O catálogo guarda "Jigpara" como uma série só; o site da marca separa Vertical e Micro como linhas próprias. Para o texto, a Jigpedia usa a divisão do site.
// Shimano: as famílias vêm do campo series de cada jig (ferramentas/novos/shimano-familias.js).
const NOTAS = { duo: 'O site oficial da DUO (duo-inc.co.jp) abre normalmente (há também um site global da marca, ligado no menu). Os nomes de família abaixo são agrupamentos da Jigpedia pelo nome dos produtos, não necessariamente linhas oficiais: confirme como a DUO chama cada linha (Drag Metal, Metal Garage, Beach Walker, Tetra Works) e, se o nome oficial for outro, explique em "lacunas" sem mudar os nomes dos grupos no JSON. O Drag Metal Cast também tem versões (por exemplo, Swimmer). O Drag Metal Refall (tenya para tachiuo, 40/50/60 gō) ainda não está no catálogo e não deve entrar no texto.', palms: 'O site oficial da Palms (palmsjapan.com) abre normalmente. Os nomes de família abaixo são agrupamentos da Jigpedia pelo nome dos produtos, não necessariamente linhas oficiais: confirme como a Palms chama cada linha (Slow Blatt, Jigaro, The Dax, The Smelt, Giopick, Hexer, BitArts…) e, se o nome oficial for outro, explique em "lacunas" sem mudar os nomes dos grupos no JSON.', daiwa: 'O site oficial da Daiwa (daiwa.com/jp) abre normalmente. Os nomes de família abaixo são agrupamentos da Jigpedia pelo nome dos produtos, não necessariamente linhas oficiais: confirme como a Daiwa chama cada linha (Saltiga, Kyohga, TG Bait, Samurai, Flat Junkie Hirametal, Moazan, Kohga…) e, se o nome oficial for outro, explique em "lacunas" sem mudar os nomes dos grupos no JSON. Kohga (Blade Breaker TG Tamagami e Head) são tai-rabá (tairaba), não jigs metálicos clássicos: diga isso no texto. Os dois Zakana vêm do site da Daiwa dos EUA (daiwa.us).', shimano: 'A página de produto da Shimano (fish.shimano.com) pode bloquear acesso automático; use o navegador, as versões ja-JP e global, o catálogo em PDF e as páginas de conteúdo (fishingstyle, special_contents). Os nomes de família abaixo são agrupamentos da Jigpedia pelo nome dos produtos, não necessariamente linhas oficiais: confirme como a Shimano chama cada linha e, se o nome oficial for outro, explique em "lacunas" sem mudar os nomes dos grupos no JSON. Já decidido: Wind Lip (jig minnow) e Trident (sinking pencil) estão fora do escopo.' };
const famLittleJack = j => (j.slug.startsWith('metal-adict') ? 'Metal Adict' : j.slug.startsWith('micro-adict') ? 'Micro Adict' : j.slug.startsWith('morekeen') ? 'MoreKeen' : null);
const FAMILIA = { 'little-jack': famLittleJack, 'major-craft': j => (j.series === 'Jigpara' ? (j.slug.startsWith('jigpara-vertical') ? 'Jigpara Vertical' : j.slug.startsWith('jigpara-micro') ? 'Jigpara Micro' : 'Jigpara') : j.series) };
// Complemento: depois da primeira rodada, pede só o texto das famílias que ainda não têm (menos para o GPT ler e conferir).
const COMPL = { shimano: { familias: ['Ocea Sixride / Sixside', 'Ocea Tungman', 'Ocea SL Sardine', 'Ocea EJ', 'Ocea Long Waver'], outros: ['OCEA FLAT LIGHT', 'OCEA METAL SHOT TG SPANISH MACKEREL', 'OCEA PEBBLE LIGHT', 'OCEA SARDINE WAVER SAKURA SP'], jaTem: 'Coltsniper, Ocea Stinger Butterfly, Soare, Spin Beam, Ocea Fall, Current Sniper Jig, Exsence e 三型投式 30g' } };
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
  const c = COMPL[id];
  if (c) {
    const sel = [...fams.filter(f => c.familias.includes(f)).map(f => [f, js.filter(j => j.series === f)]), ['Outros (modelos que ainda faltam descrever)', js.filter(j => c.outros.includes(j.name.toUpperCase()))]].filter(([, l]) => l.length);
    const ln = sel.flatMap(([nome, l]) => [`GRUPO PARA ESCREVER AGORA: ${nome} — ${l.length} ${l.length === 1 ? 'modelo' : 'modelos'}, pesos de ${faixa(l)}`, ...l.map(j => `  - ${j.name}: pesos ${pesos(j).map(fm).join(' / ')} g; ${j.colors.length} cores; página oficial ${j.links.manufacturer}`)]);
    const aviso = `COMPLEMENTO — LEIA ISTO PRIMEIRO. Esta é a segunda rodada da marca ${m.name}. Já temos o texto de: ${c.jaTem}, além de história, linha do tempo e perguntas. Escreva SOMENTE os grupos listados abaixo, no mesmo formato JSON de sempre: preencha "familias" (uma entrada por grupo de família), "outros" (só os modelos listados no grupo "Outros"), "fontes" e "lacunas"; deixe "historia", "linha_do_tempo", "faq" e "termos_de_busca" como listas ou textos vazios. Mantenha os nomes dos grupos exatamente como estão. Todas as regras abaixo continuam valendo (nada inventado, cada fato com fonte aberta por você agora).\n\n`;
    fs.writeFileSync(path.join(dir, id + '-complemento.txt'), aviso + `MARCA: ${m.name}\n` + ln.join('\n') + '\n\n' + prompt);
    console.log(`gpt/seo-02/${id}-complemento.txt: ${sel.length} grupos`);
  }
  console.log(`gpt/seo-02/${id}.txt: ${((bloco + prompt).length / 1024).toFixed(1)} KB`);
}
