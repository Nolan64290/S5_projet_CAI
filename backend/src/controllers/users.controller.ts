import { Request, Response } from "express";
import { db } from "../config/db";

// Interface de la requête
interface AuthRequest extends Request {
    user?: { id: number; email: string };
}

export const getAllUsers = async (req: AuthRequest, res: Response) => {
    try {
        const query = `
            SELECT id, email, role, created_at
            FROM users
            ORDER BY created_at DESC
        `;
        const result = await db.query(query);
        return res.json({ users: result.rows });
    } catch (error) {
        console.error("Erreur getAllUsers:", error);
        return res.status(500).json({ error: "Erreur serveur" });
    }
};