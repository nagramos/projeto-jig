// Leitor da Ecogear (ecogear.jp/<categoria>/<modelo>/): leitor genérico, sem as miniaturas
// do menu de produtos ("index_*.jpg").
import { lerGenerico } from '../lib/generico.js';

export const lerPagina = html => lerGenerico(html, { filtroFoto: src => !/index_/i.test(src) });
