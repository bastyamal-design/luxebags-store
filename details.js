const baseSacs = [
    { id: 1, marque: "Chanel", nom: "Classic Flap Bag", prix: 4500, format: "Moyen", img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500" },
    { id: 2, marque: "Dior", nom: "Lady Dior", prix: 4200, format: "Petit & Grand", img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500" },
    { id: 3, marque: "Prada", nom: "Galleria Saffiano", prix: 3100, format: "Grand Format", img: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=500" },
    { id: 4, marque: "Chanel", nom: "Boy Chanel", prix: 4800, format: "Petit Format", img: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=500" },
    { id: 5, marque: "YSL", nom: "Loulou Matelassé", prix: 2900, format: "Moyen", img: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=500" },
    { id: 6, marque: "Gucci", nom: "GG Marmont", prix: 2750, format: "Petit Format", img: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500" },
    { id: 7, marque: "Louis Vuitton", nom: "Neverfull MM", prix: 3300, format: "Très Grand (Cabas)", img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500" },
    { id: 8, marque: "Dior", nom: "Saddle Bag", prix: 3900, format: "Petit Format", img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500" },
    { id: 9, marque: "YSL", nom: "Kate Chain Bag", prix: 2600, format: "Mini / Soirée", img: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=500" },
    { id: 10, marque: "Gucci", nom: "Dionysus Mini", prix: 3050, format: "Petit Format", img: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=500" }
];

const params = new URLSearchParams(window.location.search);
const idSac = parseInt(params.get("id")) || 1;
let sacActuel = baseSacs.find(s => s.id === idSac) || baseSacs[0];

let prixFinal = sacActuel.prix;
let tailleChoisie = "Moyen";
let couleurChoisie = "Noir Classique";

document.getElementById("sac-marque").innerText = sacActuel.marque;
document.getElementById("sac-nom").innerText = sacActuel.nom;
document.getElementById("sac-img").src = sacActuel.img;
document.getElementById("sac-prix").innerText = prixFinal + " DT";

function majCompteur() {
    let panier = JSON.parse(localStorage.getItem("monPanier")) || [];
    document.getElementById("nb-panier").innerText = panier.length;
}

function changerTaille(taille, diff, btn) {
    tailleChoisie = taille;
    prixFinal = sacActuel.prix + diff;
    document.getElementById("sac-prix").innerText = prixFinal + " DT";

    // Effet visuel : agrandir ou réduire légèrement l'image selon la taille
    let img = document.getElementById("sac-img");
    if (taille.includes("Petit")) img.style.transform = "scale(0.9)";
    else if (taille.includes("Grand")) img.style.transform = "scale(1.08)";
    else img.style.transform = "scale(1)";

    document.querySelectorAll(".btn-taille").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
}

function changerCouleur(nom, hex) {
    couleurChoisie = nom;
    document.getElementById("nom-couleur").innerText = nom;
    document.getElementById("cadre-img").style.borderColor = hex;
}

function ajouterAuPanier() {
    let panier = JSON.parse(localStorage.getItem("monPanier")) || [];
    panier.push({
        nom: sacActuel.nom,
        marque: sacActuel.marque,
        prix: prixFinal,
        taille: tailleChoisie,
        couleur: couleurChoisie,
        img: sacActuel.img
    });
    localStorage.setItem("monPanier", JSON.stringify(panier));
    majCompteur();
    alert("Ajouté au panier : " + sacActuel.nom + " (" + tailleChoisie + ", " + couleurChoisie + ")");
}

// Afficher 4 autres sacs (kbar w sghar) louta
const zoneAutres = document.getElementById("autres-sacs");
let autres = baseSacs.filter(s => s.id !== sacActuel.id).slice(0, 4);
autres.forEach(s => {
    zoneAutres.innerHTML += `
        <div class="mini-card">
            <img src="${s.img}" alt="${s.nom}">
            <h4>${s.nom}</h4>
            <span>${s.format} • ${s.prix} DT</span>
            <a href="details.html?id=${s.id}">Voir ce sac</a>
        </div>
    `;
});

majCompteur();