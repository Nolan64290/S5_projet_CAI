import { Router } from "express";
import { verifyToken, verifyAdmin, verifyPolice } from "../middleware/auth.middleware";
import { createReport, getUserReports, updateReportStatus, getReportById, getAllReports } from "../controllers/reports.controller";

const router = Router();

router.post("/", verifyToken, createReport);
router.get("/", verifyToken, getUserReports);
router.get("/all", verifyToken, verifyPolice, getAllReports);
router.patch("/:id/status", verifyToken, updateReportStatus);
router.get("/:id", verifyToken, getReportById);

export default router;

