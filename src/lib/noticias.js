// Notícias para o site: junta a curadoria antiga (data/noticias.json), a coleta automática (data/noticias-auto.json)
// e os itens manuais (data/noticias-manual.json: posts de Instagram, eventos...). Janela de 6 meses, do mais novo ao mais antigo.
import { LINHAS, classificar, idiomaDoTitulo, JANELA_DIAS } from './noticias-regras.js';
import { fabricantes } from './dados.js';

const arq = (g) => (Object.values(g)[0] || {});
const antigas = arq(import.meta.glob('../../data/noticias.json', { eager: true, import: 'default' })).itens || [];
const auto = arq(import.meta.glob('../../data/noticias-auto.json', { eager: true, import: 'default' })).itens || [];
const manuais = arq(import.meta.glob('../../data/noticias-manual.json', { eager: true, import: 'default' })).itens || [];
const traducoes = arq(import.meta.glob('../../data/noticias-traducoes.json', { eager: true, import: 'default' }));
const ocultas = new Set(Object.values(import.meta.glob('../../data/noticias-ocultas.json', { eager: true, import: 'default' }))[0] || []);

const norm = n => {
  const titulo = n.titulo || n.ja || n.pt || '';
  return {
    id: n.id || n.url, data: n.data, fonte: n.fonte, url: n.url, titulo, pt: n.pt || traducoes[n.id]?.pt || null, en: n.en || traducoes[n.id]?.en || null,
    idioma: n.idioma || (n.ja ? 'ja' : idiomaDoTitulo(titulo)), formato: n.formato || 'artigo',
    linha: n.linha || classificar(`${n.ja || ''} ${n.pt || ''} ${n.en || ''} ${n.titulo || ''}`), marca: n.marca || null,
    videoId: n.videoId || null, imagem: n.imagem || null, rede: n.rede || null,
  };
};

const limite = new Date(Date.now() - JANELA_DIAS * 864e5).toISOString().slice(0, 10);
const vistos = new Set();
export const todasNoticias = [...manuais, ...auto, ...antigas].map(norm)
  .filter(n => n.data && n.url && n.data >= limite && !ocultas.has(n.url) && !vistos.has(n.url) && vistos.add(n.url))
  .sort((a, b) => b.data.localeCompare(a.data));

export const recentes = (n = 6) => todasNoticias.slice(0, n);
// Home: o item mais novo de cada assunto (linha), do mais recente ao mais antigo; completa com os mais novos se faltar.
export function umPorLinha(n = 6) {
  const vistos = new Set(); const lista = [];
  for (const it of todasNoticias) { if (it.linha !== 'geral' && !vistos.has(it.linha)) { vistos.add(it.linha); lista.push(it); } }
  for (const it of todasNoticias) { if (lista.length >= n) break; if (!lista.includes(it)) lista.push(it); }
  return lista.slice(0, n).sort((a, b) => b.data.localeCompare(a.data));
}
export const marcaDe = id => (id ? fabricantes.find(f => f.id === id) || null : null);
export const videos = () => todasNoticias.filter(n => n.formato === 'video' && n.videoId);
export const linhasComItens = () => LINHAS.map(l => ({ ...l, itens: todasNoticias.filter(n => n.linha === l.id) })).filter(l => l.itens.length > 0);
export { LINHAS };
