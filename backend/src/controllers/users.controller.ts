import { Request, Response } from "express";
import { db } from "../config/db";

// Interface de la requête
interface AuthRequest extends Request {
    user?: { id: number; email: string };
}

// Récupérer tous les utilisateurs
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

// Récupérer un utilisateur à partir de son id
export const getUserById = async (req: AuthRequest, res: Response) => {
    try {
        const { id } = req.params;
        const query = `
            SELECT id, email, role, created_at
            FROM users
            WHERE id = $1
        `;
        const result = await db.query(query, [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Utilisateur introuvable" });
        }
        return res.json({ user: result.rows[0] });
    } catch (error) {
        console.error("Erreur getUserById:", error);
        return res.status(500).json({ error: "Erreur serveur" });
    }
};

// Modifier les props d'un utilisateur
export const updateUser = async (req: AuthRequest, res: Response) => {
    try {
        const { id } = req.params;
        const { role } = req.body;

        const query = `
            UPDATE users
            SET role = $1
            WHERE id = $2
            RETURNING id, email, role, created_at
        `;
        const result = await db.query(query, [role, id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Utilisateur introuvable" });
        }
        return res.json({ user: result.rows[0] });
    } catch (error) {
        console.error("Erreur updateUser:", error);
        return res.status(500).json({ error: "Erreur serveur" });
    }
};

// Supprimer un utilisateur
export const deleteUser = async (req: AuthRequest, res: Response) => {
    try {
        const { id } = req.params;

        const query = `
            DELETE FROM users
            WHERE id = $1
        `;
        await db.query(query, [id]);
        return res.json({ success: true });
    } catch (error) {
        console.error("Erreur deleteUser:", error);
        return res.status(500).json({ error: "Erreur serveur" });
    }
};