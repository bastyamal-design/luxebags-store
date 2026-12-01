let panier = JSON.parse(localStorage.getItem("monPanier")) || [];
document.getElementById("nb-panier").innerText = panier.length;

function toggleReponse(id) {
    let elem = document.getElementById(id);
    if (elem.style.display === "block") {
        elem.style.display = "none";
    } else {
        elem.style.display = "block";
    }
}