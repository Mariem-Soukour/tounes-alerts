"use client";

import { useTranslations } from "next-intl";
import { FloatingActionButton } from "@/components/report/FloatingActionButton";
import { GovernorateSearch } from "@/components/directory/GovernorateSearch";
import { LiveMapClient } from "@/components/map/LiveMapClient";

export default function HomePage() {
  const t = useTranslations();

  return (
    <main className="relative min-h-screen bg-slate-950 text-slate-50">
      <div className="flex flex-col gap-4 p-4 md:p-6">
        <header className="flex flex-col gap-3 rounded-2xl border border-slate-800 bg-slate-900/80 p-4 backdrop-blur md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">{t("app.brand")}</p>
            <h1 className="mt-1 text-2xl font-bold">{t("app.title")}</h1>
          </div>
          <div className="flex items-center gap-3">
            <a href="/ar" className="rounded-md border border-slate-700 px-3 py-2 text-sm">AR</a>
            <a href="/fr" className="rounded-md border border-slate-700 px-3 py-2 text-sm">FR</a>
            <a href="/en" className="rounded-md border border-slate-700 px-3 py-2 text-sm">EN</a>
            <a href="/ar/admin" className="rounded-md bg-cyan-500 px-3 py-2 text-sm font-semibold text-slate-950">{t("app.admin")}</a>
          </div>
        </header>

        <div className="grid gap-4 lg:grid-cols-[1.1fr_320px]">
          <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl">
            <LiveMapClient />
          </div>
          <aside className="space-y-4">
            <GovernorateSearch />
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
              <h2 className="text-lg font-semibold">{t("app.summary")}</h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                <li>• {t("app.summaryWater")}</li>
                <li>• {t("app.summaryPower")}</li>
                <li>• {t("app.summaryRoad")}</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
      <FloatingActionButton />
    </main>
  );
}