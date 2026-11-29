import { dadosComparar } from '../../../lib/comparar.js';
export function GET() { return new Response(JSON.stringify(dadosComparar('en')), { headers: { 'Content-Type': 'application/json; charset=utf-8' } }); }
