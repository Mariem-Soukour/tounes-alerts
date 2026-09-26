"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export function VoteButtons({ reportId }: { reportId: string }) {
  const [voted, setVoted] = useState(false);

  useEffect(() => {
    const key = `vote:${reportId}`;
    setVoted(Boolean(localStorage.getItem(key)));
  }, [reportId]);

  const vote = async (type: "confirm" | "resolved") => {
    const key = `vote:${reportId}`;
    if (localStorage.getItem(key)) return;

    const response = await fetch(`/api/reports/${reportId}/vote`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type }),
    });

    if (response.ok) {
      localStorage.setItem(key, type);
      setVoted(true);
    }
  };

  return (
    <div className="flex gap-2">
      <Button disabled={voted} className="bg-emerald-500 text-slate-950" onClick={() => vote("confirm")}>Confirm</Button>
      <Button disabled={voted} className="bg-amber-400 text-slate-950" onClick={() => vote("resolved")}>Resolved</Button>
    </div>
  );
}
