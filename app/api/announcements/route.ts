import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const body = await request.json();

  if (!body.title || !body.message) {
    return NextResponse.json({ error: "Invalid announcement payload" }, { status: 400 });
  }

  return NextResponse.json({ ok: true, announcement: { id: crypto.randomUUID(), ...body } }, { status: 201 });
}
