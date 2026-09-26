"use client";

import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { governorate: "Tunis", water: 12, power: 8, roads: 5 },
  { governorate: "Sfax", water: 10, power: 5, roads: 4 },
  { governorate: "Sousse", water: 7, power: 6, roads: 2 },
];

export function HeatmapChart() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
        <h2 className="mb-4 text-lg font-semibold">Historical trend</h2>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="governorate" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip />
              <Legend />
              <Bar dataKey="water" fill="#60a5fa" />
              <Bar dataKey="power" fill="#fbbf24" />
              <Bar dataKey="roads" fill="#f87171" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
        <h2 className="mb-4 text-lg font-semibold">Spatial density</h2>
        <div className="h-72 rounded-xl bg-slate-950" />
      </div>
    </div>
  );
}
