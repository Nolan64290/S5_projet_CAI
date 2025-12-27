import { Router } from "express";
import { verifyToken } from "../middleware/auth.middleware";
import { createReport, getUserReports, updateReportStatus, getReportById } from "../controllers/reports.controller";

const router = Router();

router.post("/", verifyToken, createReport);
router.get("/", verifyToken, getUserReports);
router.patch("/:id/status", verifyToken, updateReportStatus);
router.get("/:id", verifyToken, getReportById);

export default router;

