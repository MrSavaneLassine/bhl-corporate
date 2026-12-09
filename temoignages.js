/* Témoignages de BHL Corporate : ce fichier alimente la section « Témoignages » du site.

   Pour en ajouter un : copie un bloc { ... } ci-dessous, sépare les blocs par une virgule,
   et dépose l'image éventuelle dans un dossier « temoignages/ » à côté de index.html.

   Champs :
   - filiale  : "education" ou "fashion" (ou "investment")
   - nom      : prénom + initiale (ex. "Aminata D.") ou "Anonyme"
   - contexte : ex. "Accompagnée par RESAM" ou "Cliente LEGACY"
   - texte    : citation courte (facultatif si tu mets une image)
   - image    : chemin de la capture, ex. "temoignages/capture-01.jpg" (facultatif)
   - alt      : description de l'image pour l'accessibilité (facultatif)

   Avant de publier : accord écrit de la personne, noms, numéros et photos de profil
   masqués dans les captures, retours authentiques et non modifiés. */
window.TEMOIGNAGES = [
  // Exemple à décommenter puis remplacer par un vrai témoignage :
  // { filiale: "education", nom: "Prénom N.", contexte: "Accompagné(e) par RESAM", texte: "Votre citation ici.", image: "temoignages/capture-01.jpg", alt: "Message de remerciement" },
     { filiale: "BHL Education", nom: "Khalil CONDE", contexte: "Accompagné par RESAM", image: "temoignages/temoignage_Khalil_Conde.jpeg", alt: "Message de remerciement" },
     { filiale: "BHL Education", nom: "Youssef MASSAN", contexte: "Accompagné par RESAM", image: "temoignages/temoignage_Youssef_Massan.jpeg", alt: "Message de remerciement" },

];
