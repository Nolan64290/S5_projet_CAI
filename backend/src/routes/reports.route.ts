import { Router } from "express";

const router = Router();

import {verifyToken} from "../middleware/auth.middleware";
const {
  createReport,
  getUserReports,
  updateReportStatus,
  getReportById
} = require("../controllers/reports.controller");

router.post("/", verifyToken, createReport);
router.get("/", verifyToken, getUserReports);
router.patch("/:id/status", verifyToken, updateReportStatus);
router.get("/:id", verifyToken, getReportById);

export default router;

