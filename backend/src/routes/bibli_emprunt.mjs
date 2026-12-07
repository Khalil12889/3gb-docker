import { Router } from "express";
import * as ctrl from "../controllers/bibli_emprunt.mjs";

const router = Router();

router.get("/",       ctrl.lireEmprunt);
router.get("/:id",    ctrl.lireEmprunt);
router.post("/",      ctrl.creerEmprunt);


router.put("/:id",    ctrl.modifierEmprunt);
// PUT sans id : le controleur repond 400 (id requis)
// au lieu de 404 « route invalide »
router.put("/",       ctrl.modifierEmprunt);

router.delete("/:id", ctrl.supprimerEmprunt);

export default router;