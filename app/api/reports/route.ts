import { createHash } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { rateLimit } from "@/lib/rate-limit";
import { createServerClient } from "@/lib/supabase/server";
import { reportSchema } from "@/lib/validations/report-schema";

const sessionCookieName = "tounes_session_id";

function getClientIp(request: NextRequest) {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() ?? request.headers.get("x-real-ip") ?? "unknown";
}

function hashIp(ip: string) {
  return createHash("sha256").update(ip).digest("hex");
}

export async function POST(request: NextRequest) {
  const sessionId = request.cookies.get(sessionCookieName)?.value ?? crypto.randomUUID();
  const ipHash = hashIp(getClientIp(request));

  const sessionLimit = await rateLimit({ key: `reports:session:${sessionId}`, limit: 5, windowMs: 60 * 60 * 1000 });
  const ipLimit = await rateLimit({ key: `reports:ip:${ipHash}`, limit: 15, windowMs: 60 * 60 * 1000 });

  if (!sessionLimit.success || !ipLimit.success) {
    return NextResponse.json({ error: "Rate limit exceeded. Please wait before submitting more reports." }, { status: 429 });
  }

  const body = await request.json();
  const parsed = reportSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid submission" }, { status: 400 });
  }

  const supabase = await createServerClient();
  const { data, error } = await supabase
    .from("reports")
    .insert({
      type: parsed.data.type,
      description: parsed.data.description ?? null,
      status: "active",
      location: `POINT(${parsed.data.longitude} ${parsed.data.latitude})`,
      reporter_session_id: sessionId,
      reporter_ip_hash: ipHash,
      governorate_id: parsed.data.governorateId ?? null,
      municipality_id: parsed.data.municipalityId ?? null,
    })
    .select("id")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const response = NextResponse.json({ ok: true, reportId: data.id }, { status: 201 });
  response.cookies.set(sessionCookieName, sessionId, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 30,
    path: "/",
  });

  return response;
}
