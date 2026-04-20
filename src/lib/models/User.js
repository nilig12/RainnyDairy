import mongoose from "mongoose";

const AddressSchema = new mongoose.Schema({
  label:     { type: String, default: "Home" },
  address:   { type: String, required: true },
  isDefault: { type: Boolean, default: false },
});

const UserSchema = new mongoose.Schema(
  {
    name:     { type: String, required: true },
    email:    { type: String, required: true, unique: true, lowercase: true },
    password: { type: String },           // null for OAuth users
    phone:    { type: String, default: "" },
    dob:      { type: String, default: "" },
    gender:   { type: String, default: "" },
    avatar:   { type: String, default: "" }, // S3/CloudFront URL
    role:     { type: String, enum: ["user", "admin"], default: "user" },
    addresses: [AddressSchema],
    // OAuth
    googleId: { type: String },
    githubId: { type: String },
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model("User", UserSchema);
