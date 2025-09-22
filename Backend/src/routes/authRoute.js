import express from "express";
import { register, verifyEmail, login } from "../modules/auth/authController.js";


const router = express();

router.post("/register", register);
router.patch("/verify",verifyEmail);
router.post("/login", login);

export default router;
