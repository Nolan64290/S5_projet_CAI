import { Request, Response } from "express";
import { db } from "../config/db";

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

    return res.status(201).json({
      message: "Signalement créé",
      report: result.rows[0],
    });
  } catch (error) {
    console.error(error);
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
    const query = `
      UPDATE reports
      SET status = $1
      WHERE id = $2
      RETURNING *
    `;
    const result = await db.query(query, [status, id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Signalement introuvable" });
    }

    return res.json({
      message: "Statut mis à jour",
      report: result.rows[0],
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
      JOIN users u ON r.user_id = u.id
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
      JOIN users u ON r.user_id = u.id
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