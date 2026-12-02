import { dadosComparar } from '../../../lib/comparar.js';
export function GET() { return new Response(JSON.stringify(dadosComparar('ja')), { headers: { 'Content-Type': 'application/json; charset=utf-8' } }); }
