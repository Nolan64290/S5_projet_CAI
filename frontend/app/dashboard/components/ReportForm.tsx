"use client";

import { useState, useCallback } from "react";
import MapPicker from "./MapPicker";
import { useCreateReport } from "@/app/hooks/useCreateReport";

export default function ReportForm({ token, onSuccess }: any) {
  const { submit, loading } = useCreateReport(token);
  const [formData, setFormData] = useState({
    type: "",
    description: "",
    location: "",
    incident_date: "",
    latitude: null as number | null,
    longitude: null as number | null,
  });

  // Fonction handleChange, pour récupérer les valeurs du form à chaque modif :
  const handleChange = (e: any) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // Fonction handleSubmit :
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.latitude || !formData.longitude) {
      alert("Veuillez sélectionner un emplacement");
      return;
    }

    await submit(formData);
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input name="type" value={formData.type} onChange={handleChange} placeholder="Type d'infraction" required />

      <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Description" required />

      <input name="location" value={formData.location} onChange={handleChange} placeholder="Lieu" />

      <input type="datetime-local" name="incident_date" value={formData.incident_date} onChange={handleChange} />

      <h4>📍 Sélectionne l'emplacement</h4>
      <MapPicker onSelect={(lat: number, lng: number) => setFormData({ ...formData, latitude: lat, longitude: lng })} />

      <button type="submit" className="submit-button">Envoyer</button>
    </form>
  );
}
