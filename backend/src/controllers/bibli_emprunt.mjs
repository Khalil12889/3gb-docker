import logger from "../lib/logger.mjs";
import { ErreurApi } from "../lib/erreurs.mjs";
import {
  getEmprunt,
  insertEmprunt,
  updateEmprunt,
  deleteEmprunt
} from "../models/bibli_emprunt.mjs";

// Meme regle que serveur-APIv4 : le code HTTP vient de la reponse
// construite par empruntDB.mjs.
function codeHttp(obj) {
  if (obj?.meta?.statusCode)
    return obj.meta.statusCode;
  if (obj?.errors?.[0]?.status)
    return Number(obj.errors[0].status);
  return 200;
}

function repondre(res, reponse) {
  const code = codeHttp(reponse);
  logger.log("info", `Code HTTP envoyé: ${code}`);
  res.status(code).json(reponse);
}


// /api/cours/abc : 400 plutot qu'une erreur Oracle (ORA-06502 -> 500)
function idValide(id) {
  if (!/^\d+$/.test(id ?? "")) {
    throw new ErreurApi(400, "Paramètres invalides",
      "L'id du cours doit être un entier positif.", "-1");
  }
  return Number(id);
}

function corpsValide(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new ErreurApi(400, "Paramètre cours invalide",
      "Le corps de la requête doit être un objet JSON.", "-1");
  }
  return body;
}



export async function lireEmprunt(req, res) {
    const id = req.params.id === undefined ? undefined : idValide(req.params.id);
    repondre(res, await getEmprunt(req.params.id));
}



export async function creerEmprunt(req, res) {
  repondre(res, await insertEmprunt(corpsValide(req.body)), 201);
}




export async function modifierEmprunt(req, res) {
  const id = idValide(req.params.id);
  repondre(res, await updateEmprunt(id, corpsValide(req.body)));
}



export async function supprimerEmprunt(req, res) {
  repondre(res, await deleteEmprunt(idValide(req.params.id)));
}



