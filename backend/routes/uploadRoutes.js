import express from "express";
import authJWT from "../middleware/authJWT.js";
import { upload, uploadImage, getImage } from "../controllers/uploadController.js";

const router = express.Router();

router.route("/").post(authJWT, uploadImage, upload);
router.route("/user/:id").get(getImage);

export default router;