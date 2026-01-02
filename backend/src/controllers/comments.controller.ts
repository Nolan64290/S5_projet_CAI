import { Request, Response } from "express";
import { db } from "../config/db";

// Interface de la requête
interface AuthRequest extends Request {
  user?: { id: number; email: string; role: string };
}

// Créer un commentaire
export const createComment = async (req: AuthRequest, res: Response) => {
  const { report_id, content } = req.body;
  if (!req.user) return res.status(401).json({ error: "Utilisateur non identifié" });

  try {
    const query = `
      INSERT INTO comments (report_id, user_id, content)
      VALUES ($1, $2, $3)
      RETURNING *
    `;
    const result = await db.query(query, [report_id, req.user.id, content]);

    return res.status(201).json({ comment: result.rows[0] });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Erreur serveur" });
  }
};

// Récupérer tous les commentaires d’un report
export const getCommentsByReport = async (req: AuthRequest, res: Response) => {
  const { reportId } = req.params;
  if (!req.user) return res.status(401).json({ error: "Utilisateur non identifié" });

  try {
    const query = `
      SELECT c.*, u.email, u.role
      FROM comments c
      JOIN users u ON u.id = c.user_id
      WHERE c.report_id = $1
      ORDER BY c.created_at ASC
    `;
    const result = await db.query(query, [reportId]);

    return res.json({ comments: result.rows });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Erreur serveur" });
  }
};
