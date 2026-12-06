// =====================================================================
// models/bibli_membres.mjs - GABARIT : acces aux donnees des membres
//
//
// EQUIPES : votre TAPI est dans le schema de votre equipe. Qualifiez
// chaque appel par ce schema, par exemple :
//  BEGIN :reto := bibli.membre_tapi.get_membre(:id_membre); END;
// Les noms de liaison (:marque) sont libres : l'appel est positionnel.
//
// Comme models/cours.mjs, ce fichier ne connait PAS HTTP.
// =====================================================================

import { appelerTapi } from "../lib/tapi.mjs";

/**
 * Recupere un membre par son ID, ou tous les membres si l'ID est absent.
 * @param {number} [idMembre] - undefined pour GET /api/bibli/membres
 */
export function getMembres(idMembre) {
  return appelerTapi(
    `BEGIN :reto := bibli.membre_api.get_membre(:id_membre); END;`,
    { id_membre: idMembre ?? null }
  );
}

/**
 * Insere un nouveau membre.
 * @param {Object} membre - { NOM, PRENOM, NUMEROTELEPHONE,
 * ADRESSECOURRIEL, DATEABONNEMENT, STATUS_IDSTATUS, ADRESSE_IDADRESSE }
 */
export function insertMembre(membre) {
  return appelerTapi(
    `BEGIN
       :reto := bibli.membre_api.ins_membre(
         :nom,
         :prenom,
         :numero_telephone,
         :adresse_courriel,
         TO_DATE(:date_abonnement, 'YYYY-MM-DD'),
         :status_idstatus,
         :adresse_idadresse,
         :test
       );
     END;`,
    {
      nom: membre.NOM ?? null,
      prenom: membre.PRENOM ?? null,
      numero_telephone: membre.NUMEROTELEPHONE ?? null,
      adresse_courriel: membre.ADRESSECOURRIEL ?? null,
      date_abonnement: membre.DATEABONNEMENT ?? null,
      status_idstatus: membre.STATUS_IDSTATUS ?? null,
      adresse_idadresse: membre.ADRESSE_IDADRESSE ?? null,
      test: "N",
    },
    { commit: true }
  );
}

/**
 * Met a jour un membre.
 * @param {number} idMembre - ID du membre a modifier
 * @param {Object} membre - { NOM, PRENOM, NUMEROTELEPHONE,
 * ADRESSECOURRIEL, DATEABONNEMENT, STATUS_IDSTATUS, ADRESSE_IDADRESSE }
 */
export function updateMembre(idMembre, membre) {
  return appelerTapi(
    `BEGIN
       :reto := bibli.membre_api.upd_membre(
         :id_membre,
         :nom,
         :prenom,
         :numero_telephone,
         :adresse_courriel,
         TO_DATE(:date_abonnement, 'YYYY-MM-DD'),
         :status_idstatus,
         :adresse_idadresse,
         :test
       );
     END;`,
    {
      id_membre: idMembre,
      nom: membre.NOM ?? null,
      prenom: membre.PRENOM ?? null,
      numero_telephone: membre.NUMEROTELEPHONE ?? null,
      adresse_courriel: membre.ADRESSECOURRIEL ?? null,
      date_abonnement: membre.DATEABONNEMENT ?? null,
      status_idstatus: membre.STATUS_IDSTATUS ?? null,
      adresse_idadresse: membre.ADRESSE_IDADRESSE ?? null,
      test: "N",
    },
    { commit: true }
  );
}

/**
 * Supprime un membre.
 * @param {number} idMembre - ID du membre a supprimer
 */
export function deleteMembre(idMembre) {
  return appelerTapi(
    `BEGIN :reto := bibli.membre_api.del_membre(:id_membre, :test); END;`,
    { id_membre: idMembre, test: "N" },
    { commit: true }
  );
}