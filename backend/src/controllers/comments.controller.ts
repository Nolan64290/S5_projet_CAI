import { Request, Response } from "express";
import { db } from "../config/db";
import { sendEmail } from "../services/email.service";

// Interface de la requête
interface AuthRequest extends Request {
  user?: { id: number; email: string; role: string };
}

// Créer un commentaire
export const createComment = async (req: AuthRequest, res: Response) => {
  const { report_id, content } = req.body;
  if (!req.user) return res.status(401).json({ error: "Utilisateur non identifié" });

  // Insertion du commentaire
  try {
    const InsertQuery = `
      INSERT INTO comments (report_id, user_id, content)
      VALUES ($1, $2, $3)
      RETURNING *
    `;
    const result = await db.query(InsertQuery, [report_id, req.user.id, content]);
    const comment = result.rows[0];

    if (req.user.role === "police") {
      try {
        // Récupérer les infos du report + email du citoyen
        const reportQuery = `
                SELECT r.type, u.email AS user_email
                FROM reports r
                JOIN users u ON u.id = r.user_id
                WHERE r.id = $1
              `;

        const reportResult = await db.query(reportQuery, [report_id]);

        if (reportResult.rows.length > 0) {
          const { type, user_email } = reportResult.rows[0];

          // Envoi du mail
          await sendEmail(
            "nolan.casteran@etud.univ-pau.fr",
            `CITOYEN - Nouveau message de la police`,
            `
                    <h2>Nouveau message de la police pour : ${user_email}</h2>
      
                    <p><strong>Signalement :</strong> ${type}</p>
                    <p><strong>Policier :</strong> ${req.user.email}</p>
      
                    <hr />
      
                    <p><strong>Message :</strong></p>
                    <p>${content}</p>
      
                    <br />
                    <p>Connectez-vous à votre espace citoyen pour répondre.</p>
                  `
          );
        }
      } catch (mailError) {
        console.error("Erreur envoi mail commentaire police :", mailError);
      }
    }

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
