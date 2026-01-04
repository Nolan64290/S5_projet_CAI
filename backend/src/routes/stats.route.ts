import { Router } from "express";
import { verifyToken, verifyAdmin } from "../middleware/auth.middleware";
import { getStatsOverview, getReportsByDay, getReportsByType } from "../controllers/stats.controller";

const router = Router();

router.use(verifyToken, verifyAdmin);

router.get("/overview", getStatsOverview);
router.get("/by-day", getReportsByDay);
router.get("/by-type", getReportsByType);

export default router;