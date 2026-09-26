"use client";

import { useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LogoutPage() {
  const router = useRouter();
  const params = useParams();
  const locale = params.locale as string;

  useEffect(() => {
    (async () => {
      const supabase = createClient();
      await supabase.auth.signOut();
      router.push(`/${locale}/login`);
    })();
  }, [router, locale]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950">
      <p className="text-slate-400">Déconnexion...</p>
    </main>
  );
}