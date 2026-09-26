"use client";

import { useState } from "react";
import { governorates } from "@/lib/constants";

export function GovernorateSearch() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string>(governorates[0]);

  const filtered = governorates.filter((item) => item.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="space-y-3 rounded-2xl border border-slate-800 bg-slate-900 p-4">
      <label className="text-sm font-medium text-slate-200">Search governorate</label>
      <input value={query} onChange={(event) => setQuery(event.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2" placeholder="Search" />
      <div className="max-h-48 space-y-2 overflow-auto">
        {filtered.map((item) => (
          <button key={item} onClick={() => setSelected(item)} className={`block w-full rounded-lg px-3 py-2 text-left ${selected === item ? "bg-cyan-500/10 text-cyan-200" : "bg-slate-950 text-slate-200"}`}>
            {item}
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm text-slate-300">
        <p className="font-semibold text-slate-100">{selected}</p>
        <div className="mt-2 space-y-1">
          <div>Active: 4</div>
          <div>Water outages: 2</div>
          <div>Power outages: 1</div>
          <div>Road hazards: 1</div>
        </div>
      </div>
      <div className="grid gap-2">
        <a href="tel:198" className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm">Protection Civile: 198</a>
        <a href="tel:+21671234567" className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm">SONEDE: +216 71 234 567</a>
        <a href="tel:+21671234568" className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm">STEG: +216 71 234 568</a>
      </div>
    </div>
  );
}
