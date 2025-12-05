const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // Vérifier si il y a un Bearer token
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Token manquant ou invalide" });
  }

  const token = authHeader.split(" ")[1];

  try {
    // Vérifier et décoder le token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attacher les données du token à la requête
    req.user = decoded; 
    // ex : { id: 12, email: "...", iat: ..., exp: ... }

    next(); // laisser passer vers la route

  } catch (error) {
    return res.status(403).json({ error: "Token invalide" });
  }
};
