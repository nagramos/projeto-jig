import { dadosFavoritosJigs } from '../../../lib/favoritos.js';
export function GET() { return new Response(JSON.stringify(dadosFavoritosJigs('ja')), { headers: { 'Content-Type': 'application/json; charset=utf-8' } }); }
