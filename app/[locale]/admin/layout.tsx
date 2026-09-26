import { redirect } from "next/navigation";
import { createServerClient } from "@/lib/supabase/server";
import Link from "next/link";

export default async function AdminLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect(`/${locale}/login`);
  }

  const { data: profile } = await supabase
    .from("admin_profiles")
    .select("full_name, role")
    .eq("id", user.id)
    .single();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <nav className="border-b border-slate-800 bg-slate-900 px-6 py-3">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href={`/${locale}/admin`} className="text-lg font-bold">
              🛡️ Tounes Alerts Admin
            </Link>
            <Link href={`/${locale}/admin`} className="text-sm text-slate-300 hover:text-white">
              Signalements
            </Link>
            <Link href={`/${locale}/admin/invite`} className="text-sm text-slate-300 hover:text-white">
              Inviter Admin
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-slate-400">
              {profile?.full_name} · <span className="text-cyan-300">{profile?.role}</span>
            </span>
            <Link
              href={`/${locale}/logout`}
              className="rounded-lg bg-red-500/20 px-3 py-1 text-xs text-red-300 hover:bg-red-500/30"
            >
              Déconnexion
            </Link>
          </div>
        </div>
      </nav>
      {children}
    </div>
  );
}