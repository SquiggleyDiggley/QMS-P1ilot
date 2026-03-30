import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();
    const { email, password } = body ?? {};

    if (email === "admin@example.com" && password === "password") {
      return NextResponse.json({ ok: true, token: "demo-token" });
    }

    return NextResponse.json({ ok: false, message: "Invalid credentials" }, { status: 401 });
  } catch (error) {
    console.error("Login API error", error);
    return NextResponse.json({ ok: false, message: "Bad request" }, { status: 400 });
  }
}
