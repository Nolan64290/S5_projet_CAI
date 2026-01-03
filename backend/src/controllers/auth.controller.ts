import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { db } from "../config/db";
import { sendEmail } from "../services/email.service";

export const register = async (req: Request, res: Response) => {
    // Récupération de l'email et du password dans le body de la requête
    const { email, password } = req.body;

    try {
        // Hashage du mot de passe
        const hashedPassword = await bcrypt.hash(password, 10);

        // Requete d'insertion du nouvel user
        const query = `
      INSERT INTO users (email, password)
      VALUES ($1, $2)
      RETURNING id, email
    `;
        // Ajout dans la BDD du nouvel user
        const result = await db.query(query, [email, hashedPassword]);
        const user = result.rows[0];

        // Envoi du mail 
        try {
            await sendEmail(
                "nolan.casteran@etud.univ-pau.fr",
                `ADMIN - Nouvel utilisateur crée`,
                `
                    <h2>Nouvel utilisateur a été créé</h2>
                    <p><strong>Email :</strong> ${user.email}</p>
                `
            );
        } catch (mailError) {
            console.error("Erreur envoi mail création report :", mailError);
        }

        // Envoie de la réponse
        return res.status(201).json({
            message: "Utilisateur créé",
            user: result.rows[0],
        });
    } catch (error) {
        // Erreur serveur
        console.error(error);
        return res.status(500).json({ error: "Erreur serveur" });
    }
};

export const login = async (req: Request, res: Response) => {
    // Récupération de l'email et du password dans le body de la requête
    const { email, password } = req.body;

    try {
        // Création ef la requete pour chercher le user dans la BDD
        const query = `SELECT * FROM users WHERE email = $1`;
        // Recherche dans la BDD
        const result = await db.query(query, [email]);

        // Si pas d'email trouvé
        if (result.rows.length === 0) {
            return res.status(400).json({ error: "Utilisateur introuvable" });
        }

        // Récuperer le user
        const user = result.rows[0];
        // Vérifier la correspondance du password entrée avec celui de la BDD
        const match = await bcrypt.compare(password, user.password);

        // Vérif password correct
        if (!match) {
            return res.status(400).json({ error: "Mot de passe incorrect" });
        }

        // Création du token JWT
        const token = jwt.sign(
            {
                id: user.id,
                email: user.email,
                role: user.role
            },
            process.env.JWT_SECRET!,
            { expiresIn: "24h" }
        );


        // Retourne la réponse avec le token
        return res.json({ token });
    } catch (error) {
        // Cas d'erreur serveur
        console.error(error);
        return res.status(500).json({ error: "Erreur serveur" });
    }
};
