"use client";

export function useReportMutation() {
  return {
    mutateAsync: async (payload: unknown) => {
      const response = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Report submission failed");
      }

      return response.json();
    },
  };
}
