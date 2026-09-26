import { NextRequest, NextResponse } from "next/server";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const sessionId = request.cookies.get("tounes_session_id")?.value ?? crypto.randomUUID();
  const body = await request.json();

  const result = await rateLimit({ key: `votes:session:${sessionId}`, limit: 20, windowMs: 60 * 60 * 1000 });
  if (!result.success) {
    return NextResponse.json({ error: "Vote rate limit exceeded." }, { status: 429 });
  }

  return NextResponse.json({ ok: true, vote: { id, type: body.type === "confirm" ? 1 : -1 } });
}
