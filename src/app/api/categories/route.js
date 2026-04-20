import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { connectDB } from "@/lib/mongodb";
import Category from "@/lib/models/Category";

// GET /api/categories — public, returns all active categories
export async function GET() {
  await connectDB();
  const categories = await Category.find({ isActive: true }).sort({ name: 1 });
  return NextResponse.json(categories);
}

// POST /api/categories — admin only
export async function POST(req) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "admin")
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { name, subCategories, icon } = await req.json();
  if (!name) return NextResponse.json({ error: "Name is required" }, { status: 400 });

  const slug = name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");

  await connectDB();

  const existing = await Category.findOne({ slug });
  if (existing) return NextResponse.json({ error: "Category already exists" }, { status: 409 });

  const category = await Category.create({ name, slug, subCategories: subCategories || [], icon: icon || "" });
  return NextResponse.json(category, { status: 201 });
}
