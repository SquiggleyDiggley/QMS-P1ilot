import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, password } = body ?? {};

    // Demo-only authentication: replace with real auth in production
    if (email === "admin@example.com" && password === "password") {
      return NextResponse.json({ ok: true, token: "demo-token" });
    }

    return NextResponse.json({ ok: false, message: "Invalid credentials" }, { status: 401 });
  } catch (err) {
    return NextResponse.json({ ok: false, message: "Bad request" }, { status: 400 });
  }
}
