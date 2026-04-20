import mongoose from "mongoose";

const CategorySchema = new mongoose.Schema(
  {
    name:           { type: String, required: true, unique: true, trim: true },
    slug:           { type: String, required: true, unique: true, lowercase: true },
    icon:           { type: String, default: "" },          // S3/CloudFront URL
    subCategories:  { type: [String], default: [] },
    productCount:   { type: Number, default: 0 },
    isActive:       { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.models.Category || mongoose.model("Category", CategorySchema);
