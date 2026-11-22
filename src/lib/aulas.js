// Aulas em vídeo (página /aprenda/): registros compactos, rótulos dos eixos, páginas de assunto/estilo e guias relacionados.
import { videosCadastrados } from './dados.js';
import { glossario, guias, achar } from './artigos.js';
import { norm } from './busca.js';

export const ROTULOS = {
  nivel: { iniciante: 'Iniciante', intermediario: 'Intermediário', avancado: 'Avançado' },
  estilo: { 'shore-jigging': 'Shore jigging', praia: 'Praia (surf)', 'shore-slow': 'Shore slow', 'blade-jigging': 'Blade jigging', microjig: 'Microjig' },
  assunto: { fundamentos: 'Fundamentos', equipamento: 'Equipamento', 'escolher-o-jig': 'Escolher o jig', montagem: 'Montagem (nó e anzol)', tecnica: 'Técnica de operação', arremesso: 'Arremesso', estrategia: 'Estratégia' },
  peixe: { pelagicos: 'Pelágicos (buri, kanpachi)', 'sawara-e-cavalas': 'Sawara e cavalas', 'linguado-e-flatfish': 'Linguado e flatfish', 'peixes-de-fundo': 'Peixes de fundo', seabass: 'Seabass' },
  tipo: { short: 'Short e compacto', 'semilongo-e-longo': 'Semilongo e longo', 'centro-de-gravidade': 'Centro de gravidade', traseiro: 'Traseiro (lançamento)', tungstenio: 'Tungstênio', 'com-lamina': 'Com lâmina (blade, spin)', micro: 'Micro', assimetrico: 'Assimétrico (slide)', varios: 'Vários tipos' },
};
export const EIXOS = [['estilo', 'Estilo de pesca'], ['assunto', 'Assunto'], ['peixe', 'Peixe-alvo'], ['tipo', 'Tipo de jig']];
// nome do campo no registro por eixo
export const CAMPO = { nivel: 'n', estilo: 'e', assunto: 'a', peixe: 'p', tipo: 'j' };
export const POR_PAGINA = 24;
const ordemNivel = Object.keys(ROTULOS.nivel), ordemAssunto = Object.keys(ROTULOS.assunto);
const fmt = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/** Registros ordenados do básico ao avançado (nível, depois assunto, depois título). */
export function registrosAulas() {
  const lista = videosCadastrados.filter(v => v.colecao === 'aprenda' && v.youtubeId && v.nivel).map(v => {
    const ent = (v.entradas || []).map(e => [e.assunto, e.inicio, e.rotulo || '']);
    const st = ent.length ? ent[0][1] : (v.inicio || 0);
    const r = {
      i: v.youtubeId, t: v.titulo, c: (v.canal || '').replace(/ ·.*$/, ''), n: v.nivel, e: v.estilos || [], a: v.assuntos || [], p: v.peixes || [], j: v.tipos || [],
      ent, st, s: v.selo || '', q: '',
    };
    r.q = norm([v.titulo, v.original, v.canal, ROTULOS.nivel[v.nivel], ...r.e.map(x => ROTULOS.estilo[x]), ...r.a.map(x => ROTULOS.assunto[x]), ...r.p.map(x => ROTULOS.peixe[x]), ...r.j.map(x => ROTULOS.tipo[x]), ...ent.map(x => x[2])].filter(Boolean).join(' '));
    return r;
  });
  return lista.sort((x, y) => ordemNivel.indexOf(x.n) - ordemNivel.indexOf(y.n) || ordemAssunto.indexOf(x.a[0]) - ordemAssunto.indexOf(y.a[0]) || x.t.localeCompare(y.t, 'pt'));
}
/** O registro tem o valor do eixo? Vídeos "vários tipos" valem para todos os tipos. */
export function tem(r, eixo, valor) {
  if (eixo === 'nivel') return r.n === valor;
  const lista = r[CAMPO[eixo]];
  return lista.includes(valor) || (eixo === 'tipo' && valor !== 'varios' && lista.includes('varios'));
}
export const formatarTempo = fmt;

