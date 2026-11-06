// Leitor da Jazz (www.jazz-lure.com/<modelo>/): cores como "マイワシ [foto]" (nome antes da miniatura).
import { lerGenerico } from '../lib/generico.js';

export const lerPagina = html => lerGenerico(html, { inicioCores: /カラー全|カラーラインナップ|LINEUP/, fimCores: /関連商品|品質向上/, sequencia: 'nome-foto', fotoGrande: true });
