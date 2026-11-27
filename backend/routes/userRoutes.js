import express from "express";
//import authJWT from "../middleware/authJWT.js";
import {
  authUser,
  registerUser,
  updateUserProfile,
} from "../controllers/userController.js";

const router = express.Router();

//router.route("/").post(authJWT, registerUser);
//router.route("/register").post(registerUser);
router.post("/login", authUser);
//router.route("/update").post(authJWT, updateUserProfile);
router.route("/update").post(updateUserProfile);

export default router;
