
/* =====================================================================
 * routes/bibli_utilisateur.mjs - associe un verbe HTTP et une URL a une fonction
 *
 * Le prefixe /api/bibli/utilisateur est donne une seule fois dans server.js
 * par le routeur bibli.
 *
 *   GET    /api/bibli/utilisateur      -> lireUtilisateur()
 *   GET    /api/bibli/utilisateur/5    -> lireUtilisateur(5)
 *   POST   /api/bibli/utilisateur      -> creerUtilisateur(body)
 *   PUT    /api/bibli/utilisateur/5    -> modifierUtilisateur(5, body)
 *   PUT    /api/bibli/utilisateur      -> 400 : id requis
 *   DELETE /api/bibli/utilisateur/5    -> supprimerUtilisateur(5)
 * ===================================================================== */

import { Router } from "express";
import * as ctrl from "../controllers/bibli_utilisateur.mjs";

const router = Router();

router.get("/",       ctrl.lireUtilisateur);
router.get("/:id",    ctrl.lireUtilisateur);
router.post("/",      ctrl.creerUtilisateur);
router.put("/:id",    ctrl.modifierUtilisateur);
// PUT sans id : le controleur repond 400 (id requis)
// au lieu de 404 « route invalide »
router.put("/",       ctrl.modifierUtilisateur);
router.delete("/:id", ctrl.supprimerUtilisateur);

export default router;
