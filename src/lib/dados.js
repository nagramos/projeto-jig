// Carrega os dados da pasta data/ (JSON) e oferece funções de apoio para as páginas.

const arquivosFab = import.meta.glob('../../data/manufacturers/*.json', { eager: true, import: 'default' });
const arquivosJig = import.meta.glob('../../data/jigs/*/*.json', { eager: true, import: 'default' });
const arquivosHome = import.meta.glob('../../data/home.json', { eager: true, import: 'default' });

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
export const home = Object.values(arquivosHome)[0] || {};

export const fabricante = id => fabricantes.find(f => f.id === id);
export const urlJig = j => `/jigs/${j.manufacturer}/${j.slug}/`;
export const urlFab = f => `/fabricantes/${typeof f === 'string' ? f : f.id}/`;

/** Pesos de um jig (números, sem repetição, em ordem) */
export const pesos = j => [...new Set((j.sizes || []).map(s => s.weightG).filter(w => w != null))].sort((a, b) => a - b);

const num = n => String(n).replace('.', ',');

/** "20 / 30 / 40 g" (até 6 pesos) ou "10–120 g" */
export function textoPesos(lista) {
  if (!lista.length) return '';
  if (lista.length === 1) return `${num(lista[0])} g`;
  if (lista.length <= 6) return `${lista.map(num).join(' / ')} g`;
  return `${num(lista[0])}–${num(lista.at(-1))} g`;
}

/** Só o menor e o maior peso: "6–60 g" (ou "40 g" se houver um só) */
export function faixaPesos(lista) {
  if (!lista.length) return '';
  if (lista.length === 1 || lista[0] === lista.at(-1)) return `${num(lista[0])} g`;
  return `${num(lista[0])}–${num(lista.at(-1))} g`;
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
export function faixaTotal(lista) {
  const todos = lista.flatMap(pesos);
  if (!todos.length) return '';
  return `${num(Math.min(...todos))}–${num(Math.max(...todos))} g`;
}

/** Últimos jigs cadastrados (com foto primeiro) */
export function ultimos(n = 8) {
  return [...jigs]
    .filter(j => j.images?.main)
    .sort((a, b) => (b.addedAt || '').localeCompare(a.addedAt || '') || porNome(a, b))
    .slice(0, n);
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
/** Vídeos da home: os da semana em home.json (campo videos: [{youtubeId, jig}]) ou, se vazio,
 *  um por fabricante, sorteados de forma estável pela semana. */
export function videosDaHome(n = 4) {
  const todos = videosEmAcao();
  const fixos = (home.videos || []).map(v => todos.find(t => t.id === v.youtubeId)).filter(Boolean);
  if (fixos.length >= n) return fixos.slice(0, n);
  const hash = s => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  const sem = home.week || '';
  const porFab = new Map();
  for (const t of todos) if (!porFab.has(t.jig.manufacturer)) porFab.set(t.jig.manufacturer, t);
  const extra = [...porFab.values()].filter(t => !fixos.includes(t)).sort((a, b) => hash(sem + a.id) - hash(sem + b.id));
  return [...fixos, ...extra].slice(0, n);
}
