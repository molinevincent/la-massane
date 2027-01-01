// Langues du site et traduction des messages d'erreur du formulaire
export const LANGUES = { fr: 'français', en: 'anglais', nl: 'néerlandais', de: 'allemand' };

const ERREURS = {
  "Nom ou email invalide.": {
    "en": "Invalid name or email.",
    "nl": "Ongeldige naam of ongeldig e-mailadres.",
    "de": "Name oder E-Mail-Adresse ungültig."
  },
  "Merci d'écrire votre message.": {
    "en": "Please write your message.",
    "nl": "Schrijf uw bericht.",
    "de": "Bitte schreiben Sie Ihre Nachricht."
  },
  "Envoi trop rapide. Merci de réessayer dans quelques secondes.": {
    "en": "Sent too quickly. Please try again in a few seconds.",
    "nl": "Te snel verzonden. Probeer het over enkele seconden opnieuw.",
    "de": "Zu schnell gesendet. Bitte versuchen Sie es in einigen Sekunden erneut."
  },
  "Trop de demandes. Merci de réessayer dans dix minutes.": {
    "en": "Too many requests. Please try again in ten minutes.",
    "nl": "Te veel aanvragen. Probeer het over tien minuten opnieuw.",
    "de": "Zu viele Anfragen. Bitte versuchen Sie es in zehn Minuten erneut."
  },
  "Veuillez sélectionner vos dates dans le calendrier.": {
    "en": "Please choose your dates in the calendar.",
    "nl": "Kies uw data in de kalender.",
    "de": "Bitte wählen Sie Ihre Daten im Kalender."
  },
  "La date d'arrivée est déjà passée.": {
    "en": "The arrival date has already passed.",
    "nl": "De aankomstdatum is al voorbij.",
    "de": "Das Anreisedatum liegt in der Vergangenheit."
  },
  "Séjour minimum de 3 nuits, sauf l'offre week-end du vendredi au dimanche.": {
    "en": "Minimum stay of 3 nights, except for the Friday to Sunday weekend offer.",
    "nl": "Minimaal 3 nachten, behalve bij het weekendaanbod van vrijdag tot zondag.",
    "de": "Mindestaufenthalt 3 Nächte, außer beim Wochenendangebot von Freitag bis Sonntag."
  },
  "Pas d'offre week-end à ces dates : elle n'est pas proposée pendant les vacances scolaires françaises et les week-ends prolongés. Choisissez 3 nuits ou plus.": {
    "en": "No weekend offer on these dates: it is not available during French school holidays and long weekends. Please choose 3 nights or more.",
    "nl": "Geen weekendaanbod op deze data: het geldt niet tijdens Franse schoolvakanties en lange weekenden. Kies 3 nachten of meer.",
    "de": "Kein Wochenendangebot an diesen Daten: Es gilt nicht während der französischen Schulferien und an langen Wochenenden. Bitte wählen Sie 3 Nächte oder mehr."
  },
  "L'offre week-end n'est pas possible à ces dates, car la maison est prise dès le dimanche soir.": {
    "en": "The weekend offer is not available on these dates because the house is taken from Sunday evening.",
    "nl": "Het weekendaanbod is op deze data niet mogelijk, omdat het huis vanaf zondagavond bezet is.",
    "de": "Das Wochenendangebot ist an diesen Daten nicht möglich, weil das Haus ab Sonntagabend belegt ist."
  },
  "Le séjour ne peut pas dépasser 90 nuits.": {
    "en": "Your stay cannot exceed 90 nights.",
    "nl": "Uw verblijf mag niet langer dan 90 nachten duren.",
    "de": "Der Aufenthalt darf höchstens 90 Nächte dauern."
  },
  "Merci d'indiquer le nombre d'adultes (de 1 à 8).": {
    "en": "Please enter the number of adults (1 to 8).",
    "nl": "Vul het aantal volwassenen in (1 tot 8).",
    "de": "Bitte geben Sie die Anzahl der Erwachsenen an (1 bis 8)."
  },
  "La maison accueille 12 personnes au maximum.": {
    "en": "The house sleeps 12 people at most.",
    "nl": "In het huis kunnen maximaal 12 personen verblijven.",
    "de": "Das Haus bietet höchstens 12 Personen Platz."
  },
  "Ces dates viennent d'être réservées. Merci d'en choisir d'autres.": {
    "en": "These dates have just been booked. Please choose others.",
    "nl": "Deze data zijn net geboekt. Kies andere data.",
    "de": "Diese Daten wurden gerade gebucht. Bitte wählen Sie andere."
  },
  "Votre demande n'a pas pu être envoyée. Merci de réessayer dans quelques minutes.": {
    "en": "Your request could not be sent. Please try again in a few minutes.",
    "nl": "Uw aanvraag kon niet worden verzonden. Probeer het over enkele minuten opnieuw.",
    "de": "Ihre Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es in einigen Minuten erneut."
  }
};
const DEFAUT = {"en": "Something went wrong. Please try again.", "nl": "Er ging iets mis. Probeer het opnieuw.", "de": "Es ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut."};

// Remplace le message français par sa traduction si la page est dans une autre langue
export function traduire(reponse, langue) {
  const message = reponse.donnees.error;
  if (!message || langue === 'fr') return reponse;
  return { ...reponse, donnees: { error: ERREURS[message]?.[langue] || DEFAUT[langue] } };
}
