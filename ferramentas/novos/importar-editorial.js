// Importa o texto editorial de uma marca (ferramentas/brutos/<marca>/editorial.json, já conferido) para data/manufacturers/<marca>.json:
//   history e summary (PT/EN) e editorial { meta, organizacao, familias, outros, linhaDoTempo, faq, fontes }.
// Rodar:  node ferramentas/novos/importar-editorial.js major-craft   (pode ser repetido)
import path from 'node:path';
import { DATA, RAIZ, lerJson, gravarJson } from '../lib/comum.js';

const id = process.argv[2];
const ed = lerJson(path.join(RAIZ, 'ferramentas/brutos', id, 'editorial.json'));
if (!id || !ed) { console.log('Uso: node ferramentas/novos/importar-editorial.js <marca>  (precisa de ferramentas/brutos/<marca>/editorial.json)'); process.exit(1); }
const arq = path.join(DATA, 'manufacturers', id + '.json');
const m = lerJson(arq);
m.history = { pt: ed.historia.pt, en: ed.historia.en };
if (ed.resumo) m.summary = { pt: ed.resumo.pt, en: ed.resumo.en };
const { _revisao, historia, resumo, ...resto } = ed;
m.editorial = resto;
gravarJson(arq, m);
console.log(`ok ${id}: ${Object.keys(ed.familias || {}).length} famílias, ${ed.faq.length} perguntas, ${ed.linhaDoTempo.length} marcos`);
