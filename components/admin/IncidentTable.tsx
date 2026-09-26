"use client";

import { useEffect, useState, useCallback } from "react";
import { Card } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/client";

interface Incident {
  id: string;
  type: string;
  status: string;
  location: { coordinates: [number, number] } | null;
  governorate_id: number | null;
  description: string | null;
  confirmation_count: number;
  resolution_count: number;
  created_at: string;
}

export function IncidentTable() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const supabase = createClient();

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("reports")
      .select("id, type, status, location, governorate_id, description, confirmation_count, resolution_count, created_at")
      .order("created_at", { ascending: false })
      .limit(100);

    if (error) {
      console.error("Load error:", error);
      setMessage(`❌ Load: ${error.message}`);
    } else if (data) {
      setIncidents(data as unknown as Incident[]);
    }
    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    load();

    const channel = supabase
      .channel("admin_incidents")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "reports" },
        () => load()
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [supabase, load]);

  const updateStatus = async (id: string, status: string) => {
    setBusy(id);
    setMessage(null);
    const { error } = await supabase
      .from("reports")
      .update({ status })
      .eq("id", id);

    if (error) {
      console.error("Update error:", error);
      setMessage(`❌ Update: ${error.message}`);
    } else {
      setMessage(`✅ Status → ${status}`);
      await load();
    }
    setBusy(null);
  };

  const confirmIncident = async (id: string) => {
    setBusy(id);
    setMessage(null);
    const inc = incidents.find((i) => i.id === id);
    if (!inc) {
      setBusy(null);
      return;
    }

    const { error } = await supabase
      .from("reports")
      .update({ confirmation_count: inc.confirmation_count + 1 })
      .eq("id", id);

    if (error) {
      console.error("Confirm error:", error);
      setMessage(`❌ Confirm: ${error.message}`);
    } else {
      setMessage(`✅ Confirmation +1`);
      await load();
    }
    setBusy(null);
  };

  const deleteIncident = async (id: string) => {
    if (!confirm("Supprimer ce signalement ?")) return;
    setBusy(id);
    setMessage(null);
    const { error } = await supabase.from("reports").delete().eq("id", id);

    if (error) {
      console.error("Delete error:", error);
      setMessage(`❌ Delete: ${error.message}`);
    } else {
      setMessage("✅ Supprimé");
      await load();
    }
    setBusy(null);
  };

  return (
    <Card className="overflow-hidden">
      <div className="mb-4 flex items-center justify-between p-4">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-cyan-300">Admin</p>
          <h2 className="text-xl font-bold">Signalements ({incidents.length})</h2>
        </div>
        <button
          onClick={load}
          className="rounded-lg border border-slate-700 px-3 py-2 text-sm hover:bg-slate-800"
        >
          🔄 Refresh
        </button>
      </div>

      {message && (
        <div className="mx-4 mb-4 rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm">
          {message}
        </div>
      )}

      {loading ? (
        <p className="p-6 text-center text-slate-400">Chargement...</p>
      ) : incidents.length === 0 ? (
        <p className="p-6 text-center text-slate-400">Aucun signalement</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-950 text-slate-300">
              <tr>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Description</th>
                <th className="px-4 py-3 text-center">Confirmations</th>
                <th className="px-4 py-3 text-center">Résolutions</th>
                <th className="px-4 py-3">Time</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {incidents.map((inc) => (
                <tr key={inc.id} className="border-t border-slate-800 hover:bg-slate-800/60">
                  <td className="px-4 py-3 capitalize">{inc.type.replace(/_/g, " ")}</td>
                  <td className="px-4 py-3 text-slate-400">
                    {inc.description ?? "—"}
                  </td>
                  <td className="px-4 py-3 text-center font-semibold text-cyan-300">
                    {inc.confirmation_count}
                  </td>
                  <td className="px-4 py-3 text-center text-slate-400">
                    {inc.resolution_count}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-400">
                    {new Date(inc.created_at).toLocaleString()}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2 py-1 text-xs ${
                        inc.status === "active"
                          ? "bg-green-500/20 text-green-300"
                          : inc.status === "resolved"
                          ? "bg-slate-500/20 text-slate-300"
                          : "bg-yellow-500/20 text-yellow-300"
                      }`}
                    >
                      {inc.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => confirmIncident(inc.id)}
                        disabled={busy === inc.id}
                        className="rounded-lg bg-cyan-500/20 px-3 py-1 text-xs text-cyan-200 hover:bg-cyan-500/30 disabled:opacity-50"
                        title="Confirmer (+1)"
                      >
                        👍 Confirmer
                      </button>
                      <button
                        onClick={() => updateStatus(inc.id, "resolved")}
                        disabled={busy === inc.id || inc.status === "resolved"}
                        className="rounded-lg bg-green-500/20 px-3 py-1 text-xs text-green-200 hover:bg-green-500/30 disabled:opacity-50"
                        title="Marquer résolu"
                      >
                        ✅ Résoudre
                      </button>
                      <button
                        onClick={() => deleteIncident(inc.id)}
                        disabled={busy === inc.id}
                        className="rounded-lg bg-red-500/20 px-3 py-1 text-xs text-red-200 hover:bg-red-500/30 disabled:opacity-50"
                        title="Supprimer"
                      >
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}