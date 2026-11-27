import express from "express";
import { getEstados } from "../controllers/estadoController.js";
import { getPreguntas } from "../controllers/preguntaOrdenadaController.js";
import {getRespuestaCV} from "../controllers/respuestaOrdenadaController.js";

const router = express.Router();

router.route("/estados").get(getEstados);
router.route("/preguntas/").get(getPreguntas);
router.route("/").post(getRespuestaCV);

export default router;