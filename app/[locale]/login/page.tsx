"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState<"login" | "register" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const router = useRouter();
  const params = useParams();
  const locale = (params.locale as string) ?? "ar";
  const supabase = createClient();

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading("login");
    setError(null);
    setMessage(null);

    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });

      if (error) {
        setError(error.message);
        return;
      }

      router.push(`/${locale}/admin`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur inconnue");
    } finally {
      setLoading(null);
    }
  };

  const register = async () => {
    setLoading("register");
    setError(null);
    setMessage(null);

    try {
      // 1. Créer le compte
      const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: email } },
      });

      if (signUpError) {
        setError(signUpError.message);
        return;
      }

      if (!signUpData.user) {
        setError("Erreur: aucun utilisateur créé");
        return;
      }

      // 2. Verifi elli session mawjouda
      const { data: sessionData } = await supabase.auth.getSession();

      if (sessionData.session) {
        // Session active → redirect
        router.push(`/${locale}/admin`);
        return;
      }

      // 3. Sinon → login manually
      const { error: loginError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (loginError) {
        setMessage(
          "✅ Compte créé! Ama lazem t'akked email mte3ek, wala sakker 'Confirm email' f Supabase."
        );
        return;
      }

      router.push(`/${locale}/admin`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur inconnue");
    } finally {
      setLoading(null);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 p-4">
      <div className="w-full max-w-md">
        <Link
          href={`/${locale}`}
          className="mb-4 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-cyan-300"
        >
          <span className="text-lg">←</span>
          <span>Retour à la carte / رجوع للخريطة</span>
        </Link>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h1 className="mb-1 text-2xl font-bold text-slate-50">Admin Login</h1>
          <p className="mb-6 text-sm text-slate-400">Tounes Alerts</p>

          <form onSubmit={login} className="space-y-4">
            <div>
              <label className="mb-1 block text-sm text-slate-300">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 focus:border-cyan-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm text-slate-300">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 focus:border-cyan-500 focus:outline-none"
              />
            </div>

            {error && (
              <div className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-300">
                ❌ {error}
              </div>
            )}
            {message && (
              <div className="rounded-lg bg-yellow-500/10 px-3 py-2 text-sm text-yellow-200">
                {message}
              </div>
            )}

            <div className="flex gap-2">
              <button
                type="button"
                onClick={register}
                disabled={loading !== null}
                className="flex-1 rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 disabled:opacity-50"
              >
                {loading === "register" ? "..." : "Créer compte"}
              </button>
              <button
                type="submit"
                disabled={loading !== null}
                className="flex-1 rounded-lg bg-cyan-500 py-2 font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:opacity-50"
              >
                {loading === "login" ? "..." : "Login"}
              </button>
            </div>

            <p className="text-center text-xs text-slate-500">
              Le 1er compte devient automatiquement Super Admin
            </p>
          </form>
        </div>
      </div>
    </main>
  );
}