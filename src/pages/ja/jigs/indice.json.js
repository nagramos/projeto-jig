import { gerarIndiceCatalogo } from '../../../lib/catalogo-indice.js';
export function GET() {
  return new Response(JSON.stringify(gerarIndiceCatalogo('ja')), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
