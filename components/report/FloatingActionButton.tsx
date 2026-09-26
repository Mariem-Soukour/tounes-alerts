"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ReportModal } from "./ReportModal";

export function FloatingActionButton() {
  const [open, setOpen] = useState(false);

  const onClick = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        () => setOpen(true),
        () => setOpen(true),
        { timeout: 3000 }
      );
    } else {
      setOpen(true);
    }
  };

  return (
    <>
      <div className="fixed bottom-5 right-5 z-50">
        <Button
          className="h-16 w-16 rounded-full text-2xl shadow-2xl"
          onClick={onClick}
          aria-label="Report incident"
        >
          +
        </Button>
      </div>

      <ReportModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}