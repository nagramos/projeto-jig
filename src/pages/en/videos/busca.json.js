import { registrosVideos } from '../../../lib/videos-lista.js';
export function GET() { return new Response(JSON.stringify(registrosVideos('en')), { headers: { 'Content-Type': 'application/json; charset=utf-8' } }); }
