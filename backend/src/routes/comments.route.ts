import { Router } from "express";
import { verifyToken } from "../middleware/auth.middleware";
import { createComment, getCommentsByReport } from "../controllers/comments.controller";

const router = Router();

router.use(verifyToken);

router.post("/", createComment);
router.get("/:reportId", getCommentsByReport);

export default router;
