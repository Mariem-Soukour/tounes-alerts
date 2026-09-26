"use client";

import { useState } from "react";

export default function InviteAdminPage() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"moderator" | "super_admin">("moderator");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    setError(null);

    const res = await fetch("/api/admin/invite", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, role }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error ?? "Erreur");
      return;
    }

    setMessage(`✅ ${email} invité! El user ynajem y3amel compte men /login`);
    setEmail("");
  };

  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="mb-6 text-3xl font-bold">Inviter un administrateur</h1>

      <form onSubmit={submit} className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <div>
          <label className="mb-1 block text-sm text-slate-300">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="admin@exemple.tn"
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 focus:border-cyan-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm text-slate-300">Rôle</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as any)}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 focus:border-cyan-500 focus:outline-none"
          >
            <option value="moderator">Modérateur</option>
            <option value="super_admin">Super Admin</option>
          </select>
        </div>

        {error && (
          <div className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-300">{error}</div>
        )}
        {message && (
          <div className="rounded-lg bg-green-500/10 px-3 py-2 text-sm text-green-300">{message}</div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-cyan-500 py-2 font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:opacity-50"
        >
          {loading ? "Envoi..." : "Envoyer l'invitation"}
        </button>
      </form>

      <div className="mt-6 rounded-xl border border-slate-800 bg-slate-900 p-4 text-sm text-slate-400">
        <p className="mb-2 font-semibold text-slate-300">📋 Comment ça marche:</p>
        <ol className="list-decimal space-y-1 pl-5">
          <li>Zid email mte3 admin jdid hna</li>
          <li>El admin jdid ymchi l <code className="text-cyan-300">/ar/login</code></li>
          <li>Yklik "Créer compte" b nafs email + password</li>
          <li>El compte yet9bel automatiquement (7asb el invite)</li>
        </ol>
      </div>
    </main>
  );
}