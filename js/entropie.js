/* Version : 1.0 */
/* Page Entropie : bouton pause de chaque figure, figures arrêtées hors de l'écran,
   et image fixe au départ si l'appareil demande moins d'animations. */
(function () {
  "use strict";
  var calme = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll(".page-entropie .fig").forEach(function (fig) {
    var svg = fig.querySelector("svg");
    if (!svg || !svg.pauseAnimations) return;
    var pause = calme, vue = true;
    var bouton = document.createElement("button");
    bouton.type = "button";
    bouton.className = "fig-pause";

    function regler() {
      if (pause || !vue) svg.pauseAnimations(); else svg.unpauseAnimations();
      bouton.textContent = pause ? "Lecture" : "Pause";
    }
    bouton.addEventListener("click", function () { pause = !pause; regler(); });
    fig.appendChild(bouton);
    if (calme) svg.setCurrentTime(parseFloat(svg.dataset.fige) || 0);
    regler();
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) { vue = e[e.length - 1].isIntersecting; regler(); }).observe(fig);
    }
  });
})();
