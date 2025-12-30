"use client";

import dynamic from "next/dynamic";
import { useState, useEffect } from "react";
import "leaflet/dist/leaflet.css";

export default function MapPicker({ onSelect }: any) {
    const [position, setPosition] = useState<[number, number] | null>(null);
    const [icon, setIcon] = useState<any>(null);

    const [MapContainer, setMapContainer] = useState<any>(null);
    const [TileLayer, setTileLayer] = useState<any>(null);
    const [Marker, setMarker] = useState<any>(null);
    const [useMapEvents, setUseMapEvents] = useState<any>(null);
    const [L, setL] = useState<any>(null);

    // Chargements des éléments permettant l'affichage de la carte
    useEffect(() => {
        (async () => {
            const leaflet = await import("leaflet");
            const rl = await import("react-leaflet");

            setL(leaflet);
            setMapContainer(() => rl.MapContainer);
            setTileLayer(() => rl.TileLayer);
            setMarker(() => rl.Marker);
            setUseMapEvents(() => rl.useMapEvents);

            setIcon(
                new leaflet.Icon({
                    iconUrl: "https://maps.gstatic.com/mapfiles/api-3/images/spotlight-poi2.png",
                    iconSize: [27, 43],
                    iconAnchor: [13, 43],
                    popupAnchor: [0, -40],
                })
            );
        })();
    }, []);

    if (!MapContainer || !TileLayer || !useMapEvents || !L) return null;

    // Fonction HandleClick pour récupérer les coordonnées au click :
    const HandleClick = () => {
        useMapEvents({
            click(e: any) {
                const coords: [number, number] = [e.latlng.lat, e.latlng.lng];
                setPosition(coords);
                onSelect(coords[0], coords[1]);
            },
        });
        return position && Marker ? (
            <Marker position={position} icon={icon} />
        ) : null;
    };

    return (
        <MapContainer center={[48.8566, 2.3522]} zoom={12} style={{ height: "300px", width: "100%", borderRadius: "12px" }}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <HandleClick />
        </MapContainer>
    );
}
