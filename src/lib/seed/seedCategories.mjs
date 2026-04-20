// Run with: node src/lib/seed/seedCategories.mjs

import mongoose from "mongoose";

const MONGODB_URI = "mongodb://localhost:27017/rainydairy";

const CategorySchema = new mongoose.Schema(
  {
    name:          { type: String, required: true, unique: true },
    slug:          { type: String, required: true, unique: true },
    icon:          { type: String, default: "" },
    subCategories: { type: [String], default: [] },
    productCount:  { type: Number, default: 0 },
    isActive:      { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Category = mongoose.models.Category || mongoose.model("Category", CategorySchema);

const CATEGORIES = [
  {
    name: "Milks & Dairies",
    slug: "milks-dairies",
    subCategories: ["Raw Milk", "Pasteurized Milk", "Toned Milk", "Double Toned Milk", "Flavored Milk", "Fortified Milk"],
    productCount: 11,
  },
  {
    name: "Sweets",
    slug: "sweets",
    subCategories: ["Ladoo", "Barfi", "Halwa", "Peda", "Gulab Jamun", "Rasgulla", "Kheer"],
    productCount: 13,
  },
  {
    name: "Baby Nutrition",
    slug: "baby-nutrition",
    subCategories: ["Infant Formula", "Follow-up Formula", "Growing-up Milk", "Organic Baby Food", "Cereal Mix"],
    productCount: 15,
  },
  {
    name: "Beverages",
    slug: "beverages",
    subCategories: ["Lassi", "Buttermilk", "Flavored Milk", "Milkshake", "Smoothie", "Cold Coffee"],
    productCount: 25,
  },
  {
    name: "Ice Cream",
    slug: "ice-cream",
    subCategories: ["Vanilla", "Chocolate", "Strawberry", "Butterscotch", "Mango", "Mixed Fruit"],
    productCount: 32,
  },
];

async function seed() {
  await mongoose.connect(MONGODB_URI);
  console.log("Connected to MongoDB");

  for (const cat of CATEGORIES) {
    await Category.findOneAndUpdate(
      { slug: cat.slug },
      { $set: cat },
      { upsert: true, new: true }
    );
    console.log(`✓ ${cat.name}`);
  }

  console.log("\nAll categories seeded!");
  await mongoose.disconnect();
}

seed().catch(console.error);
