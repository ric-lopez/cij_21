import express from "express";
import authJWT from "../middleware/authJWT.js";
import {
  registerAccion,
  updateAccion,
  deleteAccion,
  getAccions,
  uploadMultiFiles,
  getAccionsByEntidad,
  getResumenByFormato,
  bulkUpdate,
  //uploadMultiEvidencias,
  getBases,
} from "../controllers/accionController.js";
import { getEvidencia } from "../controllers/evidenciaController.js";
import { getBaseLit } from "../controllers/baseLitController.js";
const router = express.Router();

router.route("/").post(authJWT, getAccions);
//router.route("/").post(getAccions);
router.post("/create", authJWT, uploadMultiFiles, registerAccion);
//router.post("/create", authJWT, uploadMultiFiles, uploadMultiEvidencias, registerAccion);

router.post("/update", authJWT, uploadMultiFiles, updateAccion);
//router.post("/update", uploadMultiFiles, updateAccion);
router.post("/delete", authJWT, deleteAccion);
/* Evidencias */
router.get("/evidencia", getEvidencia);

router.post("/entidad", authJWT, getAccionsByEntidad);
router.post("/resumen", authJWT, getResumenByFormato);
/* Upload masivo */ 
router.post("/bulkUpdate", uploadMultiFiles, bulkUpdate);
/* Desgarga base */
//router.route("/user/:id").get(getImage);
router.get("/baselit/:formato", getBaseLit);

router.post("/getDatabaseByFormat", getBases);


export default router;
