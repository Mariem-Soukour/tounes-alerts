"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { GeolocationPickerClient } from "@/components/report/GeolocationPickerClient";
import { reportSchema } from "@/lib/validations/report-schema";

const typeOptions = [
  { value: "water_outage", label: "Water outage", color: "bg-blue-500" },
  { value: "electricity_outage", label: "Power outage", color: "bg-yellow-500" },
  { value: "flooded_road", label: "Flooded road", color: "bg-red-500" },
] as const;

export function ReportForm({ onClose }: { onClose: () => void }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const form = useForm({
    resolver: zodResolver(reportSchema),
    defaultValues: { type: "water_outage", latitude: 34.0, longitude: 9.5, description: "" },
  });

  const selectedType = form.watch("type");

  const submit = async (values: any) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, latitude: Number(values.latitude), longitude: Number(values.longitude) }),
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      onClose();
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="space-y-4" onSubmit={form.handleSubmit(submit)}>
      <div className="grid grid-cols-3 gap-2">
        {typeOptions.map((option) => (
          <button
            key={option.value}
            type="button"
            className={`rounded-xl border px-3 py-3 text-sm font-medium ${selectedType === option.value ? "border-cyan-400 bg-cyan-500/10 text-cyan-200" : "border-slate-700 bg-slate-950 text-slate-300"}`}
            onClick={() => form.setValue("type", option.value as any)}
          >
            <span className={`mr-2 inline-block h-2.5 w-2.5 rounded-full ${option.color}`} />
            {option.label}
          </button>
        ))}
      </div>

      <div>
        <label className="mb-2 block text-sm text-slate-300">Location</label>
        <GeolocationPickerClient
          value={{ lat: form.watch("latitude"), lng: form.watch("longitude") }}
          onChange={(next) => {
            form.setValue("latitude", next.lat, { shouldDirty: true });
            form.setValue("longitude", next.lng, { shouldDirty: true });
          }}
        />
      </div>

      <div>
        <label className="mb-2 block text-sm text-slate-300">Description</label>
        <textarea maxLength={280} {...form.register("description")} className="min-h-[100px] w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2" />
      </div>

      <div className="flex items-center justify-between gap-3">
        <Button type="button" className="bg-slate-800 text-slate-100 hover:bg-slate-700" onClick={onClose}>Cancel</Button>
        <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Submitting..." : "Submit report"}</Button>
      </div>
    </form>
  );
}