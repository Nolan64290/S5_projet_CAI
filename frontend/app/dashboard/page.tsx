"use client";
import "../globals.css";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Report {
    id: number;
    type: string;
    description: string;
    location?: string;
    incident_date?: string;
    status: string;
    created_at: string;
}

export default function Dashboard() {
    const [token, setToken] = useState<string | null>(null);
    const [signalements, setSignalements] = useState<Report[]>([]);
    const [formData, setFormData] = useState({
        type: "",
        description: "",
        location: "",
        incident_date: "",
    });
    const [loading, setLoading] = useState(false);


    const router = useRouter();

    useEffect(() => {
        const t = localStorage.getItem("token");
        if (!t) {
            router.push("/");
            return;
        }

        setToken(t);
    }, []);


    useEffect(() => {
        if (!token) return;
        fetchReports();
    }, [token]);

    const fetchReports = async () => {
        setLoading(true);
        try {
            const res = await fetch("http://localhost:3001/reports", {
                headers: { Authorization: `Bearer ${token}` },
            });
            const data = await res.json();
            setSignalements(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await fetch("http://localhost:3001/reports", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(formData),
            });
            setFormData({ type: "", description: "", location: "", incident_date: "" });
            fetchReports(); // re-fetch pour mettre à jour la liste
        } catch (err) {
            console.error(err);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        window.location.href = "/";
    };

    return (
        <html>
            <body>
                <div className="dashboard-wrapper">
                    {/* Colonne gauche : liste */}
                    <div className="card">
                        <h2>Mes signalements</h2>
                        {loading ? (
                            <p>Chargement...</p>
                        ) : signalements.length === 0 ? (
                            <p>Aucun signalement pour le moment.</p>
                        ) : (
                            <ul className="report-list">
                                {signalements.map((s) => (
                                    <li key={s.id} className="report-item">
                                        <strong>{s.type}</strong> - {s.status}<br />
                                        {s.description}<br />
                                        {s.location && <em>Lieu: {s.location}</em>}<br />
                                        {s.incident_date && <em>Date: {new Date(s.incident_date).toLocaleString()}</em>}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    {/* Colonne droite : formulaire */}
                    <div className="card">
                        <h2>Créer un signalement</h2>
                        <form onSubmit={handleSubmit} className="form">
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
                            <button type="submit" className="submit-button">Envoyer</button>
                        </form>
                    </div>
                </div>
                <div className="logout-container">
                    <button onClick={handleLogout} className="logout-button">Déconnexion</button>
                </div>
            </body>
        </html>
    );
}
