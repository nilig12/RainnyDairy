import { connectDB } from "@/lib/mongodb";
import User from "@/lib/models/User";

export async function getUserByEmail(email) {
  await connectDB();
  const user = await User.findOne({ email }).select("-password");
  if (!user) throw { status: 404, message: "User not found" };
  return user;
}

export async function updateUserProfile(email, { name, phone, dob, gender }) {
  await connectDB();
  return User.findOneAndUpdate(
    { email },
    { $set: { name, phone, dob, gender } },
    { new: true }
  ).select("-password");
}

export async function addUserAddress(email, { label, address, isDefault }) {
  if (!label || !address) throw { status: 400, message: "Label and address are required" };
  await connectDB();
  const user = await User.findOne({ email });
  if (isDefault) user.addresses.forEach((a) => (a.isDefault = false));
  user.addresses.push({ label, address, isDefault: isDefault || user.addresses.length === 0 });
  await user.save();
  return user.addresses;
}

export async function removeUserAddress(email, id) {
  await connectDB();
  const user = await User.findOneAndUpdate(
    { email },
    { $pull: { addresses: { _id: id } } },
    { new: true }
  );
  return user.addresses;
}
