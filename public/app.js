(function(){
  /* ======================================================
     TARIFS — modifie ces valeurs
     ====================================================== */
  var SEASON = [];
  var PRICE_DEFAULT = 290;   // tarif unique toutes saisons
  var CLEANING      = 250;    // frais de ménage
  var MIN_NIGHTS    = 2;

  /* DATES INDISPONIBLES : lues automatiquement sur Airbnb et Abritel (api/calendrier.js).
     Chaque période va de la nuit d'arrivée au jour de départ, qui reste libre. */
  var PERIODES = [];

  /* ====== Calendrier ====== */
  var today = new Date(); today.setHours(0,0,0,0);
  var view  = new Date(today.getFullYear(), today.getMonth(), 1);
  var MONTHS = ["Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"];
  var MONTHS_SHORT = ["jan.","fév.","mars","avr.","mai","juin","juil.","août","sept.","oct.","nov.","déc."];
  var start = null, end = null;

  function iso(d){ return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate()); }
  function pad(n){ return String(n).padStart(2,"0"); }
  function isBlocked(d){ var k = iso(d); return PERIODES.some(function(p){ return k >= p.debut && k < p.fin; }); }

  function priceOf(d){
    var k = iso(d);
    for(var i=0; i<SEASON.length; i++){
      if(k >= SEASON[i].from && k <= SEASON[i].to) return SEASON[i].price;
    }
    return PRICE_DEFAULT;
  }

  function fmtDate(d){
    return d.getDate()+" "+MONTHS_SHORT[d.getMonth()]+" "+d.getFullYear();
  }

  // Une nuit est-elle occupée entre l'arrivée a et le départ b ?
  function rangeHasBlocked(a, b){
    var k1 = iso(a), k2 = iso(b);
    return PERIODES.some(function(p){ return k1 < p.fin && k2 > p.debut; });
  }

  function renderCal(){
    document.getElementById("monthLabel").textContent = MONTHS[view.getMonth()]+" "+view.getFullYear();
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
        (isEdge   ? " edge"    : "");
      btn.innerHTML = "<span>"+d+"</span><small>"+priceOf(date)+"€</small>";
      btn.disabled = blocked;
      btn.setAttribute("aria-label", d+" "+MONTHS[view.getMonth()].toLowerCase()+" "+view.getFullYear()+(blocked ? ", indisponible" : ", "+priceOf(date)+" € la nuit"));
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

  function updateSummary(){
    var emptyEl = document.getElementById("summaryEmpty");
    var fullEl  = document.getElementById("summaryFull");
    if(!start || !end){
      emptyEl.style.display = "block";
      fullEl.style.display  = "none";
      document.getElementById("fCheckin").value  = "";
      document.getElementById("fCheckout").value = "";
      return;
    }
    var nights=0, sub=0, c=new Date(start);
    while(c < end){ sub += priceOf(c); nights++; c.setDate(c.getDate()+1); }

    // Taxe de séjour Calvados 2026 — Terre d'Auge
    // prixParPersonneParNuit = prixHT / nbNuits / nbOccupants
    // taxeBase = prixParPersonneParNuit * 5% (plafonné à 4,80€)
    // taxeParAdulteParNuit = taxeBase * 1.10 (TAD Calvados)
    // taxeTotale = taxeParAdulteParNuit * nbAdultes * nbNuits
    var adultsEl   = document.getElementById("fAdults");
    var childrenEl = document.getElementById("fChildren");
    var adults   = adultsEl   ? (parseInt(adultsEl.value,   10) || 0) : 0;
    var children = childrenEl ? (parseInt(childrenEl.value, 10) || 0) : 0;
    var PLAFOND_TAXE = 4.80;
    var totalOccupants = adults + children;
    var taxe = 0;
    if(adults > 0 && nights > 0 && totalOccupants > 0){
      var prixParPersNuit = sub / nights / totalOccupants;
      var taxeBase = prixParPersNuit * 0.05;
      if(taxeBase > PLAFOND_TAXE) taxeBase = PLAFOND_TAXE;
      var taxeParAdulteParNuit = taxeBase * 1.10;
      taxe = Math.round(taxeParAdulteParNuit * adults * nights * 100) / 100;
    }

    emptyEl.style.display = "none";
    fullEl.style.display  = "block";
    document.getElementById("rangeLabel").textContent  = fmtDate(start)+" → "+fmtDate(end);
    document.getElementById("nightsLabel").textContent = nights+" nuit"+(nights>1?"s":"");
    document.getElementById("subLabel").textContent    = sub+" €";

    if(taxe > 0){
      document.getElementById("taxeRow").style.display = "";
      document.getElementById("taxeLabel").textContent = taxe.toFixed(2).replace(".", ",")+" €";
    } else {
      document.getElementById("taxeRow").style.display = "none";
    }
    document.getElementById("totalLabel").textContent  = (sub + CLEANING + taxe).toFixed(2).replace(".", ",")+" €";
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

  function showMsg(text, ok){
    msg.textContent  = text;
    msg.className    = "form-msg "+(ok ? "ok" : "err");
  }

  form.addEventListener("submit", async function(e){
    e.preventDefault();
    msg.className = "form-msg";

    if(!start || !end){
      showMsg("Sélectionnez d'abord vos dates dans le calendrier.", false); return;
    }
    var nights=0, c=new Date(start);
    while(c < end){ nights++; c.setDate(c.getDate()+1); }
    if(nights < MIN_NIGHTS){
      showMsg("Séjour minimum de "+MIN_NIGHTS+" nuits.", false); return;
    }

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
      elapsed:  Date.now() - loadTime
    };

    if(!payload.name || !payload.email){
      showMsg("Merci d'indiquer votre nom et votre email.", false); return;
    }
    if(Number(payload.adults) < 1){
      showMsg("Merci d'indiquer le nombre d'adultes.", false); return;
    }
    if(Number(payload.adults) + Number(payload.children) > 12){
      showMsg("La maison accueille 12 personnes au maximum.", false); return;
    }

    btn.disabled    = true;
    btn.textContent = "Envoi en cours…";

    try {
      var res = await fetch("/api/reserver", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      var data = await res.json();
      if(res.ok){
        showMsg("Demande envoyée ! Vous recevrez une réponse sous 24 h.", true);
        form.reset();
        start = end = null;
        renderCal(); updateSummary();
        btn.textContent = "Demande envoyée ✓";
      } else {
        if(res.status === 409) chargerDates();
        showMsg(data.error || "Une erreur est survenue. Veuillez réessayer.", false);
        btn.disabled = false; btn.textContent = "Envoyer ma demande";
      }
    } catch(err){
      showMsg("Connexion impossible. Vérifiez votre réseau et réessayez.", false);
      btn.disabled = false; btn.textContent = "Envoyer ma demande";
    }
  });

  /* ====== Lightbox galerie ====== */
  var PHOTOS = [
    { src: "/images/la-massane-longere-jardin-1600.webp", alt: "La Massane, longère normande à colombages, vue depuis le jardin" },
    { src: "/images/vallon-coucher-de-soleil-1600.webp", alt: "Vue sur le vallon et les pommiers au coucher du soleil" },
    { src: "/images/facade-longere-normande-1600.webp", alt: "Façade de La Massane vue depuis le jardin" },
    { src: "/images/plateau-fruits-de-mer-jardin-1600.webp", alt: "Plateau de fruits de mer servi dans le jardin" },
    { src: "/images/jardin-table-pique-nique-1600.webp", alt: "Table de pique-nique dans le jardin au coucher du soleil" },
    { src: "/images/chambre-lit-double-1600.webp", alt: "Chambre avec lit double" },
    { src: "/images/salle-a-manger-colombages-1600.webp", alt: "Salle à manger avec grande table en bois et colombages" },
    { src: "/images/cuisine-equipee-ilot-1600.webp", alt: "Cuisine équipée avec îlot central et poutres apparentes" },
    { src: "/images/cuisine-poutres-1600.webp", alt: "Cuisine, second angle" },
    { src: "/images/canape-vue-vallon-1600.webp", alt: "Canapé près d'une fenêtre avec vue dégagée" },
    { src: "/images/salon-colombages-1600.webp", alt: "Salon avec canapés et colombages" },
    { src: "/images/cheminee-ouverte-1600.webp", alt: "Cheminée ouverte en brique et pierre" },
    { src: "/images/coin-musique-1600.webp", alt: "Fauteuil et guitare devant une baie à colombages" },
  ];
  var lbIdx = 0;
  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");

  function openLb(idx){
    lbIdx = ((idx % PHOTOS.length) + PHOTOS.length) % PHOTOS.length;
    lbImg.src = PHOTOS[lbIdx].src;
    lbImg.alt = PHOTOS[lbIdx].alt;
    document.getElementById("lbCounter").textContent = (lbIdx+1)+" / "+PHOTOS.length;
    lb.classList.add("open");
    lb.focus();
  }
  function closeLb(){ lb.classList.remove("open"); }

  document.getElementById("lbClose").addEventListener("click", closeLb);
  document.getElementById("lbPrev").addEventListener("click", function(){ openLb(lbIdx-1); });
  document.getElementById("lbNext").addEventListener("click", function(){ openLb(lbIdx+1); });
  lb.addEventListener("click", function(e){ if(e.target===lb) closeLb(); });
  document.addEventListener("keydown", function(e){
    if(!lb.classList.contains("open")) return;
    if(e.key==="Escape") closeLb();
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

  /* ====== Dates occupées sur Airbnb et Abritel ====== */
  function chargerDates(){
    fetch("/api/calendrier").then(function(r){ if(!r.ok) throw 0; return r.json(); }).then(function(d){
      PERIODES = d.periodes;
      if(start && (end ? rangeHasBlocked(start, end) : isBlocked(start))){ start = end = null; }
      renderCal(); updateSummary();
    }).catch(function(){ /* le calendrier reste indicatif, le serveur revérifie à l'envoi */ });
  }
  chargerDates();

})();
