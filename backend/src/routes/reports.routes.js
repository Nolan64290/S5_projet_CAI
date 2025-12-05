const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const {
  createReport,
  getUserReports,
  updateReportStatus
} = require("../controllers/reports.controller");

// ➤ Créer un report (user authentifié)
router.post("/", auth, createReport);

// ➤ Obtenir les reports du user connecté
router.get("/", auth, getUserReports);

// ➤ (Optionnel) changer statut (seulement police/admin)
router.patch("/:id/status", auth, updateReportStatus);

module.exports = router;
