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

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm]       = useState({ email: "", password: "" });
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const res = await signIn("credentials", {
      email: form.email, password: form.password, redirect: false,
    });
    setLoading(false);
    if (res?.error) return setError("Invalid email or password");
    router.push("/");
  };

  return (
    <main className="w-full min-h-screen flex">

      {/* ── Left: Branded Panel ── */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col items-center justify-center p-12 overflow-hidden">
        {/* Background image */}
        <Image src={HeroBg} alt="Ranny Dairy Farm" fill className="object-cover object-center" />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-[#2D1B14]/75" />

        {/* Content */}
        <div className="relative z-10 text-center flex flex-col items-center gap-6 max-w-md">
          <Image src="/images/logo.png" alt="Ranny Dairy" width={160} height={56}
            className="object-contain brightness-0 invert" />

          <h1 className="text-4xl font-black text-white leading-tight">
            Fresh Dairy,<br />
            <span className="text-yellow-400">Delivered Daily</span>
          </h1>
          <p className="text-gray-300 text-sm leading-relaxed">
            Pure milk, organic products and farm-fresh goodness straight from our farm to your doorstep.
          </p>

          {/* Stats */}
          <div className="flex items-center gap-8 mt-4">
            {[["14k+", "Happy Clients"], ["100%", "Organic"], ["30min", "Delivery"]].map(([val, lbl]) => (
              <div key={lbl} className="text-center">
                <p className="text-yellow-400 font-black text-2xl">{val}</p>
                <p className="text-gray-300 text-xs mt-0.5">{lbl}</p>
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
            <h2 className="text-3xl font-black text-gray-900">Welcome back 👋</h2>
            <p className="text-gray-500 text-sm mt-1">Sign in to your Ranny Dairy account</p>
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
            <span className="text-xs text-gray-400 font-medium">or continue with email</span>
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

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="email" className="text-sm font-semibold text-gray-700">Email address</Label>
              <Input id="email" type="email" placeholder="you@example.com"
                value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="h-12 rounded-xl border-gray-200 focus-visible:border-yellow-400 focus-visible:ring-yellow-400/20 bg-white"
                required />
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-sm font-semibold text-gray-700">Password</Label>
                <Link href="#" className="text-xs text-[#2D1B14] hover:underline font-medium">Forgot password?</Link>
              </div>
              <Input id="password" type="password" placeholder="••••••••"
                value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="h-12 rounded-xl border-gray-200 focus-visible:border-yellow-400 focus-visible:ring-yellow-400/20 bg-white"
                required />
            </div>

            <Button type="submit" disabled={loading}
              className="w-full h-12 bg-[#2D1B14] hover:bg-black text-white font-bold rounded-xl mt-2 text-base">
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                  </svg>
                  Signing in...
                </span>
              ) : "Sign In →"}
            </Button>
          </form>

          <p className="text-sm text-center text-gray-500 mt-6">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-[#2D1B14] font-bold hover:underline">Create one free</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
