const pool = require("../config/db");

// ➤ Création d'un signalement
const createReport = async (req, res) => {
  const { type, description, location, incident_date } = req.body;

  try {
    const query = `
      INSERT INTO reports (user_id, type, description, location, incident_date)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `;

    const result = await pool.query(query, [
      req.user.id,
      type,
      description,
      location,
      incident_date
    ]);

    return res.status(201).json(result.rows[0]);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erreur serveur" });
  }
};


// ➤ Récupération des signalements du user connecté
const getUserReports = async (req, res) => {
  try {
    const query = `
      SELECT * FROM reports
      WHERE user_id = $1
      ORDER BY created_at DESC
    `;

    const result = await pool.query(query, [req.user.id]);

    return res.json(result.rows);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erreur serveur" });
  }
};


// (Optionnel, pour plus tard: mise à jour du statut par admin/police)
const updateReportStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const validStatuses = ["soumis", "en cours", "résolu"];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: "Statut invalide" });
  }

  try {
    const query = `
      UPDATE reports
      SET status = $1
      WHERE id = $2
      RETURNING *
    `;

    const result = await pool.query(query, [status, id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Signalement introuvable" });
    }

    return res.json(result.rows[0]);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erreur serveur" });
  }
};

module.exports = {
  createReport,
  getUserReports,
  updateReportStatus,
};
