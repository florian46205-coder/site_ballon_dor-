const liste = document.querySelector("#programme");

function afficher(evenements) {
  liste.innerHTML = evenements.map((ev) => ev.carte()).join("");
}

function activer(bouton) {
  document.querySelectorAll(".filtres button").forEach((b) => {
    b.classList.remove("actif");
    b.setAttribute("aria-pressed", "false");
  });
  bouton.classList.add("actif");
  bouton.setAttribute("aria-pressed", "true");
}

const tout = document.querySelector("#tout");
const vendredi = document.querySelector("#vendredi");
const samedi = document.querySelector("#samedi");
const dimanche = document.querySelector("#dimanche");

tout.addEventListener("click", () => {
  activer(tout);
  afficher(programme);
});

vendredi.addEventListener("click", () => {
  activer(vendredi);
  afficher(programme.filter((ev) => ev.jour === "vendredi"));
});

samedi.addEventListener("click", () => {
  activer(samedi);
  afficher(programme.filter((ev) => ev.jour === "samedi"));
});

dimanche.addEventListener("click", () => {
  activer(dimanche);
  afficher(programme.filter((ev) => ev.jour === "dimanche"));
});

// Affichage initial au chargement de la page
afficher(programme);