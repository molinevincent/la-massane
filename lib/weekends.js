import { TARIFS, weekendOuvert, prixSejour, prixWeekend } from './tarifs.js';
import { chevauche } from './calendrier.js';

const plus = (jour, n) => new Date(Date.parse(jour) + n * 86400000).toISOString().slice(0, 10);

// Week-ends de l'offre encore libres après "aujourdhui" : mêmes règles que lib/reserver.js.
// La nuit du dimanche doit être libre aussi, car le départ est à 18 h.
export function weekendsLibres(periodes, aujourdhui) {
  const liste = [];
  let vendredi = plus(aujourdhui, 1);
  while (new Date(vendredi).getUTCDay() !== 5) vendredi = plus(vendredi, 1);
  for (; vendredi <= TARIFS.weekendsJusquAu; vendredi = plus(vendredi, 7)) {
    const dimanche = plus(vendredi, 2);
    const nuits = prixSejour(vendredi, dimanche);
    if (nuits === null || !weekendOuvert(vendredi, dimanche) || chevauche(periodes, vendredi, plus(vendredi, 3))) continue;
    liste.push({
      debut: vendredi,
      fin: dimanche,
      prix: prixWeekend(nuits),
      arriveeAConfirmer: periodes.some((p) => p.fin === vendredi)
    });
  }
  return liste;
}
