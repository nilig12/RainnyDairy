import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { addUserAddress, removeUserAddress } from "@/services/userService";

export async function POST(req) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const addresses = await addUserAddress(session.user.email, body);
    return NextResponse.json(addresses);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: err.status || 400 });
  }
}

export async function DELETE(req) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await req.json();
  const addresses = await removeUserAddress(session.user.email, id);
  return NextResponse.json(addresses);
}
