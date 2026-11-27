const listePalmares = document.querySelector("#palmares");

listePalmares.innerHTML = palmares.map((gagnant) => gagnant.carte()).join("");