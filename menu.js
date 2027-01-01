// Ouvre et ferme le menu de navigation sur petit écran.
(() => {
  const nav = document.querySelector("nav");
  const bouton = nav.querySelector(".menu-bouton");
  const basculer = ouvert => bouton.setAttribute("aria-expanded", ouvert);
   const numeroWhatsApp = "242XXXXXXXXX";
  nav.classList.add("repliable");
  bouton.onclick = () => basculer(bouton.getAttribute("aria-expanded") !== "true");
  nav.addEventListener("keydown", e => {
    if (e.key === "Escape" && bouton.getAttribute("aria-expanded") === "true") {
      basculer(false);
      bouton.focus();
    }
  });
})();
