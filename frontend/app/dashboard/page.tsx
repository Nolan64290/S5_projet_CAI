"use client";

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
                <div style={{ display: "flex", padding: "20px", gap: "20px" }}>
                    {/* Colonne gauche : liste */}
                    <div style={{ flex: 1, border: "1px solid #ccc", padding: "10px", borderRadius: "8px" }}>
                        <h2>Mes signalements</h2>
                        {loading ? (
                            <p>Chargement...</p>
                        ) : signalements.length === 0 ? (
                            <p>Aucun signalement pour le moment.</p>
                        ) : (
                            <ul>
                                {signalements.map((s) => (
                                    <li key={s.id} style={{ marginBottom: "10px", borderBottom: "1px solid #eee", paddingBottom: "5px" }}>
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
                    <div style={{ flex: 1, border: "1px solid #ccc", padding: "10px", borderRadius: "8px" }}>
                        <h2>Créer un signalement</h2>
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
                    </div>
                </div>
                <div style={{ display: "flex", justifyContent: "center" }}>
                    <button onClick={handleLogout} style={{ marginBottom: "20px", padding: "8px", cursor: "pointer" }}>Déconnexion</button>
                </div>
            </body>
        </html>
    );
}
