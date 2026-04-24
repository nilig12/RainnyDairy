import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
  // ── Listing fields ──
  name:        { type: String, required: true },
  slug:        { type: String, required: true, unique: true },
  category:    { type: String, required: true },
  price:       { type: Number, required: true },
  oldPrice:    { type: Number },
  discount:    { type: String },
  rating:      { type: Number, default: 0 },
  desc:        { type: String },
  img:         { type: String },
  bg:          { type: String, default: "#f5f5f5" },

  // ── Detail page ──
  thumbnails:  { type: [String], default: [] },
  sizes:       { type: [String], default: [] },
  defaultSize: { type: String },
  type:        { type: String },
  sku:         { type: String },
  mfg:         { type: String },
  stock:       { type: String },
  life:        { type: String },
  tags:        { type: [String], default: [] },

  // ── Description tab ──
  description:     { type: String },
  nutritionTitle:  { type: String },
  nutritionIntro:  { type: String },
  nutritionItems:  { type: [String], default: [] },
  nutritionOutro:  { type: String },
  benefits:        { type: [{ title: String, text: String }], default: [] },
  usesTitle:       { type: String },
  usesIntro:       { type: String },
  usesList:        { type: [String], default: [] },
  conclusion:      { type: String },

  // ── Additional info tab ──
  additionalInfo: {
    weight:     String,
    dimensions: String,
    material:   String,
    origin:     String,
  },

  // ── Vendor tab ──
  vendor: {
    name:     String,
    location: String,
    since:    String,
    contact:  String,
  },

  // ── Reviews ──
  reviews: [
    {
      user:    { type: String },
      email:   { type: String },
      avatar:  { type: String, default: "" },
      rating:  { type: Number },
      comment: { type: String },
      date:    { type: Date, default: Date.now },
    }
  ],
  reviewCount: { type: Number, default: 0 },

  isActive: { type: Boolean, default: true },
}, { timestamps: true });

delete mongoose.models.Product;
export default mongoose.model("Product", ProductSchema);
