import { Router } from "express";
import { register, login } from "../controllers/auth.controller";

const router = Router();

// Routes d'authentification
router.post("/register", register);
router.post("/login", login);

export default router;
