"use client";

import { use, useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

// Apparence du marqueur de la position
const markerIcon = new L.Icon({
    iconUrl: "https://maps.gstatic.com/mapfiles/api-3/images/spotlight-poi2.png",
    iconSize: [27, 43],
    iconAnchor: [13, 43],
    popupAnchor: [0, -40],
});

export default function ReportDetail({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const [report, setReport] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem("token");
        fetch(`http://localhost:5000/api/reports/police/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then((res) => res.json())
            .then((data) => {
                setReport(data.report);
                setLoading(false);
            });
    }, [id]);

    if (loading) return <p>Chargement...</p>;
    if (!report) return <p>Introuvable</p>;

    return (
        <div className="card">
            <h1>{report.type}</h1>
            <p><strong>Utilisateur :</strong> {report.user_email}</p>
            <p><strong>Description :</strong> {report.description}</p>
            <p><strong>Lieu :</strong> {report.location}</p>
            <p><strong>Date :</strong> {new Date(report.incident_date).toLocaleString()}</p>
            <p><strong>Status :</strong> {report.status}</p>

            {report.latitude && report.longitude && (
                <div style={{ height: "300px", width: "100%", marginTop: "20px" }}>
                    <MapContainer
                        center={[report.latitude, report.longitude]}
                        zoom={15}
                        style={{ height: "100%", width: "100%" }}
                    >
                        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                        <Marker position={[report.latitude, report.longitude]} icon={markerIcon}>
                            <Popup>Lieu du signalement</Popup>
                        </Marker>
                    </MapContainer>
                </div>
            )}
        </div>
    );
}
