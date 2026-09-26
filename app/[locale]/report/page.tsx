"use client";

import { ReportModal } from "@/components/report/ReportModal";

export default function ReportPage() {
  return <ReportModal open onClose={() => window.history.back()} />;
}
