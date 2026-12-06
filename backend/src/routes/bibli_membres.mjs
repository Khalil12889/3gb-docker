// =====================================================================
// routes/bibli_membres.mjs - GABARIT : verbe HTTP + URL -> controleur
//
// Pour l'activer, une fois membres_tapi cree dans la base, ajouter
// dans server.js :
//   import membresRouter from "./routes/bibli_membres.mjs";
//   app.use("/api/bibli/membres", membresRouter);
//
//   GET    /api/membres      -> getMembres()
//   GET    /api/membres/5    -> getMembres(5)
//   POST   /api/membres      -> insertMembre(body)
//   PUT    /api/membres/5    -> updateMembre(5, body)
//   PUT    /api/membres      -> 400 : id requis
//   DELETE /api/membres/5    -> deleteMembre(5)
// =====================================================================

import { Router } from "express";
import * as ctrl from "../controllers/bibli_membres.mjs";

const router = Router();

router.get("/",       ctrl.lireMembres);
router.get("/:id",    ctrl.lireMembres);
router.post("/",      ctrl.creerMembre);
router.put("/:id",    ctrl.modifierMembre);
router.put("/",       ctrl.modifierMembre);
router.delete("/:id", ctrl.supprimerMembre);

export default router;
