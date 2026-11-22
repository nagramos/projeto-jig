// Paginação da página Vídeos: 24 vídeos por página (o resto abre por "Mostrar mais" ou pelos links de página).
import { videosCatalogo } from '../lib/dados.js';
export const POR_PAGINA = 24;
export const totalPaginas = (marcaId = '') => Math.max(1, Math.ceil(videosCatalogo().filter(v => !marcaId || v.fab?.id === marcaId).length / POR_PAGINA));
export const marcasComVideo = () => [...new Map(videosCatalogo().filter(v => v.fab).map(v => [v.fab.id, v.fab])).values()];
