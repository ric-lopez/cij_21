import express from "express";
import authJWT from "../middleware/authJWT.js";
import { getDocumentation } from "../controllers/documentationController.js";

const router = express.Router();

/* Descarga documentacion */
router.get("/",authJWT, getDocumentation);

export default router;