"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FaGoogle, FaGithub } from "react-icons/fa";
import HeroBg from "@/assets/images/Herobg.jpg";

const PERKS = [
  { icon: "🚚", text: "Free delivery on first order" },
  { icon: "🥛", text: "100% fresh & organic products" },
  { icon: "⭐", text: "Exclusive member deals & offers" },
  { icon: "🔒", text: "Secure & private account" },
];

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm]       = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirm) return setError("Passwords do not match");
    if (form.password.length < 6) return setError("Password must be at least 6 characters");

    setLoading(true);
    const res  = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: form.name, email: form.email, password: form.password }),
    });
    const data = await res.json();
    if (!res.ok) { setLoading(false); return setError(data.error || "Registration failed"); }

    await signIn("credentials", { email: form.email, password: form.password, redirect: false });
    router.push("/");
  };

  return (
    <main className="w-full min-h-screen flex">

      {/* ── Left: Branded Panel ── */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col items-center justify-center p-12 overflow-hidden">
        <Image src={HeroBg} alt="Ranny Dairy Farm" fill className="object-cover object-center" />
        <div className="absolute inset-0 bg-[#2D1B14]/75" />

        <div className="relative z-10 flex flex-col items-center gap-8 max-w-md w-full">
          <Image src="/images/logo.png" alt="Ranny Dairy" width={160} height={56}
            className="object-contain brightness-0 invert" />

          <div className="text-center">
            <h1 className="text-4xl font-black text-white leading-tight mb-3">
              Join the <span className="text-yellow-400">Ranny Dairy</span> Family
            </h1>
            <p className="text-gray-300 text-sm leading-relaxed">
              Create your free account and enjoy farm-fresh dairy delivered to your door.
            </p>
          </div>

          {/* Perks list */}
          <div className="w-full flex flex-col gap-3 mt-2">
            {PERKS.map((p) => (
              <div key={p.text} className="flex items-center gap-3 bg-white/10 rounded-xl px-4 py-3">
                <span className="text-xl">{p.icon}</span>
                <span className="text-white text-sm font-medium">{p.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Right: Form Panel ── */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-gray-50 px-6 py-12">
        <div className="w-full max-w-md">

          {/* Mobile logo */}
          <div className="flex justify-center mb-8 lg:hidden">
            <Image src="/images/logo.png" alt="Ranny Dairy" width={140} height={48} className="object-contain" />
          </div>

          {/* Header */}
          <div className="mb-8">
            <h2 className="text-3xl font-black text-gray-900">Create account ✨</h2>
            <p className="text-gray-500 text-sm mt-1">Join thousands of happy Ranny Dairy customers</p>
          </div>

          {/* Social Buttons */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <Button type="button" variant="outline"
              className="h-11 flex items-center gap-2 font-semibold border-gray-200 hover:border-red-300 hover:bg-red-50"
              onClick={() => signIn("google", { callbackUrl: "/" })}>
              <FaGoogle className="text-red-500 text-base" /> Google
            </Button>
            <Button type="button" variant="outline"
              className="h-11 flex items-center gap-2 font-semibold border-gray-200 hover:border-gray-400 hover:bg-gray-100"
              onClick={() => signIn("github", { callbackUrl: "/" })}>
              <FaGithub className="text-gray-900 text-base" /> GitHub
            </Button>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-xs text-gray-400 font-medium">or register with email</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {error && (
              <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                {error}
              </div>
            )}

            {/* Name + Email side by side */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="name" className="text-sm font-semibold text-gray-700">Full Name</Label>
                <Input id="name" type="text" placeholder="Your name"
                  value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="h-12 rounded-xl border-gray-200 focus-visible:border-yellow-400 bg-white"
                  required />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="email" className="text-sm font-semibold text-gray-700">Email</Label>
                <Input id="email" type="email" placeholder="you@email.com"
                  value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="h-12 rounded-xl border-gray-200 focus-visible:border-yellow-400 bg-white"
                  required />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="password" className="text-sm font-semibold text-gray-700">Password</Label>
              <Input id="password" type="password" placeholder="Min. 6 characters"
                value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="h-12 rounded-xl border-gray-200 focus-visible:border-yellow-400 bg-white"
                required />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="confirm" className="text-sm font-semibold text-gray-700">Confirm Password</Label>
              <Input id="confirm" type="password" placeholder="Repeat password"
                value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })}
                className="h-12 rounded-xl border-gray-200 focus-visible:border-yellow-400 bg-white"
                required />
            </div>

            {/* Password strength indicator */}
            {form.password && (
              <div className="flex gap-1.5">
                {[1,2,3,4].map((i) => (
                  <div key={i} className={`h-1 flex-1 rounded-full transition-colors ${
                    form.password.length >= i * 3
                      ? i <= 1 ? "bg-red-400" : i <= 2 ? "bg-yellow-400" : i <= 3 ? "bg-blue-400" : "bg-green-500"
                      : "bg-gray-200"
                  }`} />
                ))}
              </div>
            )}

            <Button type="submit" disabled={loading}
              className="w-full h-12 bg-[#2D1B14] hover:bg-black text-white font-bold rounded-xl mt-1 text-base">
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                  </svg>
                  Creating account...
                </span>
              ) : "Create Account →"}
            </Button>

            <p className="text-xs text-gray-400 text-center">
              By creating an account you agree to our{" "}
              <Link href="#" className="text-[#2D1B14] hover:underline">Terms</Link> &{" "}
              <Link href="#" className="text-[#2D1B14] hover:underline">Privacy Policy</Link>
            </p>
          </form>

          <p className="text-sm text-center text-gray-500 mt-5">
            Already have an account?{" "}
            <Link href="/login" className="text-[#2D1B14] font-bold hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
