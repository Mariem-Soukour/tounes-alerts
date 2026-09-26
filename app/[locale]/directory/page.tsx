import { GovernorateSearch } from "@/components/directory/GovernorateSearch";

export default function DirectoryPage() {
  return (
    <main className="min-h-screen bg-slate-950 p-6 text-slate-50">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-6 text-3xl font-bold">Directory</h1>
        <GovernorateSearch />
      </div>
    </main>
  );
}
