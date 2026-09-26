import { IncidentTable } from "@/components/admin/IncidentTable";

export default function AdminPage() {
  return (
    <main className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Admin</p>
          <h1 className="text-3xl font-bold">Live Incident Console</h1>
        </div>
      </div>
      <IncidentTable />
    </main>
  );
}
