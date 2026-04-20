import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getPresignedUploadUrl } from "@/lib/s3";

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { folder = "products", fileName, fileType } = await req.json();

    if (!fileName || !fileType)
      return NextResponse.json({ error: "fileName and fileType are required" }, { status: 400 });

    const { uploadUrl, imageUrl } = await getPresignedUploadUrl(folder, fileName, fileType);
    return NextResponse.json({ uploadUrl, imageUrl });
  } catch (err) {
    return NextResponse.json({ error: "Failed to generate upload URL" }, { status: 500 });
  }
}
