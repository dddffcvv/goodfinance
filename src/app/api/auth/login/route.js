import { NextResponse } from "next/server";
import { verifyUser } from "@/lib/auth";

export async function POST(req) {
  const { username, password } = await req.json();
  const user = await verifyUser(username, password);
  if (!user)
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });

  const res = NextResponse.json({ success: true, username });
  res.cookies.set("user", username, { httpOnly: true, path: "/" });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ success: true });
  res.cookies.set("user", "", { maxAge: 0, path: "/" });
  return res;
}
