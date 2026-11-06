// Leitor da Smith (www.smith.jp/product/salt/<modelo>/<modelo>.html; página em Shift_JIS)
// Cores em .pro_content_color_waku ("01.ブルーイワシ" + c_01.png); tabelas de especificação comuns.
import { lerGenerico } from '../lib/generico.js';

export const lerPagina = html => lerGenerico(html, { inicioCores: /pro_content_color_waku/ });
