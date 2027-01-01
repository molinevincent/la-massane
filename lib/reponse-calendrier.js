import { periodesOccupees } from './calendrier.js';

// Données publiques du calendrier : seulement des dates, aucun nom de voyageur ni lien secret.
export async function reponseCalendrier() {
  const { etat, periodes } = await periodesOccupees();
  const aujourdhui = new Date().toISOString().slice(0, 10);
  return {
    donnees: { etat, periodes: periodes.filter((p) => p.fin >= aujourdhui) },
    // Durée de mise en mémoire, en secondes : un résultat incomplet n'est gardé qu'une minute
    memoire: etat === 'partiel' ? 60 : 900
  };
}
