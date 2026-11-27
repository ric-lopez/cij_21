import express from "express";
import {
  registerEmail,
} from "../controllers/newsletterController.js";

const router = express.Router();
router.route("/").post(registerEmail);

export default router;