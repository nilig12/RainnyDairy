import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { connectDB } from "@/lib/mongodb";
import User from "@/lib/models/User";

// POST /api/users/addresses — add new address
export async function POST(req) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { label, address, isDefault } = await req.json();
  if (!label || !address)
    return NextResponse.json({ error: "Label and address are required" }, { status: 400 });

  await connectDB();
  const user = await User.findOne({ email: session.user.email });

  // If isDefault, unset all others
  if (isDefault) user.addresses.forEach((a) => (a.isDefault = false));

  user.addresses.push({ label, address, isDefault: isDefault || user.addresses.length === 0 });
  await user.save();

  return NextResponse.json(user.addresses);
}

// DELETE /api/users/addresses — remove by _id
export async function DELETE(req) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await req.json();
  await connectDB();

  const user = await User.findOneAndUpdate(
    { email: session.user.email },
    { $pull: { addresses: { _id: id } } },
    { new: true }
  );

  return NextResponse.json(user.addresses);
}
