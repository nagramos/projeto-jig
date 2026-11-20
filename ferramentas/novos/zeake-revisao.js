// Zeake: revisão completa em 20/11/2026, lida direto das páginas oficiais (https://zeake.jp/items/<modelo>/).
// Dados: ferramentas/brutos/zeake/zeake.json (códigos, cores em japonês, pesos, comprimentos, preços, textos e URLs das fotos ORIGINAIS).
// Antes: baixar as fotos originais (1700 px) das URLs do JSON para uma pasta (nome = caminho com / trocado por _), uma por vez e com pausa,
// e rodar ferramentas/novos/zeake-limpar-fundo.py ORIGINAIS LIMPAS (fundo branco e recorte justo).
// Rodar com: NODE_USE_ENV_PROXY=1 ZEAKE_ORIG=/originais ZEAKE_LIMPAS=/limpas node ferramentas/novos/zeake-revisao.js
import fs from 'node:fs';
import path from 'node:path';
import { DATA, PUBLIC, RAIZ, lerJson, gravarJson } from '../lib/comum.js';
import { gravarModelo } from './montar.js';

const FAB = 'zeake';
const ORIG = process.env.ZEAKE_ORIG || '';
const LIMPAS = process.env.ZEAKE_LIMPAS || '';
const bruto = lerJson(path.join(RAIZ, 'ferramentas/brutos/zeake/zeake.json'));
const nomeArq = u => u.split('/uploads/')[1].replace(/\//g, '_');
// foto de cor: versão limpa (PNG) se existir; foto de UV (fundo preto): original
const localCor = u => {
  const l = LIMPAS && path.join(LIMPAS, nomeArq(u).replace(/\.[^.]+$/, '.png'));
  if (l && fs.existsSync(l)) return l;
  return localUv(u);
};
const localUv = u => {
  const f = ORIG && path.join(ORIG, nomeArq(u));
  return f && fs.existsSync(f) ? f : u;
};

// guarda datas de cadastro dos modelos que já existiam e limpa o que era antigo (fotos de 263 px e registros fundidos)
const pastaDados = path.join(DATA, 'jigs', FAB);
const antigos = {};
for (const f of fs.readdirSync(pastaDados)) { const j = lerJson(path.join(pastaDados, f)); if (j) antigos[j.slug] = { addedAt: j.addedAt, addedTs: j.addedTs }; fs.rmSync(path.join(pastaDados, f)); }
fs.rmSync(path.join(PUBLIC, 'images/jigs', FAB), { recursive: true, force: true });

for (const m of bruto.modelos) {
  const sizes = m.tamanhos.filter(t => t.peso <= 60).map(t => ({ weightG: t.peso, lengthMm: t.comprimento_mm ?? null, priceJpy: t.preco_imposto ?? null }));
  const acima = m.tamanhos.filter(t => t.peso > 60).map(t => t.peso);
  const colors = m.cores.map(c => ({ code: c.codigoUnico || c.codigo, nameJa: c.nomeJa, name: c.nome, weightsG: c.pesos.filter(p => p <= 60 || m.slug === 's-gravityy-vibration95'), image: localCor(c.foto), fonte: c.foto }));
  const galeria = m.cores.filter(c => c.fotoUv).map(c => localUv(c.fotoUv));
  const desc = [...m.subtitulo, ...m.descricaoJa].filter(Boolean).join('\n\n');
  await gravarModelo({
    fab: FAB, slug: m.slug, name: m.nome, nameJa: m.nomeKatakana, url: m.pagina, aparar: true,
    sizes: m.slug === 's-gravityy-vibration95' ? [{ weightG: 28, lengthMm: 95, priceJpy: 1650 }] : sizes,
    colors, description: desc, features: [], galeria,
  });
  const arq = path.join(pastaDados, m.slug + '.json');
  const j = lerJson(arq);
  if (antigos[m.slug]?.addedAt) { j.addedAt = antigos[m.slug].addedAt; j.addedTs = antigos[m.slug].addedTs; }
  j.status = 'extracted'; // conferido contra a página oficial, ainda sem revisão de uma pessoa
  j.source = { ...j.source, reader: 'novos/zeake-revisao', note: 'Códigos, nomes de cor, preços (com imposto) e textos copiados da página oficial; peso por cor = pesos da tabela de preço da mesma seção da página.' + (acima.length ? ` A linha tem também ${acima.join('/')} g (fora do catálogo, que só traz até 60 g).` : '') };
  gravarJson(arq, j);
}

// empresa
const arqFab = path.join(DATA, 'manufacturers', FAB + '.json');
const f = lerJson(arqFab);
gravarJson(arqFab, {
  ...f, nameJa: 'ジーク', founded: 2017, headquarters: 'Odawara, Kanagawa',
  links: { website: 'https://zeake.jp/', instagram: 'https://www.instagram.com/zeake2017official/', youtube: 'https://www.youtube.com/channel/UC9crJzwcPL2AXv0mAnR2DHA' },
  summary: {
    pt: `Fabricante japonesa de iscas de pesca (株式会社ジーク, Zeake Inc.), de Odawara, na província de Kanagawa, fundada em novembro de 2017. No catálogo da Jigpedia estão ${bruto.modelos.length} modelos conferidos na página oficial: metal jigs, jigs de zinco e de tungstênio, blade jigs (com lâmina na cauda) e uma vibração, com pesos de 6 a 60 g e ${bruto.modelos.reduce((n, m) => n + m.cores.length, 0)} cores. A marca vende também varas, bolsas e outros acessórios, que ficam fora do catálogo.`,
    en: `Japanese fishing lure maker (株式会社ジーク, Zeake Inc.) based in Odawara, Kanagawa, founded in November 2017. Jigpedia lists ${bruto.modelos.length} models checked against the official pages: metal jigs, zinc and tungsten jigs, blade jigs (with a blade on the tail) and one vibration lure, with weights from 6 to 60 g and ${bruto.modelos.reduce((n, m) => n + m.cores.length, 0)} colors. The brand also sells rods, bags and other accessories, which are not part of the catalog.`,
  },
  summarySources: ['https://zeake.jp/product/', 'https://zeake.jp/company/'],
});
console.log('ok');
