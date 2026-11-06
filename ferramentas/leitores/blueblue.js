// Leitor da BlueBlue (www.bluebluefishing.com/item/...): leitor genérico, sem os banners de
// artigos e de outros produtos (imagens "_w274px" / "_bn").
import { lerGenerico } from '../lib/generico.js';

export const lerPagina = html => lerGenerico(html, { filtroFoto: src => !/_w274px|_bn\d|bnr/i.test(src) });
