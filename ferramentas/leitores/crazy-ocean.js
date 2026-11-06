// Leitor da Crazy Ocean (crazy-ocean.com/<modelo>/): cores como "#13 生オキアミ [foto]" e
// tabela 商品名 | カラー | JAN | 本体価格.
import { lerGenerico } from '../lib/generico.js';

export const lerPagina = html => lerGenerico(html, { inicioCores: />\s*#0?1\s/, fimCores: /商品名|関連/, sequencia: 'nome-foto' });
