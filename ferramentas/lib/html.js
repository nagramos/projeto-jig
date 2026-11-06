// Funções para ler HTML, usadas pelos leitores dos fabricantes.
import { traduzirCor } from './cores.js';

/** Tira as tags, decodifica entidades, normaliza (ｇ -> g, ８０ -> 80) e junta espaços. */
export const limpar = t => String(t || '')
  .replace(/<br\s*\/?>/gi, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/&amp;/g, '&')
  .normalize('NFKC')
  .replace(/\s+/g, ' ').trim();

/** Remove <script>, <style>, <svg> e comentários. */
export const semScripts = html => html.replace(/<(script|style|svg|noscript)\b[\s\S]*?<\/\1>/gi, '').replace(/<!--[\s\S]*?-->/g, '');

/** Primeiro número do texto ("¥1,100" -> 1100, "80g" -> 80). */
export const numero = s => { const m = String(s ?? '').replace(/,/g, '').match(/\d+(?:\.\d+)?/); return m ? parseFloat(m[0]) : null; };

/** Todos os pesos em gramas de um texto ("80g / 100g・130g" -> [80, 100, 130]). */
export const pesos = s => [...String(s ?? '').normalize('NFKC').matchAll(/(\d+(?:\.\d+)?)\s*g(?![a-z])/gi)].map(m => parseFloat(m[1]));

/** Tabelas da página: [{ cab: [...], linhas: [[...], ...] }] */
export function tabelas(html) {
  return [...html.matchAll(/<table[\s\S]*?<\/table>/gi)].map(t => {
    const linhas = [...t[0].matchAll(/<tr[\s\S]*?<\/tr>/gi)]
      .map(r => [...r[0].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/gi)].map(c => limpar(c[1])));
    return { cab: linhas[0] || [], linhas: linhas.slice(1).filter(l => l.length) };
  });
}

/** Vídeos do YouTube citados na página. */
export function videos(html) {
  return [...new Set([...html.matchAll(/(?:youtube(?:-nocookie)?\.com\/(?:embed\/|watch\?v=)|youtu\.be\/)([\w-]{11})/g)].map(m => m[1]))]
    .map(id => ({ provider: 'youtube', youtubeId: id, title: '', scope: 'model', lang: 'ja' }));
}

/** Endereço absoluto a partir de um link relativo da página. */
export const absoluto = (src, base) => { try { return new URL(src.replace(/&amp;/g, '&'), base).href; } catch { return null; } };

/** Monta os tamanhos a partir de um mapa peso -> { lengthMm, priceJpy }. */
export function montarTamanhos(lista) {
  const m = new Map();
  for (const t of lista) {
    if (t.weightG == null || isNaN(t.weightG)) continue;
    const a = m.get(t.weightG) || { weightG: t.weightG, lengthMm: null, widthMm: null, priceJpy: null };
    for (const k of ['lengthMm', 'widthMm', 'priceJpy']) if (a[k] == null && t[k] != null && !isNaN(t[k])) a[k] = t[k];
    m.set(t.weightG, a);
  }
  return [...m.values()].sort((a, b) => a.weightG - b.weightG);
}

/**
 * Monta as cores no formato da Jigpedia.
 * Cada item: { nameJa, name?, code?, weightsG?, jan?, image, isNew?, family? }
 * Cores repetidas (mesmo nome) são unidas.
 */
export function montarCores(itens, todosPesos = []) {
  const m = new Map();
  for (const c of itens) {
    const nome = limpar(c.nameJa || c.name || '');
    if (!nome) continue;
    const k = nome.toUpperCase();
    const a = m.get(k) || { ...c, nameJa: nome, weightsG: [], jan: [] };
    for (const w of c.weightsG || []) if (!a.weightsG.includes(w)) a.weightsG.push(w);
    for (const j of c.jan || []) if (!a.jan.includes(j)) a.jan.push(j);
    if (!a.image && c.image) a.image = c.image;
    m.set(k, a);
  }
  return [...m.values()].map((c, i) => ({
    code: c.code || String(i + 1).padStart(2, '0'),
    nameJa: c.nameJa,
    name: c.name || traduzirCor(c.nameJa),
    nameReviewed: false,
    family: c.family || null,
    familyJa: c.familyJa || null,
    isNew: !!c.isNew,
    weightsG: (c.weightsG.length ? c.weightsG : todosPesos).slice().sort((a, b) => a - b),
    jan: c.jan,
    image: null,
    sourceImage: c.image || null,
  }));
}
