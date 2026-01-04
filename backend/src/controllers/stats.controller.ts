import { Request, Response } from "express";
import { db } from "../config/db";

// Récupération de statistiques générales :
export const getStatsOverview = async (req: Request, res: Response) => {
    try {
        const result = await db.query(`
      SELECT
        COUNT(*) AS total,
        COUNT(*) FILTER (WHERE status = 'soumis') AS soumis,
        COUNT(*) FILTER (WHERE status = 'en cours') AS en_cours,
        COUNT(*) FILTER (WHERE status = 'résolu') AS resolus,
        COUNT(*) FILTER (
          WHERE incident_date >= NOW() - INTERVAL '30 days'
        ) AS last_30_days
      FROM reports
    `);

        res.json(result.rows[0]);
    } catch (error) {
        console.error("Erreur stats overview:", error);
        res.status(500).json({ error: "Erreur serveur" });
    }
};

// Récupérer les stats par jour :
export const getReportsByDay = async (req: Request, res: Response) => {
    try {
        const result = await db.query(`
      SELECT
        DATE(incident_date) AS date,
        COUNT(*) AS count
      FROM reports
      GROUP BY DATE(incident_date)
      ORDER BY date ASC
    `);

        res.json({ data: result.rows });
    } catch (error) {
        console.error("Erreur stats by day:", error);
        res.status(500).json({ error: "Erreur serveur" });
    }
};

// Récupérer les stats par type :
export const getReportsByType = async (req: Request, res: Response) => {
    try {
        const result = await db.query(`
      SELECT
        type,
        COUNT(*) AS count
      FROM reports
      GROUP BY type
      ORDER BY count DESC
    `);

        res.json({ data: result.rows });
    } catch (error) {
        console.error("Erreur stats by type:", error);
        res.status(500).json({ error: "Erreur serveur" });
    }
};