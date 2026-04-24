import { NextResponse } from "next/server";
import { addComment } from "@/services/blogService";

export async function POST(req, { params }) {
  try {
    const body = await req.json();
    const blog = await addComment(params.slug, body);
    return NextResponse.json(blog);
  } catch (err) {
    return NextResponse.json({ error: err.message || "Failed to add comment" }, { status: err.status || 500 });
  }
}
