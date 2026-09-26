"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function AnnouncementComposer() {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [severity, setSeverity] = useState("info");

  const submit = async () => {
    const response = await fetch("/api/announcements", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, message, severity, governorate_ids: [1, 2] }),
    });

    if (response.ok) {
      setTitle("");
      setMessage("");
    }
  };

  return (
    <div className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900 p-4">
      <input value={title} onChange={(event) => setTitle(event.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2" placeholder="Title" />
      <textarea value={message} onChange={(event) => setMessage(event.target.value)} className="min-h-[120px] w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2" placeholder="Broadcast message" />
      <select value={severity} onChange={(event) => setSeverity(event.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2">
        <option value="info">Info</option>
        <option value="warning">Warning</option>
        <option value="critical">Critical</option>
      </select>
      <Button onClick={submit}>Send broadcast</Button>
    </div>
  );
}
