"use client";

import dynamic from "next/dynamic";

const GeolocationPicker = dynamic(
  () => import("./GeolocationPicker").then((m) => m.GeolocationPicker),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-48 w-full items-center justify-center rounded-xl bg-slate-800 text-sm text-slate-400">
        Loading map...
      </div>
    ),
  }
);

interface Props {
  value: { lat: number; lng: number };
  onChange: (next: { lat: number; lng: number }) => void;
}

export function GeolocationPickerClient(props: Props) {
  return <GeolocationPicker {...props} />;
}