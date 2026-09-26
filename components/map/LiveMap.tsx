"use client";

import { useState } from "react";
import { MapContainer, TileLayer } from "react-leaflet";
import MarkerClusterGroup from "react-leaflet-cluster";
import { TUNISIA_CENTER } from "@/lib/constants";
import { useLiveReports } from "@/hooks/useLiveReports";
import { MapPin } from "@/components/map/MapPin";

export function LiveMap() {
  const [bounds, setBounds] = useState({ minLat: 30, maxLat: 38, minLng: 7, maxLng: 12 });
  const reports = useLiveReports(bounds);

  return (
    <MapContainer
      center={[TUNISIA_CENTER.lat, TUNISIA_CENTER.lng]}
      zoom={7}
      className="h-[72vh] w-full"
      scrollWheelZoom
      whenReady={() => {
        const viewport = (window as any).mapViewport ?? null;
        if (viewport) {
          setBounds({ minLat: viewport.minLat, maxLat: viewport.maxLat, minLng: viewport.minLng, maxLng: viewport.maxLng });
        }
      }}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution='&copy; OpenStreetMap contributors' />
      <MarkerClusterGroup>
        {reports.map((report) => (
          <MapPin key={report.id} report={report} />
        ))}
      </MarkerClusterGroup>
    </MapContainer>
  );
}
