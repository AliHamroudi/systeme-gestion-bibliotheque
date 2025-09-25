// Tableau pour stocker les livres en mémoire
let livres = [];

// Fonction pour afficher les livres dans la page
function afficherLivres() {
    const liste = document.getElementById('listeLivres');
    liste.innerHTML = ''; // Réinitialiser la liste

    livres.forEach((livre, index) => {
        const li = document.createElement('li');
        li.textContent = `${livre.titre} par ${livre.auteur} (Quantité: ${livre.quantite})`;

        const btnSupprimer = document.createElement('button');
        btnSupprimer.textContent = 'Supprimer';
        btnSupprimer.onclick = () => supprimerLivre(index);

        li.appendChild(btnSupprimer);
        liste.appendChild(li);
    });
}

// Fonction pour ajouter un livre depuis les inputs HTML
function ajouterLivreDepuisForm() {
    const titre = document.getElementById('titre').value;
    const auteur = document.getElementById('auteur').value;
    const quantite = parseInt(document.getElementById('quantite').value);

    if (!titre || !auteur || isNaN(quantite) || quantite < 0) {
        alert("Erreur : titre, auteur et quantité valides sont obligatoires.");
        return;
    }

    livres.push({ titre: titre, auteur: auteur, quantite: quantite });
    afficherLivres();
    document.getElementById('titre').value = '';
    document.getElementById('auteur').value = '';
    document.getElementById('quantite').value = '';
}

// Fonction pour supprimer un livre
function supprimerLivre(index) {
    if (index >= 0 && index < livres.length) {
        livres.splice(index, 1);
        afficherLivres();
    }
}


// Tableau pour stocker les utilisateurs
let utilisateurs = [];

// Fonction pour afficher les utilisateurs dans la page
function afficherUtilisateurs() {
    const liste = document.getElementById('listeUtilisateurs');
    liste.innerHTML = '';

    utilisateurs.forEach((u, index) => {
        const li = document.createElement('li');
        li.textContent = `${u.prenom} ${u.nom} - ${u.email}`;

        const btnSupprimer = document.createElement('button');
        btnSupprimer.textContent = 'Supprimer';
        btnSupprimer.onclick = () => supprimerUtilisateur(u.email);

        li.appendChild(btnSupprimer);
        liste.appendChild(li);
    });
}

// Fonction pour ajouter un utilisateur depuis le formulaire HTML
function ajouterUtilisateurDepuisForm() {
    const prenom = document.getElementById('prenom').value;
    const nom = document.getElementById('nom').value;
    const email = document.getElementById('email').value;

    if (!prenom || !nom || !email) {
        alert("Erreur : prénom, nom et email sont obligatoires.");
        return;
    }

    utilisateurs.push({ prenom, nom, email });
    afficherUtilisateurs();
    document.getElementById('prenom').value = '';
    document.getElementById('nom').value = '';
    document.getElementById('email').value = '';
}

// Fonction pour supprimer un utilisateur
function supprimerUtilisateur(email) {
    const index = utilisateurs.findIndex(u => u.email === email);
    if (index !== -1) {
        utilisateurs.splice(index, 1);
        afficherUtilisateurs();
    }
}



// Tableau pour stocker les emprunts
let emprunts = [];

// Fonction pour afficher les emprunts actifs dans la page
function afficherEmprunts() {
    const liste = document.getElementById('listeEmprunts');
    liste.innerHTML = '';

    const actifs = emprunts.filter(e => e.statut === "en cours");
    actifs.forEach(e => {
        const li = document.createElement('li');
        li.textContent = `Utilisateur : ${e.utilisateur} - Livre : ${e.livre}`;
        liste.appendChild(li);
    });
}

// Fonction pour emprunter un livre depuis le formulaire HTML
function emprunterLivreDepuisForm() {
    const email = document.getElementById('emailUtilisateur').value;
    const titre = document.getElementById('titreLivre').value;

    const utilisateur = utilisateurs.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!utilisateur) { alert("Utilisateur non trouvé !"); return; }

    const livre = livres.find(l => l.titre.toLowerCase() === titre.toLowerCase());
    if (!livre) { alert("Livre non trouvé !"); return; }
    if (livre.quantite <= 0) { alert("Livre indisponible !"); return; }

    const dejaEmprunte = emprunts.find(e => e.utilisateur.toLowerCase() === email.toLowerCase() && e.livre.toLowerCase() === titre.toLowerCase() && e.statut === "en cours");
    if (dejaEmprunte) { alert("Ce livre a déjà été emprunté par cet utilisateur !"); return; }

    emprunts.push({ utilisateur: utilisateur.email, livre: livre.titre, statut: "en cours" });
    livre.quantite--;
    afficherLivres();
    afficherEmprunts();

    document.getElementById('emailUtilisateur').value = '';
    document.getElementById('titreLivre').value = '';
}

// Fonction pour retourner un livre depuis le formulaire HTML
function retournerLivreDepuisForm() {
    const email = document.getElementById('emailUtilisateurRetour').value;
    const titre = document.getElementById('titreLivreRetour').value;

    const emprunt = emprunts.find(e => e.utilisateur.toLowerCase() === email.toLowerCase() && e.livre.toLowerCase() === titre.toLowerCase() && e.statut === "en cours");
    if (!emprunt) { alert("Aucun emprunt trouvé pour cet utilisateur et ce livre !"); return; }

    emprunt.statut = "retourné";

    const livre = livres.find(l => l.titre.toLowerCase() === titre.toLowerCase());
    if (livre) livre.quantite++;

    afficherLivres();
    afficherEmprunts();

    document.getElementById('emailUtilisateurRetour').value = '';
    document.getElementById('titreLivreRetour').value = '';
}
