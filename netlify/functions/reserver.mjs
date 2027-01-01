import { traiterDemande } from '../../lib/reserver.js';

// Liaison avec Netlify. Toute la logique est dans lib/reserver.js.
export default async (req, context) => {
  const entetes = Object.fromEntries(req.headers);
  entetes.host ??= new URL(req.url).host;
  let corps = null;
  if (req.method === 'POST' && Number(entetes['content-length'] || 0) <= 10000) {
    try { corps = await req.json(); } catch { /* JSON illisible */ }
  }
  const { code, donnees } = await traiterDemande({ methode: req.method, entetes, corps, ip: context.ip || 'inconnue' });
  return Response.json(donnees, { status: code, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });
};

export const config = {
  path: '/api/reserver',
  rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ['ip', 'domain'] }
};
