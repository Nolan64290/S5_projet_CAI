import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

// Interface du payload du token :
interface JwtPayload {
  id: number;
  email: string;
  role: string;
}

// Interface de la requête
interface AuthRequest extends Request {
  user?: { id: number; email: string; role: string };
}

// Vérification qu'un token est bien valide :
export const verifyToken = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) return res.status(401).json({ error: "Token manquant" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload;
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).json({ error: "Token invalide" });
  }
};

// Vérification que l'utilisateur est admin :
export const verifyAdmin = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (!req.user) return res.status(401).json({ error: "Utilisateur non identifié" });
  if (req.user.role !== "admin") {
    return res.status(403).json({ error: "Accès interdit : réservé aux admins" });
  }
  next();
};

// Vérification que l'utilisateur est policier :
export const verifyPolice = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (!req.user) return res.status(401).json({ error: "Utilisateur non identifié" });
  if (req.user.role !== "police") {
    return res.status(403).json({ error: "Accès interdit : réservé aux admins" });
  }
  next();
};