"use client";

import { useState } from "react";
import MapPicker from "../dashboard/components/MapPicker";
import { useCreateAnonymousReport } from "@/app/hooks/useCreateAnonymousReport";

export default function AnonymousReportForm() {
    const { submitAnonymousReport, loading } = useCreateAnonymousReport();

    const [form, setForm] = useState({
        type: "",
        description: "",
        location: "",
        incident_date: "",
        latitude: null as number | null,
        longitude: null as number | null,
    });

    // Fonction handleChange, pour récupérer les valeurs du form à chaque modif :
    const handleChange = (e: any) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    // Fonction handleSubmit :
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await submitAnonymousReport({
            ...form,
            isAnonymous: true
        });
        alert("Signalement anonyme envoyé");
        setForm({ type: "", description: "", location: "", incident_date: "", latitude: null as number | null, longitude: null as number | null });
    };

    return (
        <>
            <h1>Signalement anonyme</h1>
            <form onSubmit={handleSubmit} className="form">
                <input name="type" value={form.type} onChange={handleChange} placeholder="Type d'infraction" required />

                <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" required />

                <input name="location" value={form.location} onChange={handleChange} placeholder="Lieu" />

                <input type="datetime-local" name="incident_date" value={form.incident_date} onChange={handleChange} />

                <h4>📍 Sélectionne l'emplacement</h4>
                <MapPicker onSelect={(lat: number, lng: number) => setForm({ ...form, latitude: lat, longitude: lng })} />

                <button type="submit" className="submit-button">Envoyer</button>
            </form>
        </>
    );
}
