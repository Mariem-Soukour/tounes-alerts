"use client";

import dynamic from "next/dynamic";

const LiveMap = dynamic(() => import("./LiveMap").then((m) => m.LiveMap), {
  ssr: false,
  loading: () => (
    <div className="flex h-[72vh] w-full items-center justify-center bg-slate-900 text-slate-400">
      Loading map...
    </div>
  ),
});

export function LiveMapClient() {
  return <LiveMap />;
}