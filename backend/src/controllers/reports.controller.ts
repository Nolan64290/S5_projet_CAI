import { Request, Response } from "express";
import { db } from "../config/db";
import { sendEmail } from "../services/email.service";

// Interface de la requête
interface AuthRequest extends Request {
  user?: { id: number; email: string };
}

// Créer un nouveau signalement
export const createReport = async (req: AuthRequest, res: Response) => {
  const { type, description, location, incident_date, latitude, longitude } = req.body;
  if (!req.user) return res.status(401).json({ error: "Utilisateur non identifié" });

  try {
    const query = `
      INSERT INTO reports (user_id, type, description, location, incident_date, latitude, longitude)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *
    `;
    const values = [req.user.id, type, description, location, incident_date, latitude, longitude];

    const result = await db.query(query, values);
    const report = result.rows[0];

    // Envoi du mail 
    try {
      await sendEmail(
        "nolan.casteran@etud.univ-pau.fr",
        `POLICE - Nouveau signalement crée`,
        `
          <h2>Nouveau signalement créé</h2>

          <p><strong>Objet :</strong> ${report.type}</p>
          <p><strong>Description :</strong> ${report.description}</p>
          <p><strong>Lieu :</strong> ${report.location}</p>
          <p><strong>Date :</strong> ${new Date(report.incident_date).toLocaleString()}</p>

          <p>Signalement créé par : ${req.user.email}</p>
        `
      );
    } catch (mailError) {
      console.error("Erreur envoi mail création report :", mailError);
    }

    return res.status(201).json({
      message: "Signalement créé",
      report: result.rows[0],
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erreur serveur" });
  }
};

// Créer un nouveau signalement anonyme
export const createAnonymousReport = async (req: Request, res: Response) => {
  const { type, description, location, incident_date, latitude, longitude } = req.body;

  try {
    const query = `
      INSERT INTO reports (
        user_id,
        type,
        description,
        location,
        incident_date,
        latitude,
        longitude,
        is_anonymous
      )
      VALUES (NULL, $1, $2, $3, $4, $5, $6, true)
      RETURNING *
    `;

    const values = [type, description, location, incident_date, latitude, longitude,];

    const result = await db.query(query, values);
    const report = result.rows[0];

    // Envoi du mail 
    try {
      await sendEmail(
        "nolan.casteran@etud.univ-pau.fr",
        `POLICE - Nouveau signalement crée (anonyme)`,
        `
          <h2>Nouveau signalement créé</h2>
        
          <p><strong>Objet :</strong> ${report.type}</p>
          <p><strong>Description :</strong> ${report.description}</p>
          <p><strong>Lieu :</strong> ${report.location}</p>
          <p><strong>Date :</strong> ${new Date(report.incident_date).toLocaleString()}</p>

          <p>Signalement anonyme.</p>
        `
      );
    } catch (mailError) {
      console.error("Erreur envoi mail création report :", mailError);
    }

    return res.status(201).json({
      message: "Signalement anonyme créé",
      report: result.rows[0],
    });
  } catch (error) {
    console.error("Erreur report anonyme:", error);
    return res.status(500).json({ error: "Erreur serveur" });
  }
};

// Récupérer tous les signalements de l'utilisateur connecté
export const getUserReports = async (req: AuthRequest, res: Response) => {
  if (!req.user) return res.status(401).json({ error: "Utilisateur non identifié" });

  try {
    const query = `SELECT * FROM reports WHERE user_id = $1 ORDER BY incident_date DESC`;
    const result = await db.query(query, [req.user.id]);

    return res.json({ reports: result.rows });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erreur serveur" });
  }
};

// Mettre à jour le statut d’un signalement (ex : en cours, résolu) — à limiter aux admins/police
export const updateReportStatus = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { status } = req.body;
  try {
    const reportQuery = `
      SELECT r.status, u.email
      FROM reports r
      JOIN users u ON r.user_id = u.id
      WHERE r.id = $1
    `;
    const reportResult = await db.query(reportQuery, [id]);

    if (reportResult.rows.length === 0) {
      return res.status(404).json({ error: "Signalement introuvable" });
    }

    const oldStatus = reportResult.rows[0].status;
    const userEmail = reportResult.rows[0].email;

    // Mise à jour du status :
    const updateQuery = `
      UPDATE reports
      SET status = $1
      WHERE id = $2
      RETURNING *
    `;
    const updateResult = await db.query(updateQuery, [status, id]);
    const updatedReport = updateResult.rows[0];

    // Envoi du mail si le status à changé :
    if (oldStatus !== status) {
      await sendEmail(
        "nolan.casteran@etud.univ-pau.fr",
        `CITOYEN - Mise à jour d'un signalement`,
        `
          <p>Bonjour,</p>
          <p>Le statut de votre signalement a été mis à jour.</p>
          <p>
            <strong>Utilisateur :</strong> ${userEmail}<br/>
            <strong>Objet du signalement :</strong> ${updatedReport.type}<br/>
            <strong>Ancien statut :</strong> ${oldStatus}<br/>
            <strong>Nouveau statut :</strong> ${status}
          </p>
          <p>Merci pour votre contribution.</p>
        `
      );
    }

    return res.json({
      message: "Statut mis à jour",
      report: updatedReport,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erreur serveur" });
  }
};

// Récupérer un report par ID
export const getReportById = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;

  if (!req.user) return res.status(401).json({ error: "Utilisateur non identifié" });

  try {
    const query = `
      SELECT * FROM reports
      WHERE id = $1 AND user_id = $2
    `;
    const result = await db.query(query, [id, req.user.id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Signalement introuvable" });
    }

    return res.json({ report: result.rows[0] });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erreur serveur" });
  }
};

// Récupérer tous les signalements
export const getAllReports = async (req: AuthRequest, res: Response) => {
  try {
    const query = `
      SELECT
      r.*,
      u.email AS user_email
      FROM reports r
      LEFT JOIN users u ON r.user_id = u.id
      ORDER BY r.incident_date DESC
    `;
    const result = await db.query(query);
    return res.json({ reports: result.rows });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: "Erreur serveur" });
  }
};

// Récupérer tous les signalements pour les admins
export const getAllReportsForAdmin = async (req: AuthRequest, res: Response) => {
  try {
    const result = await db.query(
      "SELECT * FROM reports"
    );
    return res.status(200).json({ reports: result.rows });
  } catch (err) {
    console.error("Error fetching reports:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Récupérer le report d'un utilisateur par la police
export const getReportByIdForPolice = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;

  if (!req.user) return res.status(401).json({ error: "Utilisateur non identifié" });

  try {
    const query = `
      SELECT r.*, u.email AS user_email
      FROM reports r
      LEFT JOIN users u ON r.user_id = u.id
      WHERE r.id = $1
    `;
    const result = await db.query(query, [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Signalement introuvable" });
    }

    return res.json({ report: result.rows[0] });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erreur serveur" });
  }
};

// Récupérer tous les reports d'un utilisateur par l'admin
export const getUserReportsByAdmin = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  try {
    const result = await db.query(
      "SELECT * FROM reports WHERE user_id = $1 ORDER BY incident_date DESC",
      [id]
    );

    return res.status(200).json({ reports: result.rows });
  } catch (err) {
    console.error("Erreur getUserReportsByAdmin:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Supprimer un report par l'admin
export const deleteReportByAdmin = async (req: AuthRequest, res: Response) => {
  try {
    const { reportId } = req.params;
    const query = `DELETE FROM reports WHERE id = $1`;
    await db.query(query, [reportId]);
    return res.json({ success: true });
  } catch (error) {
    console.error("Erreur deleteReportByAdmin:", error);
    return res.status(500).json({ error: "Erreur serveur" });
  }
};