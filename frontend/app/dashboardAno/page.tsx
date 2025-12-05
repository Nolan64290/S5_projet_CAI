"use client";

import { useEffect, useState } from "react";

export default function DashboardAno() {
    const [token, setToken] = useState<string | null>(null);
    const [formData, setFormData] = useState({
        type: "",
        description: "",
        location: "",
        incident_date: "",
    });
    const [message, setMessage] = useState("");

    // Login automatique avec le compte anonyme
    useEffect(() => {
        const storedToken = localStorage.getItem("token");
        if (storedToken) {
            setToken(storedToken);
        } else {
            fetch("http://localhost:3001/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email: "anonyme@mail.com",
                    password: "anonyme",
                }),
            })
                .then((res) => res.json())
                .then((data) => {
                    if (data.token) {
                        localStorage.setItem("token", data.token);
                        setToken(data.token);
                    } else {
                        console.error("Impossible de récupérer le token anonyme");
                    }
                })
                .catch((err) => console.error(err));
        }
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!token) return;

        try {
            const res = await fetch("http://localhost:3001/reports", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(formData),
            });
            if (!res.ok) {
                setMessage("Erreur lors de l'envoi du signalement");
                return;
            }

            setFormData({ type: "", description: "", location: "", incident_date: "" });
            setMessage("Signalement envoyé avec succès !");
        } catch (err) {
            console.error(err);
            setMessage("Erreur serveur");
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        window.location.href = "/";
    };

    return (
        <html>
            <body>
                <div style={{ maxWidth: "500px", margin: "50px auto" }}>
                    <h1>Créer un signalement anonyme</h1>
                    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                        <input
                            type="text"
                            name="type"
                            placeholder="Type d'infraction"
                            value={formData.type}
                            onChange={handleChange}
                            required
                        />
                        <textarea
                            name="description"
                            placeholder="Description"
                            value={formData.description}
                            onChange={handleChange}
                            required
                        />
                        <input
                            type="text"
                            name="location"
                            placeholder="Lieu (optionnel)"
                            value={formData.location}
                            onChange={handleChange}
                        />
                        <input
                            type="datetime-local"
                            name="incident_date"
                            value={formData.incident_date}
                            onChange={handleChange}
                        />
                        <button type="submit" style={{ padding: "10px", cursor: "pointer" }}>Envoyer</button>
                    </form>
                    {message && <p style={{ marginTop: "10px", color: message.includes("succès") ? "green" : "red" }}>{message}</p>}
                </div>
                <div style={{display: "flex", justifyContent: "center"}}>
                    <button onClick={handleLogout} style={{ marginBottom: "20px", padding: "8px", cursor: "pointer" }}>Déconnexion</button>
                </div>
            </body>
        </html>
    );
}
