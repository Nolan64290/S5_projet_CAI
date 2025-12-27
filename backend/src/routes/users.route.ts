import { Router } from "express";
import { verifyToken, verifyAdmin } from "../middleware/auth.middleware";
import { getAllUsers } from "../controllers/users.controller";

const router = Router();

router.get("/", verifyToken, verifyAdmin, getAllUsers);

export default router;