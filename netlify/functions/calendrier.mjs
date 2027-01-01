import { reponseCalendrier } from '../../lib/reponse-calendrier.js';

// Liaison avec Netlify.
export default async () => {
  const { donnees, memoire } = await reponseCalendrier();
  return Response.json(donnees, { headers: {
    'Cache-Control': 'public, max-age=0, must-revalidate',
    'Netlify-CDN-Cache-Control': `public, s-maxage=${memoire}`,
    'X-Content-Type-Options': 'nosniff'
  } });
};

export const config = { path: '/api/calendrier', method: 'GET' };
