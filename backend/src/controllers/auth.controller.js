const pool = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
  const { email, password } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const query = `
      INSERT INTO users (email, password)
      VALUES ($1, $2)
      RETURNING id, email
    `;
    const result = await pool.query(query, [email, hashedPassword]);

    return res.status(201).json({
      message: "Utilisateur créé",
      user: result.rows[0],
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: "Erreur serveur" });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const query = `SELECT * FROM users WHERE email = $1`;
    const result = await pool.query(query, [email]);

    if (result.rows.length === 0) {
      return res.status(400).json({ error: "Utilisateur introuvable" });
    }

    const user = result.rows[0];

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.status(400).json({ error: "Mot de passe incorrect" });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "24h" }
    );

    return res.json({ token });

  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: "Erreur serveur" });
  }
};

// EXPORTS
module.exports = { register, login };
