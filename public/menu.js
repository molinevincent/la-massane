// Menu du haut, sur toutes les pages : ouverture et fermeture sur mobile
(function(){
  var bouton = document.getElementById("menuBtn"), menu = document.getElementById("menu");
  function ouvrir(oui){
    menu.classList.toggle("ouvert", oui);
    bouton.setAttribute("aria-expanded", String(oui));
  }
  bouton.addEventListener("click", function(){ ouvrir(!menu.classList.contains("ouvert")); });
  menu.addEventListener("click", function(e){ if(e.target.closest("a")) ouvrir(false); });
  document.addEventListener("click", function(e){ if(!e.target.closest(".entete")) ouvrir(false); });
  document.addEventListener("keydown", function(e){
    if(e.key === "Escape" && menu.classList.contains("ouvert")){ ouvrir(false); bouton.focus(); }
  });
  // Retour arrière depuis une autre page : le menu ne doit pas rester ouvert
  window.addEventListener("pageshow", function(){ ouvrir(false); });
})();
