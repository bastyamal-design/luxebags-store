window.onload = function() {
    // Afficher le nombre d'articles dans le panier
    let panier = JSON.parse(localStorage.getItem("monPanier")) || [];
    document.getElementById("nb-panier").innerText = panier.length;

    // Salutation selon l'heure
    let heure = new Date().getHours();
    let titre = document.getElementById("titre-accueil");
    if (heure < 12) titre.innerText = "Bonjour ! L'Élégance à Votre Bras";
    else if (heure < 18) titre.innerText = "Bon Après-midi ! Découvrez le Luxe";
    else titre.innerText = "Bonsoir ! Sublimez Votre Soirée";
};