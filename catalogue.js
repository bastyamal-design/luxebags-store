const sacs = [
    { id: 1, marque: "Chanel", nom: "Classic Flap Bag", prix: 4500, img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500" },
    { id: 2, marque: "Dior", nom: "Lady Dior", prix: 4200, img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500" },
    { id: 3, marque: "Prada", nom: "Galleria Saffiano", prix: 3100, img: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=500" },
    { id: 4, marque: "Chanel", nom: "Boy Chanel", prix: 4800, img: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=500" },
    { id: 5, marque: "YSL", nom: "Loulou Matelassé", prix: 2900, img: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=500" },
    { id: 6, marque: "Gucci", nom: "GG Marmont", prix: 2750, img: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500" },
    { id: 7, marque: "Louis Vuitton", nom: "Neverfull MM", prix: 3300, img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500" },
    { id: 8, marque: "Dior", nom: "Saddle Bag", prix: 3900, img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500" },
    { id: 9, marque: "YSL", nom: "Kate Chain Bag", prix: 2600, img: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=500" },
    { id: 10, marque: "Gucci", nom: "Dionysus Mini", prix: 3050, img: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=500" }
];

function majCompteurPanier() {
    let panier = JSON.parse(localStorage.getItem("monPanier")) || [];
    document.getElementById("nb-panier").innerText = panier.length;
}

function afficherSacs(liste) {
    const container = document.getElementById("liste-sacs");
    container.innerHTML = "";

    for (let i = 0; i < liste.length; i++) {
        let sac = liste[i];
        container.innerHTML += `
            <div class="card">
                <img src="${sac.img}" alt="${sac.nom}">
                <div class="marque">${sac.marque}</div>
                <h3>${sac.nom}</h3>
                <div class="prix">${sac.prix} DT</div>
                <div class="actions">
                    <a href="details.html?id=${sac.id}" class="btn-voir">Voir plus</a>
                    <button class="btn-ajout" onclick="ajouterRapide(${sac.id})">+ Panier</button>
                </div>
            </div>
        `;
    }
}

function filtrer(marque) {
    if (marque === "all") afficherSacs(sacs);
    else afficherSacs(sacs.filter(s => s.marque === marque));
}

function rechercherSac() {
    let mot = document.getElementById("recherche").value.toLowerCase();
    let res = sacs.filter(s => s.nom.toLowerCase().includes(mot) || s.marque.toLowerCase().includes(mot));
    afficherSacs(res);
}

function ajouterRapide(id) {
    let sac = sacs.find(s => s.id === id);
    let panier = JSON.parse(localStorage.getItem("monPanier")) || [];
    panier.push({
        nom: sac.nom,
        marque: sac.marque,
        prix: sac.prix,
        taille: "Moyen",
        couleur: "Noir",
        img: sac.img
    });
    localStorage.setItem("monPanier", JSON.stringify(panier));
    majCompteurPanier();
    alert(sac.nom + " ajouté au panier !");
}

majCompteurPanier();
afficherSacs(sacs);