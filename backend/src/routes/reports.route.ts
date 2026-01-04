import { Router } from "express";
import { verifyToken, verifyAdmin, verifyPolice } from "../middleware/auth.middleware";
import { createReport, createAnonymousReport, getUserReports, updateReportStatus, getReportById, getAllReports, getReportByIdForPolice, getAllReportsForAdmin, deleteReportByAdmin, getUserReportsByAdmin } from "../controllers/reports.controller";

const router = Router();

router.post("/anonymous", createAnonymousReport);

router.use(verifyToken);

router.post("/", createReport);
router.get("/", getUserReports);
router.get("/all", verifyPolice, getAllReports);
router.get("/admin/all", verifyAdmin, getAllReportsForAdmin);
router.patch("/:id/status", updateReportStatus);
router.get("/:id", getReportById);
router.get("/police/:id", verifyPolice, getReportByIdForPolice);
router.delete("/:reportId", verifyAdmin, deleteReportByAdmin);
router.get("/admin/:id", verifyAdmin, getUserReportsByAdmin);

export default router;