// Páginas próprias: só para assuntos e estilos com 4 ou mais aulas.
const MIN_PAGINA = 4;
const TEXTOS = {
  assunto: {
    fundamentos: ['Fundamentos do metal jig', 'O que é um metal jig, como funciona o shore jigging e o que levar para a primeira pescaria. Comece por aqui se nunca pescou com jig.'],
    equipamento: ['Equipamento para metal jig', 'Vara, carretilha ou molinete, linha e líder: como escolher o conjunto pelo peso do jig e pelo local de pesca.'],
    'escolher-o-jig': ['Como escolher o metal jig', 'Peso, formato, balanço e material: como escolher o jig para cada situação, com imagens submarinas e comparações.'],
    montagem: ['Nó e anzol no metal jig', 'Como amarrar o jig no líder e montar o assist hook: as formas simples que funcionam, e quando usar cada montagem.'],
    tecnica: ['Técnica de operação do metal jig', 'Como trabalhar o jig na água: one-pitch, jakajaka, lift and fall, fast jerk e as combinações, com demonstrações passo a passo.'],
    arremesso: ['Arremesso no shore jigging', 'Como lançar o jig mais longe: pendulum cast, o momento de soltar, erros comuns e a relação entre distância e peso do jig.'],
    estrategia: ['Estratégia no shore jigging', 'O que fazer quando o peixe não ataca: leitura do local, rotação de jigs e variação da apresentação.'],
  },
  estilo: {
    'shore-jigging': ['Shore jigging', 'Pesca com metal jig a partir da costa (molhes, quebra-mares e costões), do light ao pesado.'],
    praia: ['Metal jig na praia (surf)', 'Metal jig no surf, para linguado, magochi e peixes de fundo: leitura da praia, apresentação e distância.'],
    'shore-slow': ['Shore slow', 'O slow jigging adaptado à costa: controle do ritmo e da queda do jig, com aulas do Numata.'],
    'blade-jigging': ['Blade jigging', 'Jigs com lâmina e recolhimento rápido, a técnica mais usada para o sawara.'],
    microjig: ['Microjig', 'Jigs leves para o light game: aji, mebaru e pequenos pelágicos, do básico ao verão.'],
  },
};
const APROFUNDE = {
  assunto: { fundamentos: ['guias/metal-jig-para-iniciantes'], equipamento: ['guias/vara-molinete-e-linha-para-metal-jig-de-costa'], 'escolher-o-jig': ['guias/seis-tipos-de-metal-jig-coastal', 'guias/qual-peso-de-metal-jig-usar'], montagem: ['glossario/assist-e-anzol'], tecnica: ['glossario/one-pitch-e-meio-passo', 'glossario/jerk'], arremesso: [], estrategia: ['guias/testes-subaquaticos-o-que-provam'] },
  estilo: { 'shore-jigging': ['guias/metal-jig-para-iniciantes'], praia: [], 'shore-slow': ['guias/palms-slow-blatt-queda-horizontal'], 'blade-jigging': [], microjig: ['guias/micro-jigs-para-light-shore-jigging'] },
};
function relacionados(eixo, valor) {
  return (APROFUNDE[eixo]?.[valor] || []).map(c => achar(c.split('/')[1])).filter(Boolean);
}
/** Páginas de assunto e de estilo com 4+ aulas: [{ eixo, valor, slug, titulo, intro, total, rel }] */
export function paginasAulas() {
  const regs = registrosAulas(), out = [];
  for (const eixo of ['assunto', 'estilo']) for (const valor of Object.keys(ROTULOS[eixo])) {
    const total = regs.filter(r => tem(r, eixo, valor)).length;
    if (total >= MIN_PAGINA) out.push({ eixo, valor, caminho: `/aprenda/${eixo}/${valor}/`, titulo: TEXTOS[eixo][valor][0], intro: TEXTOS[eixo][valor][1], total, rel: relacionados(eixo, valor) });
  }
  return out;
}
export const totalPaginasLista = n => Math.max(1, Math.ceil(n / POR_PAGINA));
export { glossario, guias };
