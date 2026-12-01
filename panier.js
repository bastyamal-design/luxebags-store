function afficherPanier() {
    let panier = JSON.parse(localStorage.getItem("monPanier")) || [];
    document.getElementById("nb-panier").innerText = panier.length;
    let zone = document.getElementById("contenu-panier");
    let total = 0;

    if (panier.length === 0) {
        zone.innerHTML = "<p>Votre panier est vide. <a href='catalogue.html'>Découvrir nos sacs</a></p>";
        document.getElementById("zone-total").style.display = "none";
        return;
    }

    document.getElementById("zone-total").style.display = "block";
    zone.innerHTML = "";

    for (let i = 0; i < panier.length; i++) {
        let item = panier[i];
        total += item.prix;
        zone.innerHTML += `
            <div class="article">
                <img src="${item.img}" alt="${item.nom}">
                <div class="article-info">
                    <h3>${item.marque} - ${item.nom}</h3>
                    <p>Taille : ${item.taille} | Couleur : ${item.couleur}</p>
                    <strong>${item.prix} DT</strong>
                </div>
                <button class="btn-suppr" onclick="supprimerArticle(${i})">Supprimer</button>
            </div>
        `;
    }

    document.getElementById("prix-total").innerText = total;
}

function supprimerArticle(index) {
    let panier = JSON.parse(localStorage.getItem("monPanier")) || [];
    panier.splice(index, 1);
    localStorage.setItem("monPanier", JSON.stringify(panier));
    afficherPanier();
}

function viderPanier() {
    localStorage.removeItem("monPanier");
    afficherPanier();
}

function validerCommande() {
    alert("Félicitations ! Votre commande a été enregistrée avec succès.");
    viderPanier();
}

afficherPanier();