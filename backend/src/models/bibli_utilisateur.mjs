
// =====================================================================
 // models/bibli_utilisateur.mjs - acces aux donnees des utilisateurs
 //
 // Ne connait PAS HTTP : ni req, ni res, ni code de statut. Chaque
 //fonction appelle bibli.utilisateur_api et retourne le document
 // JSON:API qu'elle produit. Les cas d'erreur sont lances (throw)
 // par appelerTapi().
 // ===================================================================== */

import { appelerTapi } from "../lib/tapi.mjs";

/**
 * Recupere un utilisateur par son ID, ou tous les utilisateurs si l'ID est absent.
 * @param {number} [idutilisateur]
 */
export function getUtilisateur(idutilisateur) {
  return appelerTapi(
    `BEGIN :reto := bibli.utilisateur_api.retourner_utilisateur(:idutilisateur); END;`,
    { idutilisateur: idutilisateur ?? null }
  );
}

/**
 * Insere un nouvel utilisateur.
 * @param {Object} utilisateur - { NOMUTILISATEUR, MOTDEPASSE }
 */
export function insertCours(utilisateur) {
  return appelerTapi(
    `BEGIN
       :reto := bibli.utilisateur_api.ajouter_utilisateur(:nomutilisateur, :motdepasse, :test);
     END;`,
    {
      nomutilisateur: utilisateur.NOMUTILISATEUR,
      motdepasse: utilisateur.MOTDEPASSE,
      test: "N",
    },
    { commit: true }
  );
}

/**
 * Met a jour un utilisateur.
 * @param {number} idutilisateur
 * @param {Object} utilisateur - { NOMUTILISATEUR, MOTDEPASSE }
 */
export function updateUtilisateur(idutilisateur, utilisateur) {
  return appelerTapi(
    `BEGIN
       :reto := bibli.utilisateur_api.modifier_utilisateur(:idutilisateur, :nomutilisateur, :motdepasse, :test);
     END;`,
    {
      idutilisateur: idutilisateur,
      nomutilisateur: utilisateur.NOMUTILISATEUR ?? null,
      motdepasse: utilisateur.MOTDEPASSE ?? null,
      test: "N",
    },
    { commit: true }
  );
}

/**
 * Supprime un utilisateur.
 * @param {number} idutilisateur
 */
export function deleteUtilisateur(idutilisateur) {
  return appelerTapi(
    `BEGIN :reto := bibli.utilisateur_api.supprimer_utilisateur(:idutilisateur, :test); END;`,
    { idutilisateur: idutilisateur, test: "N" },
    { commit: true }
  );
}