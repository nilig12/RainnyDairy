import { NextResponse } from "next/server";
import { getBlogBySlug } from "@/services/blogService";

export async function GET(req, { params }) {
  try {
    const blog = await getBlogBySlug(params.slug);
    if (!blog) return NextResponse.json({ error: "Blog not found" }, { status: 404 });
    return NextResponse.json(blog);
  } catch {
    return NextResponse.json({ error: "Failed to fetch blog" }, { status: 500 });
  }
}
