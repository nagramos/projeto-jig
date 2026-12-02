// Páginas de agrupamento para os buscadores: /peso/30-g/, /peso/21-30/ e /pais/japao/.
// Geradas dos dados do catálogo. Só existem quando há jigs suficientes (evita página rasa).
import { jigs, fabricantes, paises, FAIXAS, faixasDoJig, pesos, PAISES, nomePais, fabricante } from './dados.js';
import { rota } from './i18n.js';
import paisesTextos from '../../data/paises-textos.json';

export const MIN_PESO = 12; // jigs para existir uma página de peso
export const MIN_PAIS = 8; // jigs para existir uma página de país

const semAcento = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const slugPais = code => semAcento(PAISES[code] || code);

const porCores = (a, b) => (b.colors?.length || 0) - (a.colors?.length || 0) || (b.images?.main ? 1 : 0) - (a.images?.main ? 1 : 0) || a.name.localeCompare(b.name);

/** Contagem de marcas por jig, do mais para o menos numeroso: [{ fab, n }] */
export function topMarcas(lista, max = 3) {
  const m = new Map();
  for (const j of lista) m.set(j.manufacturer, (m.get(j.manufacturer) || 0) + 1);
  return [...m].sort((a, b) => b[1] - a[1]).slice(0, max).map(([id, n]) => ({ fab: fabricante(id), n })).filter(x => x.fab);
}

/** Páginas de peso: pesos inteiros exatos e as faixas da home. [{ id, tipo, peso?, faixa?, jigs }] */
export const hubsPeso = (() => {
  const lista = [];
  const exatos = new Map();
  for (const j of jigs) for (const w of pesos(j)) if (Number.isInteger(w)) (exatos.get(w) || exatos.set(w, []).get(w)).push(j);
  for (const [w, js] of [...exatos].sort((a, b) => a[0] - b[0])) if (js.length >= MIN_PESO) lista.push({ id: `${w}-g`, tipo: 'exato', peso: w, jigs: js.sort(porCores) });
  for (const f of FAIXAS) {
    const js = jigs.filter(j => faixasDoJig(j).includes(f.id));
    if (js.length >= MIN_PESO) lista.push({ id: f.id, tipo: 'faixa', faixa: f, jigs: js.sort(porCores) });
  }
  return lista;
})();

/** Páginas de país: [{ code, slug, nome, marcas, jigs }] */
export const hubsPais = paises
  .map(p => {
    const marcas = fabricantes.filter(f => f.country === p.code).sort((a, b) => b.jigs.length - a.jigs.length);
    const js = marcas.flatMap(f => f.jigs);
    return { code: p.code, slug: slugPais(p.code), marcas, jigs: js.slice().sort(porCores) };
  })
  .filter(h => h.jigs.length >= MIN_PAIS);

export const urlPeso = (id, lang = 'pt') => rota(lang, `/peso/${id}/`);
export const urlPaisHub = (code, lang = 'pt') => {
  const h = hubsPais.find(x => x.code === code);
  return h ? rota(lang, `/pais/${h.slug}/`) : null;
};
export const temHubPeso = id => hubsPeso.some(h => h.id === id);
/** Mapa código do país → endereço da página (para o script da home). */
export const mapaPaisHub = (lang = 'pt') => Object.fromEntries(hubsPais.map(h => [h.code, rota(lang, `/pais/${h.slug}/`)]));

/** Corta em até `max` caracteres no fim de uma palavra (para as descrições das páginas). */
export function cortar(texto, max = 155) {
  const t = texto.replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const c = t.slice(0, max - 1);
  const sp = c.lastIndexOf(' ');
  return (sp > max * 0.5 ? c.slice(0, sp) : c).replace(/[,;:(\s、。・]+$/, '') + '…';
}

/** Texto de contexto do país (escrito com fontes), se houver: { pt, en, fontes } */
export const textoPais = code => paisesTextos[code] || null;
