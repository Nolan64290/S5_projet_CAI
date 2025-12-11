import { Router } from "express";

const router = Router();

import {verifyToken} from "../middleware/auth.middleware";
const {
  createReport,
  getUserReports,
  updateReportStatus
} = require("../controllers/reports.controller");

router.post("/", verifyToken, createReport);
router.get("/", verifyToken, getUserReports);
router.patch("/:id/status", verifyToken, updateReportStatus);

export default router;

