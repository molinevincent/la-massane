import { periodesOccupees, chevauche } from './calendrier.js';

const MIN_NUITS = 2;
const MAX_NUITS = 90;
const FENETRE_MS = 10 * 60 * 1000;
const MAX_ENVOIS = 5;
const envois = new Map();

// Une seule ligne, sans caractères de contrôle (évite l'ajout de faux champs dans l'e-mail)
const ligne = (v, max) => String(v ?? '').replace(/[\u0000-\u001f\u007f\u2028\u2029<>]/g, ' ').trim().slice(0, max);
const texte = (v, max) => String(v ?? '').replace(/[\u0000-\u0009\u000b-\u001f\u007f<>]/g, ' ').trim().slice(0, max);
const emailValide = (e) => e.length < 200 && /^[^\s@,;:"()]+@[^\s@,;:"()]+\.[^\s@,;:"()]+$/.test(e);

function dateValide(d) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return false;
  const t = new Date(d + 'T00:00:00Z');
  return !Number.isNaN(t.getTime()) && t.toISOString().slice(0, 10) === d;
}

// Limite simple, propre à chaque instance du serveur. Une règle du pare-feu de l'hébergeur la complète.
function tropDEnvois(ip) {
  const maintenant = Date.now();
  if (envois.size > 1000) envois.clear();
  const recents = (envois.get(ip) || []).filter((t) => maintenant - t < FENETRE_MS);
  recents.push(maintenant);
  envois.set(ip, recents);
  return recents.length > MAX_ENVOIS;
}

// Le formulaire ne peut être envoyé que depuis le site lui-même
function memeSite(entetes) {
  try { return new URL(entetes.origin).host === entetes.host; } catch { return false; }
}

// Indépendant de l'hébergeur : reçoit { methode, entetes, corps, ip }, renvoie { code, donnees }.
// Les en-têtes sont attendus en minuscules ; "corps" est l'objet JSON déjà lu, ou null.
export async function traiterDemande({ methode, entetes, corps: body, ip }) {
  const refus = (code, error) => ({ code, donnees: { error } });

  if (methode !== 'POST') return refus(405, 'Méthode non autorisée.');
  if (!memeSite(entetes)) return refus(403, 'Envoi refusé. Rechargez la page et réessayez.');
  if (!/^application\/json\b/i.test(entetes['content-type'] || '')) return refus(415, 'Format non accepté.');
  if (Number(entetes['content-length'] || 0) > 10000) return refus(413, 'Message trop long.');
  if (!body || typeof body !== 'object' || Array.isArray(body)) return refus(400, 'Demande illisible.');

  // Champ piège rempli par un robot : on fait semblant d'accepter
  if (body.company) return { code: 200, donnees: { ok: true } };
  if (!(Number(body.elapsed) >= 3000)) return refus(400, 'Envoi trop rapide. Merci de réessayer dans quelques secondes.');

  const name     = ligne(body.name, 80);
  const email    = ligne(body.email, 200);
  const phone    = ligne(body.phone, 40);
  const message  = texte(body.message, 1500);
  const checkin  = ligne(body.checkin, 10);
  const checkout = ligne(body.checkout, 10);

  if (!name || !emailValide(email)) return refus(400, 'Nom ou email invalide.');
  if (!dateValide(checkin) || !dateValide(checkout)) return refus(400, 'Veuillez sélectionner vos dates dans le calendrier.');

  const nuits = (Date.parse(checkout) - Date.parse(checkin)) / 86400000;
  const aujourdhui = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris' }).format(new Date());
  if (checkin < aujourdhui) return refus(400, "La date d'arrivée est déjà passée.");
  if (nuits < MIN_NUITS || nuits > MAX_NUITS) return refus(400, `Le séjour doit durer de ${MIN_NUITS} à ${MAX_NUITS} nuits.`);

  // 8 adultes maximum, 12 personnes maximum (au-delà de 10 : sur demande)
  const adults   = Number(body.adults);
  const children = Number(body.children || 0);
  if (!Number.isInteger(adults) || adults < 1 || adults > 8) return refus(400, "Merci d'indiquer le nombre d'adultes (de 1 à 8).");
  if (!Number.isInteger(children) || children < 0 || adults + children > 12) return refus(400, 'La maison accueille 12 personnes au maximum.');
  const total = adults + children;

  if (tropDEnvois(ip)) return refus(429, 'Trop de demandes. Merci de réessayer dans dix minutes.');

  const to = [process.env.OWNER_EMAIL_1, process.env.OWNER_EMAIL_2].filter(Boolean);
  if (!to.length || !process.env.RESEND_API_KEY || !process.env.FROM_EMAIL) {
    console.error('[reserver] variables d\'environnement manquantes');
    return refus(500, 'Configuration manquante côté serveur.');
  }

  const { etat, periodes, plateformes } = await periodesOccupees();
  if (chevauche(periodes, checkin, checkout)) {
    return refus(409, "Ces dates viennent d'être réservées. Merci d'en choisir d'autres.");
  }
  const controle = etat === 'complet'
    ? `libre sur ${plateformes.join(' et ')} au moment de la demande`
    : 'NON VÉRIFIÉ, contrôlez Airbnb et Abritel avant de répondre';

  try {
    const rep = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      signal: AbortSignal.timeout(10000),
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
        'User-Agent': 'la-massane/2.0'
      },
      body: JSON.stringify({
        from: process.env.FROM_EMAIL,
        to,
        reply_to: email,
        subject: `Demande de réservation — ${name} (${checkin} → ${checkout})`,
        text:
`Nouvelle demande de réservation — La Massane

Nom        : ${name}
Email      : ${email}
Téléphone  : ${phone || '—'}
Arrivée    : ${checkin}
Départ     : ${checkout} (${nuits} nuits)
Voyageurs  : ${total} (adultes : ${adults}, enfants : ${children})${total > 10 ? ' — plus de 10 personnes, à valider' : ''}
Calendrier : ${controle}

Message :
${message || '(aucun)'}

---
Si vous acceptez : bloquez tout de suite ces dates sur Airbnb et Abritel. Le site les affichera ensuite comme occupées.`
      })
    });
    const data = await rep.json().catch(() => null);
    if (!rep.ok || !data?.id) {
      console.error('[reserver] email refusé par Resend :', rep.status, data?.name || '');
      return refus(502, "Votre demande n'a pas pu être envoyée. Merci de réessayer dans quelques minutes.");
    }
    return { code: 200, donnees: { ok: true } };
  } catch (err) {
    console.error('[reserver] Resend injoignable :', err?.name);
    return refus(502, "Votre demande n'a pas pu être envoyée. Merci de réessayer dans quelques minutes.");
  }
}
