"use client";

import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { MapContainer, Marker, TileLayer, useMapEvents } from "react-leaflet";

const markerIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

function MapBehavior({ value, onChange }: { value: { lat: number; lng: number }; onChange: (value: { lat: number; lng: number }) => void }) {
  useMapEvents({
    click(event) {
      onChange({ lat: event.latlng.lat, lng: event.latlng.lng });
    },
  });

  return <Marker position={[value.lat, value.lng]} icon={markerIcon} />;
}

export function GeolocationPicker({ value, onChange }: { value: { lat: number; lng: number }; onChange: (value: { lat: number; lng: number }) => void }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-800">
      <MapContainer center={[value.lat, value.lng]} zoom={7} style={{ height: 220, width: "100%" }} scrollWheelZoom>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution='&copy; OpenStreetMap contributors' />
        <MapBehavior value={value} onChange={onChange} />
      </MapContainer>
    </div>
  );
}
