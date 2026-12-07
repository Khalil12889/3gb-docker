
import { appelerTapi } from "../lib/tapi.mjs";





export function getEmprunt(idEmprunt) {
  return appelerTapi(
    `BEGIN :reto := emprunt_api.retourner(:id_emprunt); END;`,
    // null : cours_tapi.get_cours retourne tous les cours
    { id_emprunt: idEmprunt ?? null }
  );
}




export function insertEmprunt(emprunt) {
  return appelerTapi(
    `BEGIN
       :reto := emprunt_api.ajouter(:membreId, :livreId, :utilisateurId, TO_DATE(:dateDebut, 'YYYY-MM-DD'), TO_DATE(:dateRetourPrevue, 'YYYY-MM-DD'), :test);
     END;`,
    {
      membreId: emprunt.MEMBRE_ID,
      livreId: emprunt.LIVRE_ID,
      utilisateurId: emprunt.UTILISATEUR_ID,
      dateDebut: emprunt.DATE_DEBUT,
      dateRetourPrevue: emprunt.DATE_RETOUR_PREVUE,
      test: "N",
    },
    { commit: true }
  );
}


export function updateEmprunt(idEmprunt, emprunt) {
  return appelerTapi(
    `BEGIN
       :reto := emprunt_api.modifier(:id_Emprunt, :idNouvMembre, :idNouvLivre, :idNouvUtilisateur, TO_DATE(:nouvDateRetourPrevue, 'YYYY-MM-DD'), TO_DATE(:nouvDateRetour, 'YYYY-MM-DD'), :nouvBoolEnRetard, :test);
     END;`,
    {
      id_Emprunt: idEmprunt,
      idNouvMembre: emprunt.MEMBRE_ID,
      idNouvLivre: emprunt.LIVRE_ID,
      idNouvUtilisateur: emprunt.UTILISATEUR_ID,
      nouvDateRetourPrevue: emprunt.DATE_RETOUR_PREVUE,
      nouvDateRetour: emprunt.Date_Retour,
      nouvBoolEnRetard: emprunt.En_Retard,
      test: "N",
    },
    { commit: true }
  );
}


export function deleteEmprunt(idEmprunt) {
  return appelerTapi(
    `BEGIN :reto := emprunt_api.supprimer(:id_emprunt, :test); END;`,
    { id_emprunt: idEmprunt, test: "N" },
    { commit: true }
  );
}


