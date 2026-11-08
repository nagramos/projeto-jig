// Raysus (Sakai Kenma, Tsubame-Sanjo): https://www.sakaikenma.co.jp/item/raysus-<modelo>/
// Cada página é um modelo de um peso só, em aço inox sem pintura (não há cores).
// Preço do site é com imposto (10%); gravamos sem imposto, como nos demais.
import { gravarModelo, gravarFabricante } from './montar.js';
import { baixar, lerJson, gravarJson, DATA } from '../lib/comum.js';
import path from 'node:path';
const BASE = 'https://www.sakaikenma.co.jp/';
const CODIGOS = ['FCB-32', 'FCB-42', 'IWS-30U', 'IWS-40U', 'IWS-50U', 'IWS-30L', 'IWS-40L', 'IWS-100', 'IWS-150', 'IWS-200', 'IWS-250', 'IWS-300',
  'RSJ-150', 'RSJ-180', 'RSJ-200', 'RSJ-200plus', 'RSJ-250', 'RSJ-300'];
const limpar = s => s.replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|div|li|h\d)>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/[ \t　]+/g, ' ').replace(/\n\s*/g, '\n').trim();

gravarFabricante({ id: 'raysus', name: 'Raysus', nameJa: 'レイサス', website: BASE });
for (const cod of CODIGOS) {
  const url = `${BASE}item/raysus-${cod.toLowerCase()}/`;
  const h = await baixar(url);
  const tx = limpar(h);
  const peso = parseFloat((tx.match(/重さ\s*([\d.]+)g/) || [])[1]);
  const mm = parseFloat((tx.match(/(?:全長)?約(\d+)mm/) || [])[1]);
  const preco = parseInt(((tx.match(/¥([\d,]+)\s*\(税込\)/) || [])[1] || '').replace(/,/g, ''), 10);
  const fotos = [...h.matchAll(/<a href="([^"]+\.(?:jpg|png))"\s*><img[^>]*class="attachment-600x600/g)].map(m => m[1]);
  const corpo = (h.slice(h.indexOf('item_page_title')).split('＞ 詳しくはこちら')[1] || '').split('Raysus推奨')[0];
  const texto = limpar(corpo).split('\n').filter(l => l && !/^Future/.test(l));
  const feat = (limpar(corpo).match(/Future\s*-特徴-([\s\S]*)$/) || [])[1] || '';
  const features = [...feat.matchAll(/^\s*\d+\.\s*(.+)$/gm)].map(m => m[1].trim());
  const novo = /新発売/.test(h.match(/<h1 class="item_page_title">([\s\S]*?)<\/h1>/)?.[1] || '');
  const nome = 'Raysus ' + cod;
  await gravarModelo({ fab: 'raysus', slug: cod.toLowerCase(), name: nome, nameJa: null, url,
    sizes: [{ weightG: peso, lengthMm: mm, priceJpy: preco ? Math.round(preco / 1.1) : null }], colors: [],
    description: texto.filter(l => !features.some(f => l.includes(f))).join('\n'), features, galeria: fotos.slice(0, 8) });
  const arq = path.join(DATA, 'jigs/raysus', cod.toLowerCase() + '.json');
  const j = lerJson(arq); j.series = cod.split('-')[0]; if (novo) j.isNew = true; gravarJson(arq, j);
}
