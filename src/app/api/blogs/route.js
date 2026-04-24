import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getBlogs, createBlog } from "@/services/blogService";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const search   = searchParams.get("search")   || "";
    const tag      = searchParams.get("tag")      || "";
    const category = searchParams.get("category") || "";
    const blogs = await getBlogs({ search, tag, category });
    return NextResponse.json(blogs);
  } catch {
    return NextResponse.json({ error: "Failed to fetch blogs" }, { status: 500 });
  }
}

export async function POST(req) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "admin")
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  try {
    const body = await req.json();
    const blog = await createBlog(body);
    return NextResponse.json(blog, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: err.message || "Failed to create blog" }, { status: err.status || 500 });
  }
}
