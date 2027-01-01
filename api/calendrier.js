import { reponseCalendrier } from '../lib/reponse-calendrier.js';

// Liaison avec Vercel.
export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Méthode non autorisée.' });
  const { donnees, memoire } = await reponseCalendrier();
  res.setHeader('Cache-Control', `public, max-age=0, s-maxage=${memoire}`);
  return res.status(200).json(donnees);
}
