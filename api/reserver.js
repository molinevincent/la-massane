import { Resend } from 'resend';

function clean(str, maxLen) {
  return String(str || '').replace(/[<>]/g, '').trim().slice(0, maxLen);
}
function validEmail(e) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) && e.length < 200;
}
function validDate(d) {
  return /^\d{4}-\d{2}-\d{2}$/.test(d);
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Méthode non autorisée.' });
  }

  const body = req.body || {};

  // Honeypot anti-robot
  if (body.company) {
    return res.status(200).json({ ok: true });
  }

  // Validation nom + email
  const name     = clean(body.name, 80);
  const email    = clean(body.email, 200);
  const phone    = clean(body.phone, 40);
  const message  = clean(body.message, 1500);
  const checkin  = clean(body.checkin, 10);
  const checkout = clean(body.checkout, 10);

  if (!name || !validEmail(email)) {
    return res.status(400).json({ error: 'Nom ou email invalide.' });
  }
  if (!validDate(checkin) || !validDate(checkout)) {
    return res.status(400).json({ error: 'Veuillez sélectionner vos dates dans le calendrier.' });
  }

  // Nombre de voyageurs : 8 adultes maximum, 12 personnes maximum (au-delà de 10 : sur demande)
  const adults   = Number(body.adults);
  const children = Number(body.children || 0);
  if (!Number.isInteger(adults) || adults < 1 || adults > 8) {
    return res.status(400).json({ error: "Merci d'indiquer le nombre d'adultes (de 1 à 8)." });
  }
  if (!Number.isInteger(children) || children < 0 || adults + children > 12) {
    return res.status(400).json({ error: 'La maison accueille 12 personnes au maximum.' });
  }
  const total = adults + children;

  // Destinataires
  const to = [process.env.OWNER_EMAIL_1, process.env.OWNER_EMAIL_2].filter(Boolean);
  console.log('[reserver] to:', JSON.stringify(to));
  console.log('[reserver] from:', process.env.FROM_EMAIL);
  console.log('[reserver] resend key présente:', !!process.env.RESEND_API_KEY);

  if (to.length === 0) {
    console.error('[reserver] OWNER_EMAIL_1 et OWNER_EMAIL_2 sont vides');
    return res.status(500).json({ error: 'Configuration manquante côté serveur.' });
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const result = await resend.emails.send({
      from:    process.env.FROM_EMAIL,
      to:      to,
      replyTo: email,
      subject: `Demande de réservation — ${name} (${checkin} → ${checkout})`,
      text:
`Nouvelle demande de réservation — La Massane

Nom       : ${name}
Email     : ${email}
Téléphone : ${phone || '—'}
Arrivée   : ${checkin}
Départ    : ${checkout}
Voyageurs : ${total} (adultes : ${adults}, enfants : ${children})${total > 10 ? ' — plus de 10 personnes, à valider' : ''}

Message :
${message || '(aucun)'}

---
IP : ${req.headers['x-forwarded-for'] || 'inconnue'}`
    });
    // Resend ne lève pas d'exception en cas d'échec : il renvoie l'erreur dans result.error
    if (result.error || !result.data?.id) {
      console.error('[reserver] email refusé par Resend:', JSON.stringify(result.error));
      return res.status(502).json({ error: "Votre demande n'a pas pu être envoyée. Merci de réessayer dans quelques minutes." });
    }
    console.log('[reserver] succès, id Resend:', result?.data?.id);
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('[reserver] erreur Resend:', JSON.stringify(err));
    return res.status(500).json({ error: "L'email n'a pas pu être envoyé. Réessayez." });
  }
}
