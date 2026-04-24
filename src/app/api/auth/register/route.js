import { NextResponse } from "next/server";
import { registerUser } from "@/services/authService";

export async function POST(req) {
  try {
    const body = await req.json();
    await registerUser(body);
    return NextResponse.json({ message: "Account created successfully" }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: err.message || "Server error" }, { status: err.status || 500 });
  }
}
