import { traiterDemande } from '../lib/reserver.js';

// Liaison avec Vercel. Toute la logique est dans lib/reserver.js.
export default async function handler(req, res) {
  let corps = null;
  try { corps = req.body; } catch { /* JSON illisible */ }
  const ip = String(req.headers['x-forwarded-for'] || 'inconnue').split(',')[0].trim();
  const { code, donnees } = await traiterDemande({ methode: req.method, entetes: req.headers, corps, ip });
  res.setHeader('Cache-Control', 'no-store');
  return res.status(code).json(donnees);
}
