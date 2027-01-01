// TARIFS : le seul fichier à modifier pour changer les prix.
// Prix par nuit, en euros. "du" et "au" sont la première et la dernière nuit, incluses.
// Une année absente de "annees" s'affiche "prix à confirmer".
export const TARIFS = {
  menage: 250,
  nuitsMin: 3,            // séjour minimum, hors offre week-end
  supplementWeekend: 15,  // en %, ajouté aux nuits du vendredi et du samedi
  // Pas d'offre week-end si un jour du vendredi au dimanche tombe dans l'une de ces périodes.
  // Vacances scolaires des zones A, B et C réunies : du premier samedi à la veille de la reprise.
  // Source : education.gouv.fr et service-public.gouv.fr. À compléter quand une nouvelle année est publiée,
  // en repoussant aussi "weekendsJusquAu" : après cette date, l'offre n'est pas proposée.
  weekendsJusquAu: '2028-07-02',
  sansWeekend: [
    { du: '2026-12-19', au: '2027-01-03' }, // Noël
    { du: '2027-02-06', au: '2027-03-07' }, // hiver, zones C, A et B
    { du: '2027-03-26', au: '2027-03-29' }, // lundi de Pâques
    { du: '2027-04-03', au: '2027-05-02' }, // printemps, zones C, A et B
    { du: '2027-05-06', au: '2027-05-09' }, // pont de l'Ascension
    { du: '2027-05-14', au: '2027-05-17' }, // lundi de Pentecôte
    { du: '2027-07-03', au: '2027-09-01' }, // été
    { du: '2027-10-23', au: '2027-11-07' }, // Toussaint
    { du: '2027-11-11', au: '2027-11-14' }, // pont du 11 novembre
    { du: '2027-12-18', au: '2028-01-02' }, // Noël
    { du: '2028-02-05', au: '2028-03-05' }, // hiver, zones B, C et A
    { du: '2028-04-08', au: '2028-05-08' }, // printemps, zones B, C et A
    { du: '2028-05-25', au: '2028-05-28' }, // pont de l'Ascension
    { du: '2028-06-02', au: '2028-06-05' }  // lundi de Pentecôte
  ],
  annees: { 2027: 290 },
  periodes: [
    { du: '2027-01-04', au: '2027-02-05', prix: 250 },
    { du: '2027-02-28', au: '2027-03-21', prix: 250 },
    { du: '2027-03-26', au: '2027-03-29', prix: 320 },
    { du: '2027-05-06', au: '2027-05-09', prix: 320 },
    { du: '2027-05-14', au: '2027-05-17', prix: 320 },
    { du: '2027-07-14', au: '2027-08-28', prix: 320 }
  ]
};

// Offre week-end : du vendredi dès 12 h au dimanche 18 h, pour les 2 nuits + supplément,
// arrondi aux 5 € les plus proches. Les autres séjours durent au moins "nuitsMin" nuits.
export const estWeekend = (arrivee, depart) =>
  new Date(arrivee).getUTCDay() === 5 && Date.parse(depart) - Date.parse(arrivee) === 2 * 86400000;

// Faux si le week-end touche une période sans offre, ou si le calendrier scolaire n'est pas encore connu
export const weekendOuvert = (arrivee, depart) =>
  depart <= TARIFS.weekendsJusquAu && !TARIFS.sansWeekend.some((p) => arrivee <= p.au && depart >= p.du);

export const prixWeekend = (nuits) => Math.round(nuits * (100 + TARIFS.supplementWeekend) / 500) * 5;

// Prix d'une nuit ("AAAA-MM-JJ"), ou null si le tarif n'est pas encore connu
export function prixNuit(jour) {
  const p = TARIFS.periodes.find((x) => jour >= x.du && jour <= x.au);
  return p ? p.prix : TARIFS.annees[jour.slice(0, 4)] ?? null;
}

// Total des nuits entre l'arrivée et le départ, ou null si une nuit est sans tarif
export function prixSejour(arrivee, depart) {
  let total = 0;
  for (let t = Date.parse(arrivee); t < Date.parse(depart); t += 86400000) {
    const prix = prixNuit(new Date(t).toISOString().slice(0, 10));
    if (prix === null) return null;
    total += prix;
  }
  return total;
}
