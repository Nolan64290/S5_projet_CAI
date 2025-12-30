"use client";

import { useEffect, useState } from "react";
import "leaflet/dist/leaflet.css";

export default function AllReportsMap() {
    const [MapContainer, setMapContainer] = useState<any>(null);
    const [TileLayer, setTileLayer] = useState<any>(null);
    const [Marker, setMarker] = useState<any>(null);
    const [Popup, setPopup] = useState<any>(null);
    const [icons, setIcons] = useState<Record<string, any> | null>(null);

    const [reports, setReports] = useState<any[]>([]);

    // Chargements des éléments permettant l'affichage de la carte
    useEffect(() => {
        (async () => {
            const leaflet = await import("leaflet");
            const rl = await import("react-leaflet");

            setMapContainer(() => rl.MapContainer);
            setTileLayer(() => rl.TileLayer);
            setMarker(() => rl.Marker);
            setPopup(() => rl.Popup);

            const createdIcons = {
                "soumis": new leaflet.Icon({
                    iconUrl:
                        "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
                    iconSize: [25, 41],
                    iconAnchor: [12, 41],
                    popupAnchor: [1, -34],
                }),

                "en cours": new leaflet.Icon({
                    iconUrl:
                        "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-yellow.png",
                    iconSize: [25, 41],
                    iconAnchor: [12, 41],
                    popupAnchor: [1, -34],
                }),

                "résolu": new leaflet.Icon({
                    iconUrl:
                        "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png",
                    iconSize: [25, 41],
                    iconAnchor: [12, 41],
                    popupAnchor: [1, -34],
                }),
            };


            setIcons(createdIcons);

        })();
    }, []);

    useEffect(() => {
        const token = localStorage.getItem("token");
        fetch("http://localhost:5000/api/reports/admin/all", {
            headers: { Authorization: `Bearer ${token}` },
        })
            .then((res) => res.json())
            .then((data) => setReports(data.reports || []));
    }, []);

    if (!MapContainer || !TileLayer || !Marker || !Popup || !icons) return null;
    console.log("reports", reports);

    return (
        <MapContainer
            center={[43.2951, -0.3708]}
            zoom={10}
            className="h-[500px] w-full rounded-lg"
        >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

            {reports.map((r: any) => {
                const icon = icons[r.status];

                if (!icon) return null;

                return (
                    <Marker
                        key={r.id}
                        position={[r.latitude, r.longitude]}
                        icon={icon}
                    >
                        <Popup>
                            <strong>{r.type}</strong>
                            <br />
                            {r.description}
                            <br />
                            <small>{r.status}</small>
                        </Popup>
                    </Marker>
                );
            })}
        </MapContainer>
    );
}
