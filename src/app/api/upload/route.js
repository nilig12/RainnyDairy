import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getUploadUrl } from "@/services/uploadService";

export async function POST(req) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const { uploadUrl, imageUrl } = await getUploadUrl(body);
    return NextResponse.json({ uploadUrl, imageUrl });
  } catch (err) {
    return NextResponse.json({ error: err.message || "Failed to generate upload URL" }, { status: err.status || 500 });
  }
}
