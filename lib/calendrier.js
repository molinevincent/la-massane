// Lecture des calendriers Airbnb et Abritel (liens iCal).
// Les liens sont secrets : ils vivent dans les variables d'environnement de l'hébergeur : AIRBNB_ICAL_URL et ABRITEL_ICAL_URL.

const SOURCES = [
  { nom: 'Airbnb',  variable: 'AIRBNB_ICAL_URL' },
  { nom: 'Abritel', variable: 'ABRITEL_ICAL_URL' }
];
const DOMAINES = /(^|\.)(airbnb\.[a-z.]{2,6}|abritel\.fr|vrbo\.com|homeaway\.[a-z.]{2,6})$/;
const TAILLE_MAX = 2000000;

const jourSuivant = (iso) => {
  const d = new Date(iso + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
};

// Renvoie les périodes occupées : { debut, fin }, la nuit de "fin" étant libre (jour de départ).
export function lireIcal(texte) {
  if (!/BEGIN:VCALENDAR/.test(texte)) throw new Error('réponse non iCal');
  const lignes = texte.replace(/\r?\n[ \t]/g, '').split(/\r?\n/);
  const periodes = [];
  let ev = null;
  for (const ligne of lignes) {
    if (ligne === 'BEGIN:VEVENT') { ev = {}; continue; }
    if (ligne === 'END:VEVENT') {
      if (ev?.debut && ev.statut !== 'CANCELLED') {
        const fin = ev.fin && ev.fin > ev.debut ? ev.fin : jourSuivant(ev.debut);
        periodes.push({ debut: ev.debut, fin });
      }
      ev = null; continue;
    }
    if (!ev) continue;
    const m = /^(DTSTART|DTEND|STATUS)(?:;[^:]*)?:(.*)$/.exec(ligne);
    if (!m) continue;
    if (m[1] === 'STATUS') { ev.statut = m[2].trim(); continue; }
    const d = /^(\d{4})(\d{2})(\d{2})/.exec(m[2]);
    if (d) ev[m[1] === 'DTSTART' ? 'debut' : 'fin'] = `${d[1]}-${d[2]}-${d[3]}`;
  }
  return periodes;
}

async function charger(adresse) {
  const url = new URL(adresse.trim().replace(/^(webcal|http):\/\//, 'https://'));
  if (url.protocol !== 'https:' || !DOMAINES.test(url.hostname)) throw new Error('adresse non autorisée');
  const rep = await fetch(url, { signal: AbortSignal.timeout(6000), headers: { Accept: 'text/calendar' } });
  if (!rep.ok) throw new Error('HTTP ' + rep.status);
  const texte = await rep.text();
  if (texte.length > TAILLE_MAX) throw new Error('fichier trop gros');
  return lireIcal(texte);
}

// etat : "absent" (aucun lien configuré), "complet" (tous les liens configurés sont lus) ou "partiel"
export async function periodesOccupees() {
  const actives = SOURCES.filter((s) => process.env[s.variable]);
  const resultats = await Promise.allSettled(actives.map((s) => charger(process.env[s.variable])));
  const periodes = [];
  let lus = 0;
  resultats.forEach((r, i) => {
    if (r.status === 'fulfilled') { lus++; periodes.push(...r.value); }
    // Le lien est secret : on ne journalise que le nom de la plateforme
    else console.error('[calendrier] lecture impossible :', actives[i].nom);
  });
  const etat = actives.length === 0 ? 'absent' : lus === actives.length ? 'complet' : 'partiel';
  return { etat, periodes, plateformes: actives.map((s) => s.nom) };
}

export const chevauche = (periodes, arrivee, depart) =>
  periodes.some((p) => arrivee < p.fin && depart > p.debut);
