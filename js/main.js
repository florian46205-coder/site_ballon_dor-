const liste = document.querySelector("#programme");
const recherche = document.querySelector("#recherche");
const compteur = document.querySelector("#compteur");

// Les deux choix du visiteur, retenus en mémoire
let jourChoisi = "tout";
let motCherche = "";

function afficher(evenements) {
  liste.innerHTML = evenements.map((ev) => ev.carte()).join("");

  if (evenements.length === 0) {
    compteur.textContent = "Aucun événement ne correspond à ta recherche.";
  } else if (evenements.length === 1) {
    compteur.textContent = "1 événement";
  } else {
    compteur.textContent = evenements.length + " événements";
  }
}

function mettreAJour() {
  // 1. On part de tout le programme
  let resultat = programme;

  // 2. Filtre par jour (si un jour précis est sélectionné)
  if (jourChoisi !== "tout") {
    resultat = resultat.filter((ev) => ev.jour === jourChoisi);
  }

  // 3. Filtre par mot tapé (en minuscules des deux côtés)
  resultat = resultat.filter((ev) =>
    ev.titre.toLowerCase().includes(motCherche)
  );

  // 4. On affiche ce qu'il reste
  afficher(resultat);
}

function activer(bouton) {
  document.querySelectorAll(".filtres button").forEach((b) => {
    b.classList.remove("actif");
    b.setAttribute("aria-pressed", "false");
  });
  bouton.classList.add("actif");
  bouton.setAttribute("aria-pressed", "true");
}

// Écouteur sur la barre de recherche (à chaque lettre tapée ou effacée)
recherche.addEventListener("input", () => {
  motCherche = recherche.value.toLowerCase();
  mettreAJour();
});

// Écouteurs sur les boutons de jours
const tout = document.querySelector("#tout");
const vendredi = document.querySelector("#vendredi");
const samedi = document.querySelector("#samedi");
const dimanche = document.querySelector("#dimanche");

tout.addEventListener("click", () => {
  activer(tout);
  jourChoisi = "tout";
  mettreAJour();
});

vendredi.addEventListener("click", () => {
  activer(vendredi);
  jourChoisi = "vendredi";
  mettreAJour();
});

samedi.addEventListener("click", () => {
  activer(samedi);
  jourChoisi = "samedi";
  mettreAJour();
});

dimanche.addEventListener("click", () => {
  activer(dimanche);
  jourChoisi = "dimanche";
  mettreAJour();
});

// Affichage initial au chargement
mettreAJour();