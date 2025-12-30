"use client";

import { useEffect, useState } from "react";
import "leaflet/dist/leaflet.css";

export default function ReportMap({ latitude, longitude }: any) {
    const [MapContainer, setMapContainer] = useState<any>(null);
    const [TileLayer, setTileLayer] = useState<any>(null);
    const [Marker, setMarker] = useState<any>(null);
    const [Popup, setPopup] = useState<any>(null);
    const [icon, setIcon] = useState<any>(null);

    useEffect(() => {
        (async () => {
            const leaflet = await import("leaflet");
            const rl = await import("react-leaflet");

            setMapContainer(() => rl.MapContainer);
            setTileLayer(() => rl.TileLayer);
            setMarker(() => rl.Marker);
            setPopup(() => rl.Popup);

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

    if (!MapContainer || !TileLayer || !Marker || !Popup || !icon) return null;

    return (
        <MapContainer
            center={[latitude, longitude]}
            zoom={15}
            style={{ height: "300px", width: "100%" }}
        >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <Marker position={[latitude, longitude]} icon={icon}>
                <Popup>Lieu du signalement</Popup>
            </Marker>
        </MapContainer>
    );
}
