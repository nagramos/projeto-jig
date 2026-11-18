// Lista os títulos de notícias (janela de 6 meses) que ainda não têm tradução para o português.
// Traduções ficam em data/noticias-traducoes.json: { "<id>": { "pt": "...", "en": "..." } } (en é opcional para títulos já em inglês).
// Uso: node ferramentas/noticias/pendentes-traducao.js
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const ler = f => JSON.parse(fs.readFileSync(path.join(raiz, 'data', f), 'utf8'));
const trad = ler('noticias-traducoes.json');
const limite = new Date(Date.now() - 185 * 864e5).toISOString().slice(0, 10);
const itens = [...ler('noticias-auto.json').itens, ...(ler('noticias.json').itens || [])];
const falta = itens.filter(n => n.data >= limite && !n.pt && !trad[n.id] && !/^[\x00-\x7F]*$/.test(n.titulo || '') || (n.data >= limite && !n.pt && !trad[n.id] && n.idioma === 'en'));
for (const n of falta) console.log(`${n.id}\t${n.data}\t${n.idioma}\t${n.titulo}`);
console.log(`\n${falta.length} título(s) sem tradução.`);
