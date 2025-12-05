"use client";

import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const url = isLogin
      ? "http://localhost:3001/auth/login"
      : "http://localhost:3001/auth/register";

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.error || "Erreur");
        return;
      }

      if (isLogin) {
        localStorage.setItem("token", data.token);
        window.location.href = "/dashboard";
      } else {
        setMessage("Inscription réussie ! Vous pouvez maintenant vous connecter.");
        setIsLogin(true);
      }
    } catch (error) {
      setMessage("Erreur serveur");
    }
  };

  const handleAnonymous = async () => {
    try {
      const res = await fetch("http://localhost:3001/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: "anonyme@mail.com",
          password: "anonyme",
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.token) {
        setMessage("Impossible de se connecter comme anonyme");
        return;
      }

      localStorage.setItem("token", data.token);
      window.location.href = "/dashboardAno";
    } catch (err) {
      setMessage("Erreur serveur");
    }
  };

  return (
    <html>
      <body>
        <div style={{ maxWidth: "400px", margin: "50px auto" }}>
          <h1>{isLogin ? "Connexion" : "Inscription"}</h1>
          <form onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
            />
            <input
              type="password"
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
            />
            <button type="submit" style={{ width: "100%", padding: "8px" }}>
              {isLogin ? "Se connecter" : "S'inscrire"}
            </button>
          </form>

          <p style={{ marginTop: "10px" }}>
            {isLogin ? "Pas de compte ?" : "Déjà un compte ?"}{" "}
            <button
              onClick={() => {
                setIsLogin(!isLogin);
                setMessage("");
              }}
            >
              {isLogin ? "S'inscrire" : "Se connecter"}
            </button>
          </p>

          <p style={{ marginTop: "20px", textAlign: "center" }}>
            Ou{" "}
            <button
              onClick={handleAnonymous}
              style={{
                color: "blue",
                textDecoration: "underline",
                cursor: "pointer",
                border: "none",
                background: "none",
              }}
            >
              signaler anonymement
            </button>
          </p>

          {message && <p style={{ color: "red" }}>{message}</p>}
        </div>
      </body>
    </html>
  );
}
