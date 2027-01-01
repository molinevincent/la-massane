// Liste des week-ends de l'offre encore libres (accueil et page week-end).
// Les dates et les prix sont calculés par le serveur : lib/weekends.js.
(function(){
  var TEXTES = {
    "fr": {
      "attente": "Recherche des week-ends libres…",
      "illisible": "Le planning ne peut pas être lu pour le moment.",
      "encore": "Réessayer",
      "ecrire": "Nous écrire",
      "aucun": "Aucun week-end de l'offre n'est libre pour le moment. Vous pouvez choisir 3 nuits ou plus.",
      "calendrier": "Voir le calendrier",
      "note": "Prix pour toute la maison, du vendredi 12 h au dimanche 18 h. Ménage ({m}) et taxe de séjour en supplément.",
      "total": "{p} avec le ménage",
      "arrivee": "Arrivée à 12 h à confirmer",
      "choisir": "Choisir ce week-end",
      "plus": "Voir les autres week-ends ({n})"
    },
    "en": {
      "attente": "Looking for available weekends…",
      "illisible": "The calendar cannot be read at the moment.",
      "encore": "Try again",
      "ecrire": "Write to us",
      "aucun": "No weekend offer is available at the moment. You can choose 3 nights or more.",
      "calendrier": "See the calendar",
      "note": "Price for the whole house, from Friday 12 noon to Sunday 6 pm. Cleaning ({m}) and tourist tax are extra.",
      "total": "{p} with cleaning",
      "arrivee": "Arrival at 12 noon to be confirmed",
      "choisir": "Choose this weekend",
      "plus": "Show more weekends ({n})"
    },
    "nl": {
      "attente": "Vrije weekends worden gezocht…",
      "illisible": "De kalender kan op dit moment niet worden gelezen.",
      "encore": "Opnieuw proberen",
      "ecrire": "Schrijf ons",
      "aucun": "Er is op dit moment geen weekend met dit aanbod vrij. U kunt 3 nachten of meer kiezen.",
      "calendrier": "Naar de kalender",
      "note": "Prijs voor het hele huis, van vrijdag 12.00 uur tot zondag 18.00 uur. Schoonmaak ({m}) en toeristenbelasting komen erbij.",
      "total": "{p} met schoonmaak",
      "arrivee": "Aankomst om 12.00 uur nog te bevestigen",
      "choisir": "Dit weekend kiezen",
      "plus": "Meer weekends tonen ({n})"
    },
    "de": {
      "attente": "Freie Wochenenden werden gesucht…",
      "illisible": "Der Kalender kann im Moment nicht gelesen werden.",
      "encore": "Erneut versuchen",
      "ecrire": "Schreiben Sie uns",
      "aucun": "Im Moment ist kein Wochenende mit diesem Angebot frei. Sie können 3 Nächte oder mehr wählen.",
      "calendrier": "Zum Kalender",
      "note": "Preis für das ganze Haus, von Freitag 12 Uhr bis Sonntag 18 Uhr. Endreinigung ({m}) und Kurtaxe kommen hinzu.",
      "total": "{p} mit Endreinigung",
      "arrivee": "Anreise um 12 Uhr noch zu bestätigen",
      "choisir": "Dieses Wochenende wählen",
      "plus": "Weitere Wochenenden anzeigen ({n})"
    }
  };
  var LANG = TEXTES[document.documentElement.lang] ? document.documentElement.lang : "fr";
  var T = TEXTES[LANG], LOC = { fr: "fr-FR", en: "en-GB", nl: "nl-NL", de: "de-DE" }[LANG];
  var zone = document.getElementById("listeWeekends");
  var accueil = zone.getAttribute("data-accueil"), contact = zone.getAttribute("data-contact");
  var surAccueil = !!document.getElementById("bookForm");
  var VISIBLES = 6;
  var AU = {"fr": "au", "en": "to", "nl": "tot", "de": "bis"}[LANG];

  function el(nom, classe, texte){
    var e = document.createElement(nom);
    if(classe) e.className = classe;
    if(texte) e.textContent = texte;
    return e;
  }
  function jour(k){ var p = k.split("-"); return new Date(+p[0], p[1]-1, +p[2]); }
  function euros(n){ return n.toLocaleString(LOC, { style: "currency", currency: "EUR", minimumFractionDigits: 0 }); }
  function court(d){ return d.toLocaleDateString(LOC, { weekday: "short", day: "numeric", month: "short" }); }
  function lien(texte, href){ var a = el("a", "lien", texte); a.href = href; return a; }

  function message(texte, suite){
    zone.textContent = "";
    var p = el("p", "we-info", texte+" ");
    suite.forEach(function(x, i){ if(i) p.appendChild(document.createTextNode(" · ")); p.appendChild(x); });
    zone.appendChild(p);
  }

  // d : réponse de /api/calendrier, ou null si elle n'a pas pu être lue
  function afficher(d){
    if(!d || d.etat !== "complet" || !d.weekends){
      var b = el("button", "we-bouton", T.encore);
      b.type = "button";
      b.addEventListener("click", function(){ zone.textContent = T.attente; zone.focus(); charger(); });
      message(T.illisible, [b, lien(T.ecrire, contact)]);
      return;
    }
    if(!d.weekends.length){
      message(T.aucun, [lien(T.calendrier, accueil+"#reserver"), lien(T.ecrire, contact)]);
      return;
    }
    zone.textContent = "";
    zone.appendChild(el("p", "we-info", T.note.replace("{m}", euros(d.tarifs.menage))));
    var ul = el("ul", "we-liste");
    d.weekends.forEach(function(w, i){
      var li = el("li"), a = el("a", "we-carte");
      a.href = accueil+"?weekend="+w.debut+"#demande";
      a.setAttribute("data-weekend", w.debut);
      var dates = el("span", "we-dates", court(jour(w.debut))), fleche = el("span", "", " → ");
      fleche.setAttribute("aria-hidden", "true");
      dates.appendChild(fleche);
      dates.appendChild(el("span", "sr-only", " "+AU+" "));
      dates.appendChild(document.createTextNode(court(jour(w.fin))+" "+w.fin.slice(0,4)));
      a.appendChild(dates);
      a.appendChild(document.createTextNode(" "));
      a.appendChild(el("strong", "we-prix", euros(w.prix)));
      a.appendChild(el("span", "we-total", T.total.replace("{p}", euros(w.prix + d.tarifs.menage))));
      if(w.arriveeAConfirmer) a.appendChild(el("span", "we-total", T.arrivee));
      a.appendChild(el("span", "we-choisir", T.choisir));
      li.appendChild(a);
      if(i >= VISIBLES) li.hidden = true;
      ul.appendChild(li);
    });
    zone.appendChild(ul);
    if(d.weekends.length > VISIBLES){
      var plus = el("button", "we-bouton", T.plus.replace("{n}", d.weekends.length - VISIBLES));
      plus.type = "button";
      plus.addEventListener("click", function(){
        var caches = ul.querySelectorAll("li[hidden]");
        caches.forEach(function(li){ li.hidden = false; });
        caches[0].querySelector("a").focus();
        plus.remove();
      });
      zone.appendChild(plus);
    }
  }

  // Sur l'accueil, app.js lit le calendrier une seule fois et prévient cette liste
  function charger(){
    if(surAccueil){ document.dispatchEvent(new Event("calendrier:relire")); return; }
    fetch("/api/calendrier").then(function(r){ if(!r.ok) throw 0; return r.json(); }).then(afficher).catch(function(){ afficher(null); });
  }
  if(surAccueil) document.addEventListener("calendrier:lu", function(e){ afficher(e.detail); });
  else charger();
})();
