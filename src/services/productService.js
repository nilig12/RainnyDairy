import { connectDB } from "@/lib/mongodb";
import Product from "@/lib/models/Product";

export async function getProducts({ category, search, sort } = {}) {
  await connectDB();

  const filter = { isActive: true };
  if (category) filter.category = { $regex: `^${category}$`, $options: "i" };
  if (search) filter.name = { $regex: search, $options: "i" };

  const sortMap = {
    "price-asc":  { price:  1 },
    "price-desc": { price: -1 },
    "rating":     { rating: -1 },
  };

  return Product.find(filter)
    .sort(sortMap[sort] || { createdAt: -1 })
    .lean();
}

export async function getProductBySlug(slug) {
  await connectDB();
  return Product.findOne({ slug, isActive: true }).lean();
}

export async function getFeaturedProducts(limit = 8) {
  await connectDB();
  return Product.find({ isActive: true })
    .sort({ rating: -1 })
    .limit(limit)
    .lean();
}

export async function createProduct(data) {
  await connectDB();
  return Product.create(data);
}

export async function updateProduct(slug, data) {
  await connectDB();
  const product = await Product.findOneAndUpdate({ slug }, { $set: data }, { new: true });
  if (!product) throw { status: 404, message: "Product not found" };
  return product;
}

export async function deleteProduct(slug) {
  await connectDB();
  await Product.findOneAndDelete({ slug });
}
