import { connectDB } from "@/lib/mongodb";
import Category from "@/lib/models/Category";

export async function getActiveCategories() {
  await connectDB();
  return Category.find({ isActive: true }).sort({ name: 1 });
}

export async function getCategoryBySlug(slug) {
  await connectDB();
  return Category.findOne({ slug });
}

export async function createCategory({ name, subCategories, icon }) {
  if (!name) throw { status: 400, message: "Name is required" };
  const slug = name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
  await connectDB();
  const existing = await Category.findOne({ slug });
  if (existing) throw { status: 409, message: "Category already exists" };
  return Category.create({ name, slug, subCategories: subCategories || [], icon: icon || "" });
}

export async function updateCategory(slug, fields) {
  await connectDB();
  const category = await Category.findOneAndUpdate({ slug }, { $set: fields }, { new: true });
  if (!category) throw { status: 404, message: "Not found" };
  return category;
}

export async function deleteCategory(slug) {
  await connectDB();
  await Category.findOneAndDelete({ slug });
}
