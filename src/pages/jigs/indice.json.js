import { gerarIndiceCatalogo } from '../../lib/catalogo-indice.js';
export function GET() {
  return new Response(JSON.stringify(gerarIndiceCatalogo('pt')), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
