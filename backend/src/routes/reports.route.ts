import { Router } from "express";
import { verifyToken, verifyAdmin, verifyPolice } from "../middleware/auth.middleware";
import { createReport, getUserReports, updateReportStatus, getReportById, getAllReports, getReportByIdForPolice } from "../controllers/reports.controller";

const router = Router();

router.post("/", verifyToken, createReport);
router.get("/", verifyToken, getUserReports);
router.get("/all", verifyToken, verifyPolice, getAllReports);
router.patch("/:id/status", verifyToken, updateReportStatus);
router.get("/:id", verifyToken, getReportById);
router.get("/police/:id", verifyToken, verifyPolice, getReportByIdForPolice);

export default router;

