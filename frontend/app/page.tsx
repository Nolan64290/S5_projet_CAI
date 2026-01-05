"use client";

import { useState } from "react";
import "./globals.css";
import AnonymousReportForm from "./components/AnonymousReportForm";
import Image from "next/image";


export default function Home() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [message, setMessage] = useState("");

  // Fonction HandleSubmit :
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Choix de l'url
    const url = isLogin
      ? "http://localhost:5000/api/auth/login"
      : "http://localhost:5000/api/auth/register";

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
        const payload = parseJwt(data.token);
        if (!payload || !payload.role) {
          console.log("Erreur - rôle manquant");
          return;
        }
        switch (payload.role) {
          // Role = Admin
          case "admin":
            console.log("Admin case");
            window.location.href = "/dashboardAdmin";
            break;
          // Role = Police
          case "police":
            console.log("Police case");
            window.location.href = "/dashboardPolice";
            return;
          // Role = Citoyen
          case "citoyen":
            console.log("citoyen case");
            window.location.href = "/dashboard";
            break;
          default:
            console.log("Default case");
            window.location.href = "/dashboard";
        }
        return;
      } else {
        setMessage("Inscription réussie ! Vous pouvez maintenant vous connecter.");
        setIsLogin(true);
      }
    } catch (error) {
      setMessage("Erreur serveur");
    }
  };

  // Décodage du token pour récupérer le rôle
  function parseJwt(token: string) {
    try {
      return JSON.parse(atob(token.split(".")[1]));
    } catch (e) {
      return null;
    }
  };

  return (
    <div className="accueil">

      <Image src="logo.svg" alt="Logo du site" width={130} height={130} />

      <div className="containIntro">
        <div className="intro">
          <h1>Plateforme de signalement citoyen</h1>
          <p>
            Signalez facilement un incident à proximité ou suivez l’avancement
            de vos signalements en toute sécurité.
          </p>

          <div className="intro-features">
            <div>🕵️‍♂️ Anonymat garanti</div>
            <div>📍 Localisation précise</div>
            <div>👮 Réponses des forces de l’ordre</div>
          </div>
        </div>

      </div>

      <div className="formulaires">

        <div className="auth-container">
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
            <button type="submit" className="toggle-link" >
              {isLogin ? "Se connecter" : "S'inscrire"}
            </button>
          </form>
          <p style={{ marginTop: "10px" }}>
            {isLogin ? "Pas de compte ?" : "Déjà un compte ?"}{" "}
            <button
              className="submit-button"
              onClick={() => {
                setIsLogin(!isLogin);
                setMessage("");
              }}
            >
              {isLogin ? "S'inscrire" : "Se connecter"}
            </button>
          </p>
          {message && (
            <p
              className={
                message === "Erreur serveur" || message === "Erreur"
                  ? "error-message"
                  : "message"
              }
            >
              {message}
            </p>
          )}
        </div>

        <hr className="trait" />

        <div className="auth-container">
          <AnonymousReportForm />
        </div>

      </div>
    </div>
  );
}
