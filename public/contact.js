(function(){
  var TEXTES = {"fr": ["Merci de remplir les trois champs.", "Envoi en cours…", "Message envoyé. Merci, nous vous répondrons par email.", "Une erreur est survenue. Veuillez réessayer.", "Connexion impossible. Vérifiez votre réseau et réessayez."], "en": ["Please fill in all three fields.", "Sending…", "Message sent. Thank you, we will reply by email.", "Something went wrong. Please try again.", "No connection. Please check your network and try again."], "nl": ["Vul alle drie de velden in.", "Wordt verzonden…", "Bericht verzonden. Dank u wel, wij antwoorden per e-mail.", "Er ging iets mis. Probeer het opnieuw.", "Geen verbinding. Controleer uw netwerk en probeer het opnieuw."], "de": ["Bitte füllen Sie alle drei Felder aus.", "Wird gesendet…", "Nachricht gesendet. Vielen Dank, wir antworten per E-Mail.", "Es ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut.", "Keine Verbindung. Bitte prüfen Sie Ihr Netzwerk und versuchen Sie es erneut."]};
  var LANG = TEXTES[document.documentElement.lang] ? document.documentElement.lang : "fr", T = TEXTES[LANG];
  var debut = Date.now(), f = document.getElementById("contact"), etat = document.getElementById("etat"), b = f.querySelector("button");
  f.addEventListener("submit", async function(e){
    e.preventDefault();
    var d = Object.fromEntries(new FormData(f));
    if(!d.name.trim() || !d.email.trim() || !d.message.trim()){ etat.textContent = T[0]; return; }
    b.disabled = true; etat.textContent = T[1];
    try {
      var r = await fetch("/api/reserver", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.assign(d, { type: "question", lang: LANG, elapsed: Date.now() - debut })) });
      var j = await r.json();
      if(r.ok){ f.reset(); etat.textContent = T[2]; return; }
      etat.textContent = j.error || T[3];
    } catch(err){ etat.textContent = T[4]; }
    b.disabled = false;
  });
})();
