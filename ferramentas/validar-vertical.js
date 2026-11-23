// Valida a marcação "pesca vertical" dos jigs. Só lê `data/`; sai com erro (código 1) se alguma marcação não tiver a fonte do fabricante.
//   node ferramentas/validar-vertical.js
// Regra do projeto: um jig só é "vertical" quando o FABRICANTE o classifica assim. Por isso, `modalidade: "vertical"` exige
// `modalidadeFonte` com `url` (https) e `trecho` (a frase do fabricante). Sem isso, a marcação não vale.
import fs from 'node:fs';
import path from 'node:path';

const DATA = path.resolve(import.meta.dirname, '..', 'data', 'jigs');
const erros = [], porMarca = {};
let total = 0;
for (const marca of fs.readdirSync(DATA)) {
  for (const f of fs.readdirSync(path.join(DATA, marca)).filter(x => x.endsWith('.json'))) {
    const j = JSON.parse(fs.readFileSync(path.join(DATA, marca, f), 'utf8')), id = `${marca}/${f.replace('.json', '')}`;
    const marcado = 'modalidade' in j, temFonte = 'modalidadeFonte' in j;
    if (!marcado && !temFonte) continue;
    if (j.modalidade !== 'vertical') { erros.push(`${id}: modalidade deve ser "vertical" (veio ${JSON.stringify(j.modalidade)})`); continue; }
    const fonte = j.modalidadeFonte || {};
    if (!/^https:\/\//.test(fonte.url || '')) erros.push(`${id}: modalidadeFonte.url ausente ou sem https`);
    if (typeof fonte.trecho !== 'string' || fonte.trecho.trim().length < 6) erros.push(`${id}: modalidadeFonte.trecho (frase do fabricante) ausente ou curto demais`);
    total++; porMarca[marca] = (porMarca[marca] || 0) + 1;
  }
}
console.log(`Jigs marcados como vertical: ${total}${total ? ' ' + JSON.stringify(porMarca) : ''}`);
if (erros.length) { console.error(`\n${erros.length} problema(s):\n- ${erros.join('\n- ')}`); process.exit(1); }
console.log('Marcação de pesca vertical: ok');
