import { connectDB } from "@/lib/mongodb";
import Blog from "@/lib/models/Blog";

export async function getBlogs({ search, tag, category } = {}) {
  await connectDB();
  const filter = { isActive: true };
  if (search)   filter.title    = { $regex: search, $options: "i" };
  if (tag)      filter.tags     = tag;
  if (category) filter.category = category;
  return Blog.find(filter).sort({ createdAt: -1 }).lean();
}

export async function getBlogBySlug(slug) {
  await connectDB();
  return Blog.findOne({ slug, isActive: true }).lean();
}

export async function createBlog(data) {
  await connectDB();
  return Blog.create(data);
}

export async function addComment(slug, comment) {
  await connectDB();
  const blog = await Blog.findOneAndUpdate(
    { slug },
    { $push: { comments: comment } },
    { new: true }
  ).lean();
  if (!blog) throw { status: 404, message: "Blog not found" };
  return blog;
}
