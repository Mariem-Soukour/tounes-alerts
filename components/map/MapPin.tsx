"use client";

import L from "leaflet";
import { formatDistanceToNowStrict } from "date-fns";
import { Marker, Popup } from "react-leaflet";
import { reportColors } from "@/lib/constants";
import { VoteButtons } from "@/components/verification/VoteButtons";

export function MapPin({ report }: { report: any }) {
  const color = reportColors[report.type as keyof typeof reportColors] ?? "#38bdf8";

  const icon = L.divIcon({
    className: "",
    html: `<div style="background:${color}; border:2px solid white; width:18px; height:18px; border-radius:9999px; box-shadow:0 0 0 8px rgba(255,255,255,.08);"></div>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
  });

  return (
    <Marker position={[report.latitude, report.longitude]} icon={icon}>
      <Popup>
        <div className="space-y-2 text-sm text-slate-900">
          <div className="font-bold capitalize">{report.type.replace("_", " ")}</div>
          <div>{formatDistanceToNowStrict(new Date(report.created_at), { addSuffix: true })}</div>
          <div>Confirmations: {report.confirmation_count}</div>
          <VoteButtons reportId={report.id} />
        </div>
      </Popup>
    </Marker>
  );
}
