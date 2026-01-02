import { Router } from "express";
import { verifyToken, verifyAdmin } from "../middleware/auth.middleware";
import { getAllUsers, getUserById, updateUser, deleteUser } from "../controllers/users.controller";

const router = Router();

router.use(verifyToken, verifyAdmin)

router.get("/", getAllUsers);
router.get("/:id", getUserById);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

export default router;