"use client";

import { useState, useCallback } from "react";
import MapPicker from "./MapPicker";

export default function ReportForm({ token, onSuccess }: any) {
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
  const handleSubmit = async (e: any) => {
    e.preventDefault();

    if (!formData.latitude || !formData.longitude) {
      alert("Veuillez sélectionner un emplacement sur la carte.");
      return;
    }

    const res = await fetch("http://localhost:5000/api/reports", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      setFormData({
        type: "",
        description: "",
        location: "",
        incident_date: "",
        latitude: null,
        longitude: null,
      });
      onSuccess();
    }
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
