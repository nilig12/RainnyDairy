import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/mongodb";
import User from "@/lib/models/User";

export async function registerUser({ name, email, password }) {
  if (!name || !email || !password) throw { status: 400, message: "All fields are required" };
  if (password.length < 6) throw { status: 400, message: "Password must be at least 6 characters" };

  await connectDB();
  const existing = await User.findOne({ email });
  if (existing) throw { status: 409, message: "Email already registered" };

  const hashed = await bcrypt.hash(password, 12);
  await User.create({ name, email, password: hashed });
}

export async function authorizeCredentials({ email, password }) {
  await connectDB();
  const user = await User.findOne({ email });
  if (!user || !user.password) throw new Error("Invalid email or password");
  const valid = await bcrypt.compare(password, user.password);
  if (!valid) throw new Error("Invalid email or password");
  return { id: user._id.toString(), name: user.name, email: user.email, role: user.role, avatar: user.avatar };
}

export async function upsertOAuthUser({ name, email, image, provider, providerId }) {
  await connectDB();
  const existing = await User.findOne({ email });
  if (!existing) {
    await User.create({ name, email, avatar: image || "", [`${provider}Id`]: providerId });
  }
}
