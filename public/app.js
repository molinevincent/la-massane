(function(){
  /* TEXTES : un bloc par langue, choisi selon la page */
  var TEXTES = {
    "fr": {
      "ac": "à confirmer",
      "pac": "prix à confirmer",
      "ind": "indisponible",
      "ln": "la nuit",
      "n1": "nuit",
      "n2": "nuits",
      "dates": "Sélectionnez d'abord vos dates dans le calendrier.",
      "min": "Séjour minimum de 3 nuits, sauf l'offre week-end du vendredi au dimanche.",
      "nom": "Merci d'indiquer votre nom et votre email.",
      "ad": "Merci d'indiquer le nombre d'adultes.",
      "max": "La maison accueille 12 personnes au maximum.",
      "env": "Envoi en cours…",
      "ok": "Demande envoyée ! Vous recevrez une réponse sous 24 h.",
      "okb": "Demande envoyée ✓",
      "err": "Une erreur est survenue. Veuillez réessayer.",
      "net": "Connexion impossible. Vérifiez votre réseau et réessayez.",
      "wkx": "Pas d'offre week-end à ces dates : elle n'est pas proposée pendant les vacances scolaires françaises et les week-ends prolongés. Choisissez 3 nuits ou plus.",
      "wk": "Forfait week-end (2 nuits + 15 %)",
      "wkh": "Offre week-end : arrivée vendredi dès 12 h, départ dimanche à 18 h.",
      "wkm": "Un autre séjour se termine ce vendredi : l'arrivée à 12 h est à confirmer.",
      "wkd": "L'offre week-end n'est pas possible à ces dates, car la maison est prise dès le dimanche soir.",
      "wec": "Offres week-end libres ce mois-ci :",
      "wen": "Pas d'offre week-end libre ce mois-ci.",
      "wea": "offre week-end à",
      "wep": "Ce week-end n'est plus libre. Choisissez-en un autre dans la liste.",
      "aNom": "Indiquez votre nom.",
      "aMel": "Indiquez un email valide, par exemple nom@exemple.fr.",
      "aDep": "Arrivée : {d}. Choisissez maintenant la date de départ.",
      "aArr": "arrivée",
      "aPar": "départ",
      "aSej": "dans votre séjour",
      "aTot": "total estimé",
      "aAu": "au",
      "ph": [
        "Partie chaumière de La Massane et son jardin, avec table et fauteuils en bois",
        "Salon avec canapés, tapis rouge et colombages",
        "Chambre de la partie chaumière, au rez-de-chaussée, avec lit double",
        "Cuisine équipée avec îlot central et poutres apparentes",
        "Façade à colombages et en brique, avec une grande table sur la terrasse",
        "Salon avec canapés devant la grande cheminée en brique et pierre",
        "Salle à manger avec grande table en bois, banc et colombages",
        "Salon avec poêle, canapés et escalier en bois",
        "Canapé près d'une grande fenêtre ouvrant sur la verdure",
        "Chambre de la partie ardoise, au rez-de-chaussée, avec lit double et colombages noirs",
        "Chambre de la partie ardoise, à l'étage, avec deux lits simples",
        "La chambre aux deux lits simples, côté porte",
        "Cuisine, second angle",
        "Jardin avec un grand arbre et une balançoire",
        "La Massane, longère normande à colombages, vue depuis le jardin",
        "Vue sur le vallon et les pommiers au coucher du soleil",
        "Plateau de fruits de mer servi dans le jardin"
      ]
    },
    "en": {
      "ac": "to be confirmed",
      "pac": "price to be confirmed",
      "ind": "unavailable",
      "ln": "per night",
      "n1": "night",
      "n2": "nights",
      "dates": "Please choose your dates in the calendar first.",
      "min": "Minimum stay of 3 nights, except for the Friday to Sunday weekend offer.",
      "nom": "Please enter your name and email.",
      "ad": "Please enter the number of adults.",
      "max": "The house sleeps 12 people at most.",
      "env": "Sending…",
      "ok": "Request sent! You will receive a reply within 24 hours.",
      "okb": "Request sent ✓",
      "err": "Something went wrong. Please try again.",
      "net": "No connection. Please check your network and try again.",
      "wkx": "No weekend offer on these dates: it is not available during French school holidays and long weekends. Please choose 3 nights or more.",
      "wk": "Weekend package (2 nights + 15%)",
      "wkh": "Weekend offer: arrive Friday from 12 noon, leave Sunday at 6 pm.",
      "wkm": "Another stay ends on this Friday, so arrival at 12 noon is to be confirmed.",
      "wkd": "The weekend offer is not available on these dates because the house is taken from Sunday evening.",
      "wec": "Weekend offers available this month:",
      "wen": "No weekend offer available this month.",
      "wea": "weekend offer at",
      "wep": "This weekend is no longer available. Please choose another one from the list.",
      "aNom": "Please enter your name.",
      "aMel": "Please enter a valid email, for example name@example.com.",
      "aDep": "Arrival: {d}. Now choose your departure date.",
      "aArr": "arrival",
      "aPar": "departure",
      "aSej": "within your stay",
      "aTot": "estimated total",
      "aAu": "to",
      "ph": [
        "The thatched wing of La Massane and its garden, with wooden table and armchairs",
        "Living room with sofas, red rug and timber frame",
        "Ground-floor bedroom in the cottage wing, with double bed",
        "Fitted kitchen with central island and exposed beams",
        "Timber-framed and brick façade with a large table on the terrace",
        "Living room with sofas by the large brick and stone fireplace",
        "Dining room with large wooden table, bench and timber frame",
        "Living room with stove, sofas and wooden staircase",
        "Sofa by a large window overlooking greenery",
        "Ground-floor bedroom in the slate wing, with double bed and black timber framing",
        "Upstairs bedroom in the slate wing, with two single beds",
        "The bedroom with two single beds, towards the door",
        "Kitchen, another view",
        "Garden with a large tree and a swing",
        "La Massane, a timber-framed Norman longhouse, seen from the garden",
        "View of the valley and apple trees at sunset",
        "Seafood platter served in the garden"
      ]
    },
    "nl": {
      "ac": "nog te bevestigen",
      "pac": "prijs nog te bevestigen",
      "ind": "bezet",
      "ln": "per nacht",
      "n1": "nacht",
      "n2": "nachten",
      "dates": "Kies eerst uw data in de kalender.",
      "min": "Minimaal 3 nachten, behalve bij het weekendaanbod van vrijdag tot zondag.",
      "nom": "Vul uw naam en e-mailadres in.",
      "ad": "Vul het aantal volwassenen in.",
      "max": "In het huis kunnen maximaal 12 personen verblijven.",
      "env": "Wordt verzonden…",
      "ok": "Aanvraag verzonden! U ontvangt binnen 24 uur antwoord.",
      "okb": "Aanvraag verzonden ✓",
      "err": "Er ging iets mis. Probeer het opnieuw.",
      "net": "Geen verbinding. Controleer uw netwerk en probeer het opnieuw.",
      "wkx": "Geen weekendaanbod op deze data: het geldt niet tijdens Franse schoolvakanties en lange weekenden. Kies 3 nachten of meer.",
      "wk": "Weekendpakket (2 nachten + 15%)",
      "wkh": "Weekendaanbod: aankomst vrijdag vanaf 12.00 uur, vertrek zondag om 18.00 uur.",
      "wkm": "Op deze vrijdag eindigt een ander verblijf. Aankomst om 12.00 uur moeten wij nog bevestigen.",
      "wkd": "Het weekendaanbod is op deze data niet mogelijk, omdat het huis vanaf zondagavond bezet is.",
      "wec": "Vrije weekendaanbiedingen deze maand:",
      "wen": "Geen weekendaanbod vrij deze maand.",
      "wea": "weekendaanbod voor",
      "wep": "Dit weekend is niet meer vrij. Kies een ander weekend in de lijst.",
      "aNom": "Vul uw naam in.",
      "aMel": "Vul een geldig e-mailadres in, bijvoorbeeld naam@voorbeeld.nl.",
      "aDep": "Aankomst: {d}. Kies nu uw vertrekdatum.",
      "aArr": "aankomst",
      "aPar": "vertrek",
      "aSej": "tijdens uw verblijf",
      "aTot": "geschat totaal",
      "aAu": "tot",
      "ph": [
        "Het rietgedekte deel van La Massane en de tuin, met houten tafel en fauteuils",
        "Woonkamer met banken, rood tapijt en vakwerk",
        "Slaapkamer op de begane grond in het oudste deel, met tweepersoonsbed",
        "Ingerichte keuken met kookeiland en zichtbare balken",
        "Gevel met vakwerk en baksteen, met een grote tafel op het terras",
        "Woonkamer met banken bij de grote open haard van baksteen en natuursteen",
        "Eetkamer met grote houten tafel, bank en vakwerk",
        "Woonkamer met kachel, banken en houten trap",
        "Bank bij een groot raam met uitzicht op het groen",
        "Slaapkamer op de begane grond in het leien deel, met tweepersoonsbed en zwart vakwerk",
        "Slaapkamer op de verdieping in het leien deel, met twee eenpersoonsbedden",
        "De slaapkamer met twee eenpersoonsbedden, richting de deur",
        "Keuken, andere hoek",
        "Tuin met een grote boom en een schommel",
        "La Massane, een Normandische longère met vakwerk, gezien vanuit de tuin",
        "Uitzicht over het dal en de appelbomen bij zonsondergang",
        "Schaal met zeevruchten in de tuin"
      ]
    },
    "de": {
      "ac": "auf Anfrage",
      "pac": "Preis auf Anfrage",
      "ind": "belegt",
      "ln": "pro Nacht",
      "n1": "Nacht",
      "n2": "Nächte",
      "dates": "Bitte wählen Sie zuerst Ihre Daten im Kalender.",
      "min": "Mindestaufenthalt 3 Nächte, außer beim Wochenendangebot von Freitag bis Sonntag.",
      "nom": "Bitte geben Sie Ihren Namen und Ihre E-Mail-Adresse an.",
      "ad": "Bitte geben Sie die Anzahl der Erwachsenen an.",
      "max": "Das Haus bietet höchstens 12 Personen Platz.",
      "env": "Wird gesendet…",
      "ok": "Anfrage gesendet! Sie erhalten innerhalb von 24 Stunden eine Antwort.",
      "okb": "Anfrage gesendet ✓",
      "err": "Es ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut.",
      "net": "Keine Verbindung. Bitte prüfen Sie Ihr Netzwerk und versuchen Sie es erneut.",
      "wkx": "Kein Wochenendangebot an diesen Daten: Es gilt nicht während der französischen Schulferien und an langen Wochenenden. Bitte wählen Sie 3 Nächte oder mehr.",
      "wk": "Wochenendpaket (2 Nächte + 15 %)",
      "wkh": "Wochenendangebot: Anreise Freitag ab 12 Uhr, Abreise Sonntag um 18 Uhr.",
      "wkm": "An diesem Freitag endet ein anderer Aufenthalt. Die Anreise um 12 Uhr müssen wir noch bestätigen.",
      "wkd": "Das Wochenendangebot ist an diesen Daten nicht möglich, weil das Haus ab Sonntagabend belegt ist.",
      "wec": "Freie Wochenendangebote in diesem Monat:",
      "wen": "Kein Wochenendangebot in diesem Monat frei.",
      "wea": "Wochenendangebot für",
      "wep": "Dieses Wochenende ist nicht mehr frei. Bitte wählen Sie ein anderes aus der Liste.",
      "aNom": "Bitte geben Sie Ihren Namen an.",
      "aMel": "Bitte geben Sie eine gültige E-Mail-Adresse an, zum Beispiel name@beispiel.de.",
      "aDep": "Anreise: {d}. Wählen Sie nun das Abreisedatum.",
      "aArr": "Anreise",
      "aPar": "Abreise",
      "aSej": "während Ihres Aufenthalts",
      "aTot": "geschätzter Gesamtpreis",
      "aAu": "bis",
      "ph": [
        "Der reetgedeckte Teil von La Massane und der Garten mit Holztisch und Holzsesseln",
        "Wohnzimmer mit Sofas, rotem Teppich und Fachwerk",
        "Schlafzimmer im Erdgeschoss des Cottage-Teils mit Doppelbett",
        "Ausgestattete Küche mit Kochinsel und sichtbaren Balken",
        "Fassade aus Fachwerk und Backstein mit großem Tisch auf der Terrasse",
        "Wohnzimmer mit Sofas vor dem großen Kamin aus Backstein und Naturstein",
        "Esszimmer mit großem Holztisch, Bank und Fachwerk",
        "Wohnzimmer mit Ofen, Sofas und Holztreppe",
        "Sofa an einem großen Fenster mit Blick ins Grüne",
        "Schlafzimmer im Erdgeschoss des Schieferteils mit Doppelbett und schwarzem Fachwerk",
        "Schlafzimmer im Obergeschoss des Schieferteils mit zwei Einzelbetten",
        "Das Schlafzimmer mit zwei Einzelbetten, Blick zur Tür",
        "Küche, andere Ansicht",
        "Garten mit großem Baum und Schaukel",
        "La Massane, ein normannisches Fachwerkhaus, vom Garten aus gesehen",
        "Blick über das Tal und die Apfelbäume bei Sonnenuntergang",
        "Meeresfrüchteplatte im Garten"
      ]
    }
  };
  var LANG = TEXTES[document.documentElement.lang] ? document.documentElement.lang : "fr";
  var T = TEXTES[LANG];

  /* TARIFS : ils viennent de lib/tarifs.js, le seul fichier à modifier pour changer les prix. */
  var TARIFS = null;

  /* DATES INDISPONIBLES : lues automatiquement sur Airbnb et Abritel (api/calendrier.js).
     Chaque période va de la nuit d'arrivée au jour de départ, qui reste libre. */
  var PERIODES = [];

  /* WEEK-ENDS DE L'OFFRE encore libres, calculés par le serveur (lib/weekends.js).
     null tant que le planning n'est pas lu en entier : rien n'est alors mis en valeur. */
  var WEEKENDS = null;

  /* ====== Calendrier ====== */
  var today = new Date(); today.setHours(0,0,0,0);
  var view  = new Date(today.getFullYear(), today.getMonth(), 1);
  var LOC = { fr: "fr-FR", en: "en-GB", nl: "nl-NL", de: "de-DE" }[LANG];
  function euros(n){ return n.toLocaleString(LOC, { style: "currency", currency: "EUR", minimumFractionDigits: n % 1 ? 2 : 0 }); }
  var start = null, end = null;

  function iso(d){ return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate()); }
  function pad(n){ return String(n).padStart(2,"0"); }
  function isBlocked(d){ var k = iso(d); return PERIODES.some(function(p){ return k >= p.debut && k < p.fin; }); }

  // Prix d'une nuit, ou null si le tarif n'est pas connu
  function priceOf(d){
    if(!TARIFS) return null;
    var k = iso(d);
    for(var i=0; i<TARIFS.periodes.length; i++){
      if(k >= TARIFS.periodes[i].du && k <= TARIFS.periodes[i].au) return TARIFS.periodes[i].prix;
    }
    return TARIFS.annees[k.slice(0,4)] || null;
  }

  function fmtDate(d){
    return d.toLocaleDateString(LOC, { day: "numeric", month: "short", year: "numeric" });
  }

  // Une nuit est-elle occupée entre l'arrivée a et le départ b ?
  function rangeHasBlocked(a, b){
    var k1 = iso(a), k2 = iso(b);
    return PERIODES.some(function(p){ return k1 < p.fin && k2 > p.debut; });
  }

  function weekendDu(k){ return (WEEKENDS || []).filter(function(w){ return k >= w.debut && k <= w.fin; })[0]; }
  function enDate(k){ var p = k.split("-"); return new Date(+p[0], p[1]-1, +p[2]); }

  // Sous le calendrier : les week-ends de l'offre du mois affiché, avec leur prix
  function renderWeekends(){
    var zone = document.getElementById("calWeekends");
    zone.textContent = "";
    if(!WEEKENDS) return;
    var mois = iso(view).slice(0,7);
    var liste = WEEKENDS.filter(function(w){ return w.debut.slice(0,7) === mois || w.fin.slice(0,7) === mois; });
    zone.textContent = liste.length ? T.wec : T.wen;
    liste.forEach(function(w){
      var b = document.createElement("button"), f = { weekday: "short", day: "numeric", month: "short" };
      b.type = "button";
      b.textContent = "★ "+enDate(w.debut).toLocaleDateString(LOC, f)+" → "+enDate(w.fin).toLocaleDateString(LOC, f)+" · "+euros(w.prix);
      b.setAttribute("aria-pressed", String(!!(start && end && iso(start) === w.debut && iso(end) === w.fin)));
      b.setAttribute("data-we", w.debut);
      b.addEventListener("click", function(){ choisirWeekend(w); });
      zone.appendChild(b);
    });
  }

  function choisirWeekend(w){
    start = enDate(w.debut); end = enDate(w.fin);
    view = new Date(start.getFullYear(), start.getMonth(), 1);
    msg.className = "form-msg";
    renderCal(); updateSummary();
  }

  // Le calendrier est redessiné à chaque choix : le clavier doit rester sur le même jour ou le même week-end
  function renderCal(){
    var actif = document.activeElement, attr = actif && (actif.hasAttribute("data-jour") ? "data-jour" : actif.hasAttribute("data-we") ? "data-we" : "");
    var valeur = attr && actif.getAttribute(attr);
    dessiner();
    var cible = valeur && document.querySelector("["+attr+'="'+valeur+'"]');
    if(cible) cible.focus({ preventScroll: true });
  }
  function dessiner(){
    renderWeekends();
    document.getElementById("monthLabel").textContent = view.toLocaleDateString(LOC, { month: "long", year: "numeric" }).replace(/^./, function(c){ return c.toUpperCase(); });
    var grid = document.getElementById("calGrid");
    grid.innerHTML = "";
    var first  = new Date(view.getFullYear(), view.getMonth(), 1);
    var offset = (first.getDay()+6) % 7;
    var days   = new Date(view.getFullYear(), view.getMonth()+1, 0).getDate();

    for(var i=0; i<offset; i++){
      grid.appendChild(document.createElement("div"));
    }
    for(var d=1; d<=days; d++){
      var date    = new Date(view.getFullYear(), view.getMonth(), d);
      var past    = date < today;
      var occupied = isBlocked(date);
      // Un jour occupé reste possible comme jour de départ si les nuits précédentes sont libres
      var checkoutOk = occupied && start && !end && date > start && !rangeHasBlocked(start, date);
      var isEnd   = end && date.getTime() === end.getTime();
      var blocked = past || (occupied && !checkoutOk && !isEnd);
      var inRange = start && end && date > start && date < end;
      var isEdge  = (start && date.getTime()===start.getTime()) ||
                    (end   && date.getTime()===end.getTime());

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cal-day" +
        (blocked ? " blocked" : "") +
        (inRange  ? " inrange" : "") +
        (isEdge   ? " edge"    : "") +
        (!blocked && weekendDu(iso(date)) ? " we" : "");
      var prix = priceOf(date);
      // Nom lu par les lecteurs d'écran : « 11 juin 2027, vendredi, 290 € la nuit, offre week-end à 665 € »
      var suite = date.toLocaleDateString(LOC, { day: "numeric", month: "long", year: "numeric" }).slice(String(d).length)+", "+date.toLocaleDateString(LOC, { weekday: "long" })+", ";
      var we = !blocked && weekendDu(iso(date)), etatJour = [];
      if(start && date.getTime() === start.getTime()) etatJour.push(T.aArr);
      if(end && date.getTime() === end.getTime()) etatJour.push(T.aPar);
      if(inRange) etatJour.push(T.aSej);
      if(we) etatJour.push(T.wea+" "+euros(we.prix));
      btn.innerHTML = "<span>"+d+"</span><span class='sr-only'>"+suite+(blocked ? T.ind : "")+"</span><small>"+(prix && !blocked ? euros(prix) : "")+"</small><span class='sr-only'>"+(blocked ? "" : " "+(prix ? T.ln : T.pac)+etatJour.map(function(x){ return ", "+x; }).join(""))+"</span>";
      btn.disabled = blocked;
      btn.setAttribute("data-jour", iso(date));
      if(isEdge) btn.setAttribute("aria-pressed","true");
      if(!blocked){
        (function(dt){ btn.addEventListener("click", function(){ pick(dt); }); })(date);
      }
      grid.appendChild(btn);
    }
  }

  function pick(d){
    if(!start || (start && end)){
      start = d; end = null;
    } else if(d > start){
      if(rangeHasBlocked(start, d)){ start = isBlocked(d) ? null : d; end = null; }
      else { end = d; }
    } else {
      start = d; end = null;
    }
    if(start && !end && isBlocked(start)) start = null;
    renderCal();
    updateSummary();
  }

  /* ====== Durée minimale et offre week-end (vendredi 12 h, dimanche 18 h) ====== */
  var VIDE = document.getElementById("summaryEmpty").textContent;
  var SOUSTOTAL = document.getElementById("subName").textContent;
  function nbNuits(){ return Math.round((end - start) / 86400000); }
  function estWeekend(){ return start.getDay() === 5 && nbNuits() === 2; }
  // Hors vacances scolaires et week-ends prolongés (dates dans lib/tarifs.js)
  function weekendOuvert(a, b){
    return b <= TARIFS.weekendsJusquAu && !TARIFS.sansWeekend.some(function(p){ return a <= p.au && b >= p.du; });
  }
  // Message si les dates choisies ne sont pas possibles, sinon ""
  function probleme(){
    if(!start || !end) return "";
    if(estWeekend()){
      if(TARIFS && !weekendOuvert(iso(start), iso(end))) return T.wkx;
      return isBlocked(end) ? T.wkd : "";
    }
    return nbNuits() < (TARIFS ? TARIFS.nuitsMin : 3) ? T.min : "";
  }

  function updateSummary(){
    var emptyEl = document.getElementById("summaryEmpty");
    var fullEl  = document.getElementById("summaryFull");
    var pb = probleme();
    emptyEl.textContent = pb || (start && !end ? T.aDep.replace("{d}", fmtDate(start)) : VIDE);
    emptyEl.style.color = pb ? "#a3401f" : "";
    if(!start || !end || pb){
      emptyEl.style.display = "block";
      fullEl.style.display  = "none";
      document.getElementById("fCheckin").value  = "";
      document.getElementById("fCheckout").value = "";
      document.getElementById("annonce").textContent = "";
      return;
    }
    var nights = nbNuits(), sub = 0, connu = true, c = new Date(start);
    while(c < end){ var px = priceOf(c); if(px === null) connu = false; sub += px || 0; c.setDate(c.getDate()+1); }
    var wk = estWeekend();
    if(wk && connu) sub = Math.round(sub * (100 + TARIFS.supplementWeekend) / 500) * 5;
    document.getElementById("subName").textContent = wk ? T.wk : SOUSTOTAL;
    document.getElementById("wkRow").style.display = wk ? "" : "none";
    if(wk) document.getElementById("wkNote").textContent = T.wkh + (PERIODES.some(function(p){ return p.fin === iso(start); }) ? " "+T.wkm : "");

    // Taxe de séjour 2027, Terre d'Auge, meublé non classé (guide de l'hébergeur 2027) :
    // 5,5 % du prix par personne et par nuit, 3,30 € au plus, part du département comprise.
    // Seuls les adultes paient. À vérifier chaque année.
    var adultsEl   = document.getElementById("fAdults");
    var childrenEl = document.getElementById("fChildren");
    var adults   = adultsEl   ? (parseInt(adultsEl.value,   10) || 0) : 0;
    var children = childrenEl ? (parseInt(childrenEl.value, 10) || 0) : 0;
    var totalOccupants = adults + children;
    var taxe = 0;
    if(connu && adults > 0 && nights > 0 && totalOccupants > 0){
      var parNuit = Math.min(Math.round(sub / nights / totalOccupants * 5.5) / 100, 3.30);
      taxe = Math.round(parNuit * adults * nights * 100) / 100;
    }

    emptyEl.style.display = "none";
    fullEl.style.display  = "block";
    document.getElementById("rangeLabel").textContent  = fmtDate(start)+" → "+fmtDate(end);
    document.getElementById("nightsLabel").textContent = nights+" "+(nights>1 ? T.n2 : T.n1);
    document.getElementById("subLabel").textContent    = connu ? euros(sub) : T.ac;
    if(TARIFS) document.getElementById("cleanLabel").textContent = euros(TARIFS.menage);

    if(taxe > 0){
      document.getElementById("taxeRow").style.display = "";
      document.getElementById("taxeLabel").textContent = euros(taxe);
    } else {
      document.getElementById("taxeRow").style.display = "none";
    }
    document.getElementById("totalLabel").textContent  = connu ? euros(Math.round((sub + TARIFS.menage + taxe)*100)/100) : T.ac;
    document.getElementById("annonce").textContent = fmtDate(start)+" "+T.aAu+" "+fmtDate(end)+", "+T.aTot+" "+document.getElementById("totalLabel").textContent;
    document.getElementById("fCheckin").value  = iso(start);
    document.getElementById("fCheckout").value = iso(end);
  }

  document.getElementById("prevM").addEventListener("click", function(){
    view = new Date(view.getFullYear(), view.getMonth()-1, 1); renderCal();
  });
  document.getElementById("nextM").addEventListener("click", function(){
    view = new Date(view.getFullYear(), view.getMonth()+1, 1); renderCal();
  });

  /* ====== Formulaire ====== */
  var loadTime = Date.now();
  var form = document.getElementById("bookForm");

  // Recalcule la taxe quand adultes ou enfants changent
  ["fAdults","fChildren"].forEach(function(id){
    var el = document.getElementById(id);
    if(el) el.addEventListener("change", function(){ updateSummary(); });
  });
  var msg  = document.getElementById("formMsg");
  var btn  = document.getElementById("submitBtn");
  var ENVOYER = btn.textContent;

  function showMsg(text, ok, champ){
    ["fAdults","fName","fEmail"].forEach(function(id){ var c = document.getElementById(id); c.removeAttribute("aria-invalid"); c.removeAttribute("aria-describedby"); });
    msg.textContent  = text;
    msg.className    = "form-msg "+(ok ? "ok" : "err");
    var c = champ && document.getElementById(champ);
    if(c){ c.setAttribute("aria-invalid", "true"); c.setAttribute("aria-describedby", "formMsg"); }
    (c || msg).focus({ preventScroll: true });
    msg.scrollIntoView({ block: "nearest" });
  }

  form.addEventListener("submit", async function(e){
    e.preventDefault();
    msg.className = "form-msg";

    if(!start || !end){
      showMsg(T.dates, false); return;
    }
    var pb = probleme();
    if(pb){ showMsg(pb, false); return; }

    var payload = {
      name:     form.name.value.trim(),
      email:    form.email.value.trim(),
      phone:    form.phone.value.trim(),
      adults:   form.adults.value,
      children: form.children.value,
      message:  form.message.value.trim(),
      checkin:  form.checkin.value,
      checkout: form.checkout.value,
      company:  form.company.value,
      lang:     LANG,
      elapsed:  Date.now() - loadTime
    };

    if(Number(payload.adults) < 1){
      showMsg(T.ad, false, "fAdults"); return;
    }
    if(!payload.name){
      showMsg(T.aNom, false, "fName"); return;
    }
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)){
      showMsg(T.aMel, false, "fEmail"); return;
    }
    if(Number(payload.adults) + Number(payload.children) > 12){
      showMsg(T.max, false, "fAdults"); return;
    }

    btn.disabled    = true;
    btn.textContent = T.env;

    try {
      var res = await fetch("/api/reserver", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      var data = await res.json();
      if(res.ok){
        showMsg(T.ok, true);
        form.reset();
        start = end = null;
        renderCal(); updateSummary();
        btn.textContent = T.okb;
      } else {
        if(res.status === 409) chargerDates();
        showMsg(data.error || T.err, false);
        btn.disabled = false; btn.textContent = ENVOYER;
      }
    } catch(err){
      showMsg(T.net, false);
      btn.disabled = false; btn.textContent = ENVOYER;
    }
  });

  /* ====== Lightbox galerie ====== */
  var PHOTOS = [
    { src: "/images/chaumiere-jardin-1600.webp" },
    { src: "/images/salon-canapes-colombages-1600.webp" },
    { src: "/images/chambre-tete-de-lit-jaune-1600.webp" },
    { src: "/images/cuisine-equipee-ilot-1600.webp" },
    { src: "/images/facade-terrasse-table-1600.webp" },
    { src: "/images/salon-cheminee-1600.webp" },
    { src: "/images/salle-a-manger-grande-table-1600.webp" },
    { src: "/images/salon-poele-1600.webp" },
    { src: "/images/canape-vue-jardin-1600.webp" },
    { src: "/images/chambre-colombages-noirs-1600.webp" },
    { src: "/images/chambre-deux-lits-simples-1600.webp" },
    { src: "/images/chambre-deux-lits-simples-porte-1600.webp" },
    { src: "/images/cuisine-poutres-1600.webp" },
    { src: "/images/jardin-balancoire-1600.webp" },
    { src: "/images/la-massane-longere-jardin-1600.webp" },
    { src: "/images/vallon-coucher-de-soleil-1600.webp" },
    { src: "/images/plateau-fruits-de-mer-jardin-1600.webp" }
  ];
  var lbIdx = 0, avantPhoto = null;
  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");

  function openLb(idx){
    lbIdx = ((idx % PHOTOS.length) + PHOTOS.length) % PHOTOS.length;
    lbImg.src = PHOTOS[lbIdx].src;
    lbImg.alt = T.ph[lbIdx];
    document.getElementById("lbCounter").textContent = (lbIdx+1)+" / "+PHOTOS.length;
    if(!lb.classList.contains("open")) history.pushState({ photo: true }, "");
    if(!lb.classList.contains("open")) avantPhoto = document.activeElement;
    var ouvrait = !lb.classList.contains("open");
    lb.classList.add("open");
    document.getElementById("lbAnnonce").textContent = (lbIdx+1)+" / "+PHOTOS.length+" : "+T.ph[lbIdx];
    if(ouvrait) document.getElementById("lbClose").focus();
  }
  function closeLb(){ if(history.state && history.state.photo) history.back(); else lb.classList.remove("open"); }
  window.addEventListener("popstate", function(){
    if(!lb.classList.contains("open")) return;
    lb.classList.remove("open");
    if(avantPhoto) avantPhoto.focus({ preventScroll: true });
  });

  document.getElementById("lbClose").addEventListener("click", closeLb);
  document.getElementById("lbPrev").addEventListener("click", function(){ openLb(lbIdx-1); });
  document.getElementById("lbNext").addEventListener("click", function(){ openLb(lbIdx+1); });
  lb.addEventListener("click", function(e){ if(e.target===lb) closeLb(); });
  document.addEventListener("keydown", function(e){
    if(!lb.classList.contains("open")) return;
    if(e.key==="Escape") closeLb();
    if(e.key==="Tab"){
      var bt = [].slice.call(lb.querySelectorAll("button")), n = bt.indexOf(document.activeElement);
      e.preventDefault();
      bt[(n + (e.shiftKey ? -1 : 1) + bt.length) % bt.length].focus();
    }
    if(e.key==="ArrowLeft")  openLb(lbIdx-1);
    if(e.key==="ArrowRight") openLb(lbIdx+1);
  });

  /* Clic sur les cellules de la galerie principale */
  var cells = document.querySelectorAll(".gallery-grid .cell");
  cells.forEach(function(cell){
    var src = cell.querySelector("img").getAttribute("src").replace("-800.webp","-1600.webp");
    var i = Math.max(0, PHOTOS.findIndex(function(p){ return p.src === src; }));
    cell.style.cursor = "pointer";
    cell.addEventListener("click", function(){ openLb(i); });
    cell.addEventListener("keydown", function(e){ if(e.key==="Enter" || e.key===" "){ e.preventDefault(); openLb(i); } });
  });

  /* Protection légère des images */
  document.addEventListener("contextmenu", function(e){
    if(e.target.tagName==="IMG") e.preventDefault();
  });

  /* Footer & init */
  document.getElementById("footerYear").textContent = new Date().getFullYear();

  // Barre sticky mobile : apparaît après le hero, disparaît quand on est sur #reserver
  var mobileBar = document.getElementById("mobileBar");
  function checkMobileBar(){
    if(window.innerWidth > 600){ mobileBar.style.display="none"; return; }
    var hero = document.querySelector(".hero");
    var reserver = document.getElementById("reserver");
    if(!hero || !reserver) return;
    var heroBottom = hero.getBoundingClientRect().bottom;
    var reserverTop = reserver.getBoundingClientRect().top;
    mobileBar.style.display = (heroBottom < 0 && reserverTop > window.innerHeight) ? "block" : "none";
  }
  window.addEventListener("scroll", checkMobileBar, {passive:true});
  window.addEventListener("resize", checkMobileBar, {passive:true});
  checkMobileBar();
  renderCal();
  updateSummary();

  /* ====== Choix d'un week-end dans la liste (weekends.js) ou par un lien ?weekend=AAAA-MM-JJ ====== */
  function allerA(id){
    if(location.hash === "#"+id) document.getElementById(id).scrollIntoView(); else location.hash = id;
    document.getElementById(id).focus({ preventScroll: true });
  }
  document.addEventListener("click", function(e){
    var a = e.target.closest("a[data-weekend]");
    if(!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    var w = weekendDu(a.getAttribute("data-weekend"));
    if(!w) return;
    e.preventDefault();
    choisirWeekend(w);
    allerA("demande");
  });
  var demande = new URLSearchParams(location.search).get("weekend");
  function ouvrirDemande(){
    if(!demande || !WEEKENDS) return;
    var w = WEEKENDS.filter(function(x){ return x.debut === demande; })[0];
    demande = null;
    if(w) choisirWeekend(w); else showMsg(T.wep, false);
    // La liste vient de changer la hauteur de la page : on se replace sur le formulaire
    if(location.hash === "#demande") document.getElementById("demande").scrollIntoView({ behavior: "instant" });
  }

  /* ====== Dates occupées sur Airbnb et Abritel ====== */
  function chargerDates(){
    fetch("/api/calendrier").then(function(r){ if(!r.ok) throw 0; return r.json(); }).then(function(d){
      PERIODES = d.periodes; TARIFS = d.tarifs;
      WEEKENDS = d.etat === "complet" && d.weekends ? d.weekends : null;
      if(start && (end ? rangeHasBlocked(start, end) : isBlocked(start))){ start = end = null; }
      renderCal(); updateSummary();
      annoncer(d); ouvrirDemande();
    }).catch(function(){ annoncer(null); /* le calendrier reste indicatif, le serveur revérifie à l'envoi */ });
  }
  function annoncer(d){ document.dispatchEvent(new CustomEvent("calendrier:lu", { detail: d })); }
  document.addEventListener("calendrier:relire", chargerDates);
  chargerDates();

})();
