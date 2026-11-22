import { dadosFavoritosJigs } from '../../../lib/favoritos.js';
export function GET() { return new Response(JSON.stringify(dadosFavoritosJigs('en')), { headers: { 'Content-Type': 'application/json; charset=utf-8' } }); }
