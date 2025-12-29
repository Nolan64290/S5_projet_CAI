"use client";

import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import { useState } from "react";
import L from "leaflet";

// Apparence du marqueur de la position
const markerIcon = new L.Icon({
    iconUrl: "https://maps.gstatic.com/mapfiles/api-3/images/spotlight-poi2.png",
    iconSize: [27, 43],
    iconAnchor: [13, 43],
    popupAnchor: [0, -40],
});

export default function MapPicker({ onSelect }: any) {
    const [position, setPosition] = useState<[number, number] | null>(null);

    // Fonction HandleClick pour récupérer les coordonnées au click :
    const HandleClick = () => {
        useMapEvents({
            click(e) {
                const coords: [number, number] = [e.latlng.lat, e.latlng.lng];
                setPosition(coords);
                console.log(coords);
                onSelect(coords[0], coords[1]);
            },
        });
        return null;
    };

    return (
        <MapContainer center={[48.8566, 2.3522]} zoom={12} style={{ height: "300px", width: "100%", borderRadius: "12px" }}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <HandleClick />{position && <Marker position={position} icon={markerIcon} />}
        </MapContainer>
    );
}
