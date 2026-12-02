// Carrega os dados da pasta data/ (JSON) e oferece funções de apoio para as páginas.
import { rota, numL, paisEn, paisJa } from './i18n.js';

const arquivosFab = import.meta.glob('../../data/manufacturers/*.json', { eager: true, import: 'default' });
const arquivosJig = import.meta.glob('../../data/jigs/*/*.json', { eager: true, import: 'default' });
const arquivosHome = import.meta.glob('../../data/home.json', { eager: true, import: 'default' });
const arquivosDatas = import.meta.glob('../../data/cadastro-datas.json', { eager: true, import: 'default' });

const arquivosCores = import.meta.glob('../../data/traducoes/cores-en.json', { eager: true, import: 'default' });
const arquivosTextos = import.meta.glob('../../data/traducoes/textos-pt/*.json', { eager: true, import: 'default' });

const porNome = (a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' });

// Traduções ficam em data/traducoes/ (separadas dos dados lidos dos sites, para não se
// perderem quando um leitor roda de novo):
//   cores-en.json            { "nome da cor em japonês": "nome em inglês" }
//   textos-pt/<fab>.json     { "<modelo>": { description, features: [...], versions: { <id>: description } } }
const CORES_EN = Object.values(arquivosCores)[0] || {};
const TEXTOS_PT = Object.fromEntries(Object.entries(arquivosTextos).map(([k, v]) => [k.split('/').pop().replace('.json', ''), v]));

const traduzirCores = lista => (lista || []).map(c =>
  c.nameReviewed || !CORES_EN[c.nameJa] ? c : { ...c, name: CORES_EN[c.nameJa] });

function traduzir(j) {
  const t = TEXTOS_PT[j.manufacturer]?.[j.slug] || {};
  return {
    ...j,
    colors: traduzirCores(j.colors),
    features: (j.features || []).map((f, i) => (f.pt ? f : { ...f, pt: t.features?.[i] || '' })),
    description: { ...(j.description || {}), pt: j.description?.pt || t.description || '' },
    versions: j.versions?.map(v => ({
      ...v,
      colors: traduzirCores(v.colors),
      description: v.description ? { ...v.description, pt: v.description.pt || t.versions?.[v.id] || '' } : v.description,
    })),
  };
}

export const jigs = Object.values(arquivosJig).map(traduzir).sort(porNome);
export const fabricantes = Object.values(arquivosFab).sort(porNome).map(f => ({
  ...f,
  jigs: jigs.filter(j => j.manufacturer === f.id),
}));
// Marca-mãe: fabricantes com "parent": "<id>" (ex.: Storm e Blue Fox sob a Rapala) aparecem também na página da marca-mãe,
// que mostra os jigs de todo o grupo (jigsGrupo). Contagens por país e por marca continuam usando só os jigs próprios.
for (const f of fabricantes) {
  const filhas = fabricantes.filter(x => x.parent === f.id);
  if (filhas.length) {
    f.filhas = filhas.map(x => ({ id: x.id, name: x.name }));
    f.jigsGrupo = [...f.jigs, ...filhas.flatMap(x => x.jigs.map(j => ({ ...j, series: j.series || x.name })))];
  }
  if (f.parent) { const m = fabricantes.find(x => x.id === f.parent); if (m) f.marcaMae = { id: m.id, name: m.name }; }
}
export const home = Object.values(arquivosHome)[0] || {};

/** País de ORIGEM DA MARCA (ISO 3166-1 alfa-2). Não é o país de fabricação. */
export const PAISES = { JP: 'Japão', AU: 'Austrália', KR: 'Coreia do Sul', US: 'Estados Unidos', SE: 'Suécia', IT: 'Itália', ES: 'Espanha', MY: 'Malásia', FI: 'Finlândia', CN: 'China', TW: 'Taiwan', NZ: 'Nova Zelândia', ZA: 'África do Sul', BR: 'Brasil',
  TR: 'Turquia', IR: 'Irã', NO: 'Noruega', DK: 'Dinamarca', RU: 'Rússia', FR: 'França', DE: 'Alemanha', GB: 'Reino Unido', PT: 'Portugal', GR: 'Grécia', PL: 'Polônia', CZ: 'República Tcheca', HR: 'Croácia', CA: 'Canadá', MX: 'México', AR: 'Argentina', CL: 'Chile',
  ID: 'Indonésia', PH: 'Filipinas', TH: 'Tailândia', VN: 'Vietnã', SG: 'Singapura', IN: 'Índia', HK: 'Hong Kong', AE: 'Emirados Árabes Unidos', SA: 'Arábia Saudita', IL: 'Israel', EG: 'Egito', MA: 'Marrocos', NL: 'Países Baixos', BE: 'Bélgica', CH: 'Suíça', AT: 'Áustria', IE: 'Irlanda', UA: 'Ucrânia', HU: 'Hungria', RO: 'Romênia', BG: 'Bulgária', RS: 'Sérvia', SI: 'Eslovênia', SK: 'Eslováquia', LT: 'Lituânia', LV: 'Letônia', EE: 'Estônia', IS: 'Islândia', CR: 'Costa Rica', PE: 'Peru', CO: 'Colômbia', UY: 'Uruguai', EC: 'Equador', BO: 'Bolívia', PY: 'Paraguai', VE: 'Venezuela', PA: 'Panamá', LK: 'Sri Lanka', MV: 'Maldivas', PK: 'Paquistão' };
/** Continente de cada país (para agrupar o seletor de países). */
export const CONTINENTES = { JP: 'Ásia', KR: 'Ásia', CN: 'Ásia', TW: 'Ásia', MY: 'Ásia', ID: 'Ásia', PH: 'Ásia', TH: 'Ásia', VN: 'Ásia', SG: 'Ásia', IN: 'Ásia', HK: 'Ásia', TR: 'Ásia', IR: 'Ásia', IL: 'Ásia', AE: 'Ásia', SA: 'Ásia',
  SI: 'Europa', SK: 'Europa', LT: 'Europa', LV: 'Europa', EE: 'Europa', IS: 'Europa', SE: 'Europa', IT: 'Europa', ES: 'Europa', FI: 'Europa', NO: 'Europa', DK: 'Europa', RU: 'Europa', FR: 'Europa', DE: 'Europa', GB: 'Europa', PT: 'Europa', GR: 'Europa', PL: 'Europa', CZ: 'Europa', HR: 'Europa', NL: 'Europa', BE: 'Europa', CH: 'Europa', AT: 'Europa', IE: 'Europa', UA: 'Europa', HU: 'Europa', RO: 'Europa', BG: 'Europa', RS: 'Europa',
  US: 'Américas', CA: 'Américas', MX: 'Américas', CR: 'Américas', BR: 'Américas', AR: 'Américas', CL: 'Américas', PE: 'Américas', CO: 'Américas', UY: 'Américas', EC: 'Américas', BO: 'Américas', PY: 'Américas', VE: 'Américas', PA: 'Américas', LK: 'Ásia', MV: 'Ásia', PK: 'Ásia', AU: 'Oceania', NZ: 'Oceania', ZA: 'África', EG: 'África', MA: 'África' };
export const nomePais = (codigo, lang = 'pt') => (codigo ? (lang === 'ja' ? paisJa(codigo) : lang === 'en' ? paisEn(codigo) : PAISES[codigo] || codigo) : '');
/** "Austrália · AU" */
export const rotuloPais = (codigo, lang = 'pt') => (codigo ? `${nomePais(codigo, lang)} · ${codigo}` : '');

/** Países com marcas cadastradas: [{ code, nome, continente, marcas, jigs }], os com mais marcas primeiro. */
export const paises = Object.values(Object.groupBy(fabricantes.filter(f => f.country), f => f.country))
  .map(l => ({ code: l[0].country, nome: nomePais(l[0].country), continente: CONTINENTES[l[0].country] || 'Outros', marcas: l.length, jigs: l.reduce((n, f) => n + f.jigs.length, 0) }))
  .sort((a, b) => b.marcas - a.marcas || a.nome.localeCompare(b.nome, 'pt'));

export const fabricante = id => fabricantes.find(f => f.id === id);
/** Pesca vertical: marcado jig a jig e só quando o FABRICANTE classifica o modelo assim (modalidade: 'vertical' + modalidadeFonte {url, trecho}). Sem classificação do fabricante, não marcamos. */
export const ehVertical = j => j.modalidade === 'vertical';
export const ehTG = j => /\btg\b|tungst[eê]n|タングステン/i.test(`${j.name || ''} ${j.nameJa || ''} ${j.series || ''}`);
export const jigsVerticais = jigs.filter(ehVertical);
export const jigsTG = jigs.filter(ehTG);
/** Quantidade de modelos de uma marca como a página da marca mostra: inclui as marcas filhas (jigsGrupo), quando há. */
export const totalJigsMarca = f => (f.jigsGrupo || f.jigs).length;
export const urlJig = (j, lang = 'pt') => rota(lang, `/jigs/${j.manufacturer}/${j.slug}/`);
export const urlFab = (f, lang = 'pt') => rota(lang, `/fabricantes/${typeof f === 'string' ? f : f.id}/`);

/** Pesos de um jig (números, sem repetição, em ordem) */
export const pesos = j => [...new Set((j.sizes || []).map(s => s.weightG).filter(w => w != null))].sort((a, b) => a - b);

const num = (n, lang = 'pt') => numL(n, lang);

/** "20 / 30 / 40 g" (até 6 pesos) ou "10–120 g" */
export function textoPesos(lista, lang = 'pt') {
  if (!lista.length) return '';
  const n = x => num(x, lang);
  if (lista.length === 1) return `${n(lista[0])} g`;
  if (lista.length <= 6) return `${lista.map(n).join(' / ')} g`;
  return `${n(lista[0])}–${n(lista.at(-1))} g`;
}

/** Só o menor e o maior peso: "6–60 g" (ou "40 g" se houver um só) */
export function faixaPesos(lista, lang = 'pt') {
  if (!lista.length) return '';
  const n = x => num(x, lang);
  if (lista.length === 1 || lista[0] === lista.at(-1)) return `${n(lista[0])} g`;
  return `${n(lista[0])}–${n(lista.at(-1))} g`;
}

/** Equivalente em onças (oz) para páginas em inglês: 2 casas abaixo de 1 oz, 1 casa a partir de 1 oz. */
export function gramasParaOz(g) {
  const oz = Number(g) / 28.349523125;
  if (!Number.isFinite(oz) || oz <= 0) return '';
  return `${Number(oz.toFixed(oz < 1 ? 2 : 1))} oz`;
}

/** Faixa em onças para uma lista ordenada de pesos em gramas: "0.71–2.1 oz". */
export function faixaOz(lista) {
  if (!lista?.length) return '';
  const min = gramasParaOz(lista[0]);
  if (lista.length === 1 || lista[0] === lista.at(-1)) return min;
  const max = gramasParaOz(lista.at(-1));
  return min === max ? min : `${min.replace(' oz', '')}–${max}`;
}

/** Equivalente em polegadas (in) para comprimentos em mm nas páginas em inglês. */
export function mmParaIn(mm) {
  const pol = Number(mm) / 25.4;
  if (!Number.isFinite(pol) || pol <= 0) return '';
  return `${Number(pol.toFixed(1))} in`;
}

/** Faixas de peso usadas nos filtros (sem sobreposição) */
export const FAIXAS = [
  { id: 'ate-6', label: 'Até 6 g', min: 0, max: 6 },
  { id: '7-10', label: '7–10 g', min: 6.001, max: 10 },
  { id: '11-20', label: '11–20 g', min: 10.001, max: 20 },
  { id: '21-30', label: '21–30 g', min: 20.001, max: 30 },
  { id: '31-40', label: '31–40 g', min: 30.001, max: 40 },
  { id: '41-50', label: '41–50 g', min: 40.001, max: 50 },
  { id: '51-80', label: '51–80 g', min: 50.001, max: 80 },
  { id: '81-120', label: '81–120 g', min: 80.001, max: 120 },
  { id: 'mais-120', label: '+120 g', min: 120.001, max: Infinity },
];
/** ids das faixas em que o jig tem pelo menos um peso */
export const faixasDoJig = j => FAIXAS.filter(f => pesos(j).some(w => w >= f.min && w <= f.max)).map(f => f.id);

export const totalCores = lista => lista.reduce((s, j) => s + (j.colors?.length || 0), 0);

/** Séries de um fabricante: [{ nome, quantidade }] */
export function series(f) {
  const m = new Map();
  for (const j of f.jigs) if (j.series) m.set(j.series, (m.get(j.series) || 0) + 1);
  return [...m].map(([nome, quantidade]) => ({ nome, quantidade })).sort((a, b) => b.quantidade - a.quantidade);
}

/** Faixa de peso total de uma lista de jigs */
export function faixaTotal(lista, lang = 'pt') {
  const todos = lista.flatMap(pesos);
  if (!todos.length) return '';
  return `${num(Math.min(...todos), lang)}–${num(Math.max(...todos), lang)} g`;
}

/** Data e hora do cadastro de um jig (milissegundos): addedTs do próprio jig, senão data/cadastro-datas.json (rode ferramentas/datar-cadastros.js), senão só o dia. */
const DATAS_CADASTRO = Object.values(arquivosDatas)[0] || {};
export const quandoCadastrado = j => Date.parse(j.addedTs || DATAS_CADASTRO[`${j.manufacturer}/${j.slug}`] || j.addedAt || '') || 0;

/** Quando um jig ou uma de suas versões foi atualizado por último (ms): vale a versão mais nova com addedTs. */
export const atualizadoEm = j => Math.max(quandoCadastrado(j), ...(j.versions || []).map(v => Date.parse(v.addedTs || '') || 0));

/**
 * Novidades do site, da mais nova para a mais antiga: jigs recém-cadastrados E versões novas de jigs que já existiam.
 * Uma versão só conta como novidade se tiver `addedTs` (data e hora de quando entrou); o selo "NOVA" sozinho não conta.
 * Cada item: { jig, versao|null, quando, nome, img, href(lang), pesos }
 */
export function novidades(n = 8) {
  const itens = [];
  for (const j of jigs) {
    if (j.images?.main) itens.push({ jig: j, versao: null, quando: quandoCadastrado(j), nome: j.name, img: j.images.main, pesos: pesos(j) });
    for (const v of j.versions || []) {
      const quando = Date.parse(v.addedTs || '') || 0;
      const img = v.image && v.image.startsWith('/') ? v.image : (j.images?.main || null);
      if (quando && img) itens.push({ jig: j, versao: v, quando, nome: `${j.name} ${v.name}`, img, pesos: [...new Set((v.sizes || []).map(s => s.weightG).filter(w => w != null))].sort((a, b) => a - b) });
    }
  }
  return itens
    .sort((a, b) => b.quando - a.quando || a.nome.localeCompare(b.nome, 'en', { sensitivity: 'base' }))
    .slice(0, n)
    .map(it => ({ ...it, fab: fabricante(it.jig.manufacturer), href: lang => urlJig(it.jig, lang) + (it.versao ? '#' + it.versao.id : '') }));
}
/** Compatibilidade: só jigs (sem versões) */
export function ultimos(n = 8) {
  return [...jigs].filter(j => j.images?.main).sort((a, b) => quandoCadastrado(b) - quandoCadastrado(a) || porNome(a, b)).slice(0, n);
}

// ---------- vídeos (Jigs em ação) ----------
/** Todos os vídeos cadastrados nos jigs, sem repetir o mesmo vídeo. Cada item: { id, jig, fab } */
export function videosEmAcao() {
  const vistos = new Set(); const lista = [];
  for (const j of jigs) for (const v of j.videos || []) {
    if (!v.youtubeId || vistos.has(v.youtubeId)) continue;
    vistos.add(v.youtubeId); lista.push({ id: v.youtubeId, jig: j, fab: fabricante(j.manufacturer) });
  }
  return lista;
}
/** Catálogo da página Vídeos: cada vídeo uma vez, com todas as fichas em que aparece.
 *  Item: { id, title, channel, lang, jigs: [jig], fab } (fab = marca da primeira ficha). Ordem: marcas alternadas, a de mais vídeos primeiro. */
// Revisão editorial dos vídeos (data/videos-revisados.json): por id do YouTube, título em português e inglês, tipo
// (subaquatica | demonstracao | pescaria | tecnica), tags e, se o vídeo trata de uma variante, { nome, url }.
const revisados = Object.values(import.meta.glob('../../data/videos-revisados.json', { eager: true, import: 'default' }))[0] || {};
export function videosCatalogo() {
  const mapa = new Map();
  for (const j of jigs) for (const v of j.videos || []) {
    if (!v.youtubeId) continue;
    let e = mapa.get(v.youtubeId);
    if (!e) { e = { id: v.youtubeId, title: '', channel: '', lang: '', jigs: [], fab: fabricante(j.manufacturer) }; mapa.set(v.youtubeId, e); }
    if (!e.title && v.title) { e.title = v.title; e.channel = v.channel || ''; e.lang = v.lang || ''; }
    if (!e.jigs.includes(j)) e.jigs.push(j);
  }
  const porMarca = new Map();
  for (const e of mapa.values()) { const k = e.fab?.id || ''; if (!porMarca.has(k)) porMarca.set(k, []); porMarca.get(k).push(e); }
  for (const e of mapa.values()) if (revisados[e.id]) e.ed = revisados[e.id];
  const filas = [...porMarca.values()].sort((a, b) => b.length - a.length);
  for (const f of filas) f.sort((a, b) => a.jigs[0].name.localeCompare(b.jigs[0].name));
  const lista = [];
  for (let i = 0; filas.some(f => i < f.length); i++) for (const f of filas) if (i < f.length) lista.push(f[i]);
  return lista;
}
// ---------- vídeos cadastrados (data/videos/*.json) ----------
// Campos: titulo, youtube (link), youtubeId, canal, fabricante (opcional), jig (opcional), tema (opcional),
// colecao ("acao" = Jigs em ação | "aprenda" = página Aprenda) e destaqueHome (true/false).
// Vídeos da Aprenda têm ainda: original, ano, duracao, descricao, tags, inicio (segundos), curto (Short).
const arquivosVideos = import.meta.glob('../../data/videos/*.json', { eager: true, import: 'default' });
export const videosCadastrados = Object.values(arquivosVideos);
/** Vídeo em destaque de uma coleção na home: o marcado com destaqueHome (escolha manual, sem rodízio) */
export function videoDestaque(colecao) {
  const v = videosCadastrados.find(x => x.colecao === colecao && x.destaqueHome);
  return v ? { ...v, fab: v.fabricante ? fabricante(v.fabricante) : null, jigObj: v.jig ? jigs.find(j => j.id === v.jig) : null } : null;
}

// Notícias do mundo do jig (curadoria semanal, data/noticias.json): do mais novo ao mais antigo
const arquivosNoticias = import.meta.glob('../../data/noticias.json', { eager: true, import: 'default' });
export const noticias = [...((Object.values(arquivosNoticias)[0] || {}).itens || [])].sort((a, b) => b.data.localeCompare(a.data));
