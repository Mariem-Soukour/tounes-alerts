"use client";

import { Card } from "@/components/ui/card";
import { ReportForm } from "@/components/report/ReportForm";

export function ReportModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4">
      <Card className="w-full max-w-2xl p-4">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold">New report</h2>
          <button onClick={onClose} className="rounded-lg bg-slate-800 px-2 py-1 text-sm">Close</button>
        </div>
        <ReportForm onClose={onClose} />
      </Card>
    </div>
  );
}