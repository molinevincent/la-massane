import { periodesOccupees } from './calendrier.js';
import { TARIFS } from './tarifs.js';
import { weekendsLibres } from './weekends.js';

// Données publiques du calendrier : dates occupées et tarifs, aucun nom de voyageur ni lien secret.
export async function reponseCalendrier() {
  const { etat, periodes } = await periodesOccupees();
  const aujourdhui = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris' }).format(new Date());
  return {
    donnees: { etat, periodes: periodes.filter((p) => p.fin >= aujourdhui), tarifs: TARIFS, weekends: weekendsLibres(periodes, aujourdhui) },
    // Durée de mise en mémoire, en secondes : un résultat incomplet n'est gardé qu'une minute
    memoire: etat === 'partiel' ? 60 : 900
  };
}
