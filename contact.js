document.getElementById("contact-form").addEventListener("submit", function(event) {
    event.preventDefault(); // Empêche le rechargement de la page

    let nom = document.getElementById("nom").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();
    let resultat = document.getElementById("resultat");

    if (nom === "" || email === "" || message === "") {
        resultat.style.color = "red";
        resultat.innerText = "Veuillez remplir tous les champs !";
    } else {
        resultat.style.color = "green";
        resultat.innerText = "Merci " + nom + ", votre message a été envoyé avec succès !";
        document.getElementById("contact-form").reset();
    }
});