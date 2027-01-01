import { periodesOccupees, chevauche } from './calendrier.js';
import { TARIFS, prixSejour, estWeekend, weekendOuvert, prixWeekend } from './tarifs.js';
import { LANGUES, traduire } from './langues.js';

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

// Envoie l'e-mail aux propriétaires par Resend
async function envoyer(replyTo, subject, text) {
  const echec = { code: 502, donnees: { error: "Votre demande n'a pas pu être envoyée. Merci de réessayer dans quelques minutes." } };
  const to = [process.env.OWNER_EMAIL_1, process.env.OWNER_EMAIL_2].filter(Boolean);
  if (!to.length || !process.env.RESEND_API_KEY || !process.env.FROM_EMAIL) {
    console.error("[reserver] variables d'environnement manquantes");
    return { code: 500, donnees: { error: 'Configuration manquante côté serveur.' } };
  }
  try {
    const rep = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      signal: AbortSignal.timeout(10000),
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
        'User-Agent': 'la-massane/3.0'
      },
      body: JSON.stringify({ from: process.env.FROM_EMAIL, to, reply_to: replyTo, subject, text })
    });
    const data = await rep.json().catch(() => null);
    if (!rep.ok || !data?.id) {
      console.error('[reserver] email refusé par Resend :', rep.status, data?.name || '');
      return echec;
    }
    return { code: 200, donnees: { ok: true } };
  } catch (err) {
    console.error('[reserver] Resend injoignable :', err?.name);
    return echec;
  }
}

// Indépendant de l'hébergeur : reçoit { methode, entetes, corps, ip }, renvoie { code, donnees }.
// Les en-têtes sont attendus en minuscules ; "corps" est l'objet JSON déjà lu, ou null.
export async function traiterDemande(demande) {
  const langue = Object.hasOwn(LANGUES, demande.corps?.lang ?? '') ? demande.corps.lang : 'fr';
  return traduire(await traiter(demande, langue), langue);
}

async function traiter({ methode, entetes, corps: body, ip }, langue) {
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

  // Simple question envoyée depuis la page Contact : ni dates ni voyageurs
  if (body.type === 'question') {
    if (!message) return refus(400, 'Merci d\'écrire votre message.');
    if (tropDEnvois(ip)) return refus(429, 'Trop de demandes. Merci de réessayer dans dix minutes.');
    return envoyer(email, `Question — ${name}`, `Question envoyée depuis le site La Massane

Nom        : ${name}
Email      : ${email}
Téléphone  : ${phone || '—'}
Langue     : page en ${LANGUES[langue]}

Message :
${message}`);
  }
  if (!dateValide(checkin) || !dateValide(checkout)) return refus(400, 'Veuillez sélectionner vos dates dans le calendrier.');

  const nuits = (Date.parse(checkout) - Date.parse(checkin)) / 86400000;
  const aujourdhui = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris' }).format(new Date());
  if (checkin < aujourdhui) return refus(400, "La date d'arrivée est déjà passée.");
  const weekend = estWeekend(checkin, checkout);
  if (weekend && !weekendOuvert(checkin, checkout)) return refus(400, "Pas d'offre week-end à ces dates : elle n'est pas proposée pendant les vacances scolaires françaises et les week-ends prolongés. Choisissez 3 nuits ou plus.");
  if (!weekend && nuits < TARIFS.nuitsMin) return refus(400, "Séjour minimum de 3 nuits, sauf l'offre week-end du vendredi au dimanche.");
  if (nuits > MAX_NUITS) return refus(400, 'Le séjour ne peut pas dépasser 90 nuits.');

  // 8 adultes maximum, 12 personnes maximum (capacité affichée : 10 à 12)
  const adults   = Number(body.adults);
  const children = Number(body.children || 0);
  if (!Number.isInteger(adults) || adults < 1 || adults > 8) return refus(400, "Merci d'indiquer le nombre d'adultes (de 1 à 8).");
  if (!Number.isInteger(children) || children < 0 || adults + children > 12) return refus(400, 'La maison accueille 12 personnes au maximum.');
  const total = adults + children;

  if (tropDEnvois(ip)) return refus(429, 'Trop de demandes. Merci de réessayer dans dix minutes.');

  const { etat, periodes, plateformes } = await periodesOccupees();
  if (chevauche(periodes, checkin, checkout)) {
    return refus(409, "Ces dates viennent d'être réservées. Merci d'en choisir d'autres.");
  }
  // Le week-end finit à 18 h : la nuit du dimanche doit être libre aussi
  const lundi = new Date(Date.parse(checkout) + 86400000).toISOString().slice(0, 10);
  if (weekend && chevauche(periodes, checkout, lundi)) {
    return refus(409, "L'offre week-end n'est pas possible à ces dates, car la maison est prise dès le dimanche soir.");
  }
  const controle = etat === 'complet'
    ? `libre sur ${plateformes.join(' et ')} au moment de la demande`
    : 'NON VÉRIFIÉ, contrôlez Airbnb et Abritel avant de répondre';

  const nuitees = prixSejour(checkin, checkout);
  const prix = weekend && nuitees !== null ? prixWeekend(nuitees) : nuitees;
  const tarif = prix === null
    ? 'à confirmer, aucun tarif enregistré pour ces dates'
    : `${prix} € ${weekend ? `le week-end (${nuitees} € les 2 nuits + ${TARIFS.supplementWeekend} %)` : `les ${nuits} nuits`} + ${TARIFS.menage} € de ménage = ${prix + TARIFS.menage} €, hors taxe de séjour`;

  // Points à régler avant d'accepter, quand deux séjours se suivent le même jour
  const finLeJourMeme = periodes.some((p) => p.fin === checkin);
  const alertes = [];
  if (weekend && finLeJourMeme) alertes.push("un autre séjour se termine ce vendredi : confirmez au voyageur l'arrivée à 12 h ou une heure plus tardive, selon le ménage.");
  if (!weekend && finLeJourMeme && new Date(checkin).getUTCDay() === 0) alertes.push('un séjour se termine ce dimanche. Si vous avez accordé une offre week-end, le départ est à 18 h : vérifiez avant d\'accepter une arrivée à 17 h.');
  if (weekend && etat !== 'complet') alertes.push('vérifiez aussi que la nuit du dimanche est libre.');

  return envoyer(email, `${weekend ? 'Demande week-end' : 'Demande de réservation'} — ${name} (${checkin} → ${checkout})`,
`Nouvelle demande de réservation — La Massane

Nom        : ${name}
Email      : ${email}
Téléphone  : ${phone || '—'}
Langue     : page en ${LANGUES[langue]}
Arrivée    : ${checkin}
Départ     : ${checkout} (${nuits} nuits)
Formule    : ${weekend ? 'OFFRE WEEK-END, arrivée vendredi dès 12 h, départ dimanche à 18 h' : 'séjour classique, arrivée dès 17 h, départ avant 10 h'}
Voyageurs  : ${total} (adultes : ${adults}, enfants : ${children})${total > 10 ? ' — plus de 10 personnes' : ''}
Prix       : ${tarif}
Calendrier : ${controle}${alertes.map((a) => `\nATTENTION  : ${a}`).join('')}

Message :
${message || '(aucun)'}

---
Si vous acceptez : bloquez tout de suite ces dates sur Airbnb et Abritel${weekend ? ', ET AUSSI LA NUIT DU DIMANCHE AU LUNDI, car le départ est à 18 h' : ''}. Le site les affichera ensuite comme occupées.`);
}
