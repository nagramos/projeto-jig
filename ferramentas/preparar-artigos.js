// Copia src/artigos/{glossario,guias}/*.md (e as traduções em src/artigos/en/) para src/artigos-gerado/ convertendo
// fotos, galerias e vídeos do formato simples (ver src/artigos/LEIA-ME.md).
// Roda sozinho antes de "npm run build" e "npm run dev".
import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { transformaMarkdown } from '../src/lib/md-artigos.js';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..', 'src');
const de = join(raiz, 'artigos');
const para = join(raiz, 'artigos-gerado');
rmSync(para, { recursive: true, force: true });
let n = 0;
for (const pasta of ['glossario', 'guias', 'en/glossario', 'en/guias']) { // en/: traduções em inglês
  mkdirSync(join(para, pasta), { recursive: true });
  if (!existsSync(join(de, pasta))) continue;
  for (const f of readdirSync(join(de, pasta)).filter(x => x.endsWith('.md'))) {
    writeFileSync(join(para, pasta, f), transformaMarkdown(readFileSync(join(de, pasta, f), 'utf8')));
    n++;
  }
}
// Links internos dos artigos em inglês: /en/aprenda/<glossario|guias>/<slug>/ só vale se a tradução existir (senão seria página 404).
const erros = [];
for (const pasta of ['en/glossario', 'en/guias']) {
  if (!existsSync(join(de, pasta))) continue;
  for (const f of readdirSync(join(de, pasta)).filter(x => x.endsWith('.md'))) {
    for (const [, tipo, slug] of readFileSync(join(de, pasta, f), 'utf8').matchAll(/\/en\/aprenda\/(glossario|guias)\/([\w-]+)\/?/g))
      if (!existsSync(join(de, 'en', tipo, slug + '.md'))) erros.push(`src/artigos/${pasta}/${f}: link para /en/aprenda/${tipo}/${slug}/, que ainda não foi traduzido (use /aprenda/${tipo}/${slug}/, em português)`);
  }
}
if (erros.length) { console.error(`Links quebrados nos artigos em inglês:\n- ${erros.join('\n- ')}`); process.exit(1); }
console.log(`Artigos preparados: ${n}`);
