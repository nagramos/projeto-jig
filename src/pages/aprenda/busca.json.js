import { registrosAulas } from '../../lib/aulas.js';
export function GET() { return new Response(JSON.stringify(registrosAulas()), { headers: { 'Content-Type': 'application/json; charset=utf-8' } }); }
