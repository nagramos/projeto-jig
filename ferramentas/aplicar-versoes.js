// Grava as versões de um modelo a partir de um arquivo "bruto" (o que foi lido de cada versão).
//   node ferramentas/aplicar-versoes.js duo/drag-metal-cast caminho/do/bruto.json
// Normalmente não precisa rodar à mão: ler-versoes-navegador.cjs já chama isto no final.
import path from 'node:path';
import { DATA, lerJson, gravarJson, hoje } from './lib/comum.js';
import { montarVersoes, aplicarVersoes } from './lib/versoes.js';

export function aplicar(alvo, brutos) {
  const [fab, modelo] = alvo.split('/');
  const caminho = path.join(DATA, 'jigs', fab, modelo + '.json');
  const jig = lerJson(caminho);
  if (!jig) throw new Error('modelo não encontrado: ' + alvo);
  // fotos que já estão salvas no site (pela foto original do fabricante)
  const fotosLocais = {};
  for (const c of [...(jig.colors || []), ...(jig.versions || []).flatMap(v => v.colors)]) {
    if (c.sourceImage && c.image && !/^https?:/.test(c.image)) fotosLocais[c.sourceImage] = c.image;
  }
  const versions = montarVersoes(brutos, { url: jig.links?.manufacturer || null, fotosLocais });
  const novo = aplicarVersoes(jig, versions);
  novo.description = { ja: versions[0]?.description.ja || jig.description?.ja || '', pt: jig.description?.pt || '' };
  if (!novo.images?.main) novo.images = { ...novo.images, main: versions[0]?.image || null };
  novo.status =jig.status === 'reviewed' ? 'reviewed' : 'extracted';
  novo.source = { ...jig.source, reader: 'versoes', fetchedAt: hoje() };
  gravarJson(caminho, novo);
  return novo;
}

if (process.argv[1] && import.meta.url.endsWith(path.basename(process.argv[1]))) {
  const [alvo, arquivo] = process.argv.slice(2);
  if (!alvo || !arquivo) { console.log('Uso: node ferramentas/aplicar-versoes.js <fabricante/modelo> <bruto.json>'); process.exit(1); }
  const novo = aplicar(alvo, lerJson(arquivo));
  for (const v of novo.versions) console.log(`✓ ${v.name.padEnd(26)} | ${v.sizes.map(s => s.weightG).join('/')} g | ${v.colors.length} cores`);
}
