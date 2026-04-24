import mongoose from "mongoose";

const CommentSchema = new mongoose.Schema({
  name:   { type: String, required: true },
  email:  { type: String, required: true },
  topic:  { type: String },
  text:   { type: String, required: true },
  avatar: { type: String, default: "" },
  date:   { type: Date, default: Date.now },
});

const BlogSchema = new mongoose.Schema({
  slug:      { type: String, required: true, unique: true },
  title:     { type: String, required: true },
  excerpt:   { type: String },
  author:    { type: String, default: "Admin" },
  date:      { type: String },
  image:     { type: String },
  body:      { type: String },
  quote:     { type: String },
  bodyExtra: { type: String },
  tags:      { type: [String], default: [] },
  category:  { type: String },
  isActive:  { type: Boolean, default: true },
  comments:  { type: [CommentSchema], default: [] },
}, { timestamps: true });

export default mongoose.models.Blog || mongoose.model("Blog", BlogSchema);
