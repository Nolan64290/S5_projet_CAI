"use client";

import dynamic from "next/dynamic";
import L from "leaflet";

// Import dynamique pour les éléments permettant l'affichage de la carte
const MapContainer = dynamic(
    () => import("react-leaflet").then((mod) => mod.MapContainer),
    { ssr: false }
);
const TileLayer = dynamic(
    () => import("react-leaflet").then((mod) => mod.TileLayer),
    { ssr: false }
);
const Marker = dynamic(
    () => import("react-leaflet").then((mod) => mod.Marker),
    { ssr: false }
);
const Popup = dynamic(
    () => import("react-leaflet").then((mod) => mod.Popup),
    { ssr: false }
);

// Apparence du marqueur de la position
const markerIcon = L.icon({
    iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
});

export default function ReportMap({ latitude, longitude }: any) {
    return (
        <MapContainer
            center={[latitude, longitude]}
            zoom={15}
            style={{ height: "300px", width: "100%" }}
        >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <Marker position={[latitude, longitude]} icon={markerIcon}>
                <Popup>Lieu du signalement</Popup>
            </Marker>
        </MapContainer>
    );
}
