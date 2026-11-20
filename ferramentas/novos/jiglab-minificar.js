// Gera public/jogos/jiglab/jogo.html a partir da fonte legível em ferramentas/brutos/jiglab/jiglab-fonte.html.
// Mantém o HTML e o CSS como estão; só o <script> é compactado e tem os nomes trocados (terser), para dificultar
// uma cópia por simples visualização do código. Isso NÃO impede ver ou salvar a página: qualquer navegador permite
// isso (Ctrl+S, "ver código-fonte", ferramentas do desenvolvedor); nenhum site consegue bloquear isso de verdade.
// Rodar depois de editar a fonte: npm run jiglab:build
import fs from 'node:fs';
import path from 'node:path';
import { minify } from 'terser';
import { RAIZ } from '../lib/comum.js';

const FONTE = path.join(RAIZ, 'ferramentas/brutos/jiglab/jiglab-fonte.html');
const DESTINO = path.join(RAIZ, 'public/jogos/jiglab/jogo.html');

const html = fs.readFileSync(FONTE, 'utf8');
const abre = html.indexOf('<script>');
const fecha = html.indexOf('</script>', abre);
if (abre === -1 || fecha === -1) throw new Error('Não achei um único bloco <script>...</script> na fonte.');
const antes = html.slice(0, abre + '<script>'.length);
const codigo = html.slice(abre + '<script>'.length, fecha);
const depois = html.slice(fecha);

const resultado = await minify(codigo, {
  compress: { passes: 2 },
  mangle: { toplevel: true },
  format: { comments: false },
});
if (!resultado.code) throw new Error('terser não devolveu código.');

fs.mkdirSync(path.dirname(DESTINO), { recursive: true });
fs.writeFileSync(DESTINO, antes + resultado.code + depois);
console.log(`✓ jogo.html gerado: ${(fs.statSync(FONTE).size / 1024).toFixed(0)} KB -> ${(fs.statSync(DESTINO).size / 1024).toFixed(0)} KB`);
