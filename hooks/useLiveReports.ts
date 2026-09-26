"use client";

import { useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export type LiveReport = {
  id: string;
  type: "water_outage" | "electricity_outage" | "flooded_road";
  status: "active" | "resolved" | "expired" | "pending_review";
  latitude: number;
  longitude: number;
  created_at: string;
  confirmation_count: number;
  resolution_count: number;
  description?: string;
};

export function useLiveReports(bounds?: { minLat: number; maxLat: number; minLng: number; maxLng: number }) {
  const [reports, setReports] = useState<LiveReport[]>([]);

  useEffect(() => {
    const filterByBounds = (report: LiveReport) => {
      if (!bounds) return true;
      return (
        report.latitude >= bounds.minLat &&
        report.latitude <= bounds.maxLat &&
        report.longitude >= bounds.minLng &&
        report.longitude <= bounds.maxLng
      );
    };

    const seed = [
      { id: "demo-1", type: "water_outage", status: "active", latitude: 36.8, longitude: 10.18, created_at: new Date().toISOString(), confirmation_count: 10, resolution_count: 2, description: "Water outage in the city center" },
      { id: "demo-2", type: "electricity_outage", status: "active", latitude: 35.8, longitude: 10.64, created_at: new Date(Date.now() - 120000).toISOString(), confirmation_count: 7, resolution_count: 1, description: "Power interruption across district" },
      { id: "demo-3", type: "flooded_road", status: "resolved", latitude: 34.75, longitude: 10.75, created_at: new Date(Date.now() - 600000).toISOString(), confirmation_count: 5, resolution_count: 4, description: "Flooded access road cleared" },
    ] as LiveReport[];

    setReports(seed.filter(filterByBounds));

    const supabase = createClient();
    if (!supabase) return;

    const channel = supabase.channel("reports-live");
    channel
      .on("postgres_changes", { event: "*", schema: "public", table: "reports" }, (payload) => {
        const next = payload.new as Partial<LiveReport>;
        const report = {
          id: String(next.id ?? crypto.randomUUID()),
          type: (next.type as LiveReport["type"]) ?? "water_outage",
          status: (next.status as LiveReport["status"]) ?? "active",
          latitude: Number(next.latitude ?? 34.0),
          longitude: Number(next.longitude ?? 9.5),
          created_at: String(next.created_at ?? new Date().toISOString()),
          confirmation_count: Number(next.confirmation_count ?? 1),
          resolution_count: Number(next.resolution_count ?? 0),
          description: next.description ?? undefined,
        } as LiveReport;

        setReports((current) => {
          const nextList = [...current];
          const index = nextList.findIndex((item) => item.id === report.id);
          if (index >= 0) {
            nextList[index] = report;
          } else if (filterByBounds(report)) {
            nextList.push(report);
          }
          return nextList.filter((item) => filterByBounds(item));
        });
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [bounds]);

  return useMemo(() => reports, [reports]);
}
