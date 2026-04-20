import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { connectDB } from "@/lib/mongodb";
import Category from "@/lib/models/Category";

// GET /api/categories/[slug]
export async function GET(req, { params }) {
  await connectDB();
  const category = await Category.findOne({ slug: params.slug });
  if (!category) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(category);
}

// PUT /api/categories/[slug] — admin only
export async function PUT(req, { params }) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "admin")
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { name, subCategories, icon, isActive } = await req.json();
  await connectDB();

  const category = await Category.findOneAndUpdate(
    { slug: params.slug },
    { $set: { name, subCategories, icon, isActive } },
    { new: true }
  );
  if (!category) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(category);
}

// DELETE /api/categories/[slug] — admin only
export async function DELETE(req, { params }) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "admin")
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  await connectDB();
  await Category.findOneAndDelete({ slug: params.slug });
  return NextResponse.json({ message: "Deleted successfully" });
}
