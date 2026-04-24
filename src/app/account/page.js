"use client";

import { useState, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

const TABS = ["Profile", "My Orders", "Addresses", "Settings"];

const ORDERS = [
  { id: "#RD-1021", date: "June 12, 2025",  items: 3, total: "$184.00", status: "Delivered" },
  { id: "#RD-1018", date: "May 28, 2025",   items: 1, total: "$54.00",  status: "Delivered" },
  { id: "#RD-1015", date: "May 10, 2025",   items: 5, total: "$320.00", status: "Cancelled" },
  { id: "#RD-1009", date: "April 3, 2025",  items: 2, total: "$99.00",  status: "Delivered" },
];

const STATUS_STYLE = {
  Delivered: "bg-green-100 text-green-700",
  Cancelled: "bg-red-100 text-red-500",
  Pending:   "bg-yellow-100 text-yellow-700",
};

export default function AccountPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("Profile");
  const [profile, setProfile] = useState({ name: "", email: "", phone: "", dob: "", gender: "", avatar: "" });
  const [loading, setLoading] = useState(true);
  const [addresses, setAddresses] = useState([]);
  const [showAddrForm, setShowAddrForm] = useState(false);
  const [newAddr, setNewAddr] = useState({ label: "Home", address: "", isDefault: false });
  const [addrLoading, setAddrLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState("");

  // Redirect if not logged in
  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
  }, [status, router]);

  // Fetch real profile from MongoDB
  useEffect(() => {
    if (status !== "authenticated") return;
    fetch("/api/users/me")
      .then((r) => r.json())
      .then((data) => {
        setProfile({
          name:   data.name   || "",
          email:  data.email  || "",
          phone:  data.phone  || "",
          dob:    data.dob    || "",
          gender: data.gender || "",
          avatar: data.avatar || "",
        });
        setAddresses(data.addresses || []);
        setLoading(false);
      });
  }, [status]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaveError("");
    const res = await fetch("/api/users/me", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: profile.name, phone: profile.phone, dob: profile.dob, gender: profile.gender }),
    });
    if (res.ok) {
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } else {
      setSaveError("Failed to save. Try again.");
    }
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    if (!newAddr.address.trim()) return;
    setAddrLoading(true);
    const res = await fetch("/api/users/addresses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newAddr),
    });
    const data = await res.json();
    if (res.ok) {
      setAddresses(data);
      setNewAddr({ label: "Home", address: "", isDefault: false });
      setShowAddrForm(false);
    }
    setAddrLoading(false);
  };

  const handleRemoveAddress = async (id) => {
    const res = await fetch("/api/users/addresses", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    const data = await res.json();
    if (res.ok) setAddresses(data);
  };

  if (status === "loading" || loading) {
    return (
      <main className="w-full min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-gray-400">
          <svg className="w-8 h-8 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
          </svg>
          <p className="text-sm">Loading your account...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="w-full min-h-screen bg-gray-50 pb-20">
      <PageHeader title="My Account" />

      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-8 items-start">

          {/* ── Sidebar ── */}
          <aside className="w-full lg:w-64 shrink-0">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              {/* Avatar */}
              <div className="bg-[#2D1B14] px-6 py-8 flex flex-col items-center gap-3">
                <Avatar className="w-20 h-20 border-2 border-yellow-400">
                  <AvatarImage src={profile.avatar} alt={profile.name} />
                  <AvatarFallback className="bg-yellow-400 text-[#2D1B14] text-3xl font-black">
                    {profile.name?.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <p className="text-white font-bold text-base">{profile.name}</p>
                <p className="text-gray-400 text-xs">{profile.email}</p>
                {session?.user?.image && (
                  <span className="text-[10px] bg-white/10 text-gray-300 px-2 py-0.5 rounded-full">Google Account</span>
                )}
              </div>

              {/* Tabs */}
              <nav className="flex flex-col p-3 gap-1">
                {TABS.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-left transition-colors ${
                      activeTab === tab
                        ? "bg-yellow-400 text-[#2D1B14]"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    {tab === "Profile" && (
                      <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    )}
                    {tab === "My Orders" && (
                      <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                    )}
                    {tab === "Addresses" && (
                      <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    )}
                    {tab === "Settings" && (
                      <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    )}
                    {tab}
                  </button>
                ))}

                <div className="border-t border-gray-100 mt-2 pt-2">
                  <button
                    onClick={() => signOut({ callbackUrl: "/login" })}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-red-500 hover:bg-red-50 transition-colors w-full text-left"
                  >
                    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    Logout
                  </button>
                </div>
              </nav>
            </div>
          </aside>

          {/* ── Main Content ── */}
          <div className="flex-1 min-w-0">

            {/* PROFILE TAB */}
            {activeTab === "Profile" && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
                <h2 className="text-lg font-bold text-gray-800 mb-6 pb-4 border-b border-dashed border-gray-200">
                  Personal Information
                </h2>
                <form onSubmit={handleSave} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {saveError && (
                    <p className="sm:col-span-2 text-sm text-red-500 bg-red-50 border border-red-200 rounded-lg px-4 py-2">{saveError}</p>
                  )}
                  {[
                    { label: "Full Name",     key: "name",  type: "text"  },
                    { label: "Email",         key: "email", type: "email", disabled: true },
                    { label: "Phone Number",  key: "phone", type: "tel"   },
                    { label: "Date of Birth", key: "dob",   type: "date"  },
                  ].map(({ label, key, type, disabled }) => (
                    <div key={key} className="flex flex-col gap-1.5">
                      <Label className="text-xs font-bold text-gray-500 uppercase tracking-wider">{label}</Label>
                      <Input
                        type={type}
                        value={profile[key]}
                        disabled={disabled}
                        onChange={(e) => setProfile({ ...profile, [key]: e.target.value })}
                        className={`h-11 focus-visible:border-yellow-400 ${disabled ? "bg-gray-50 text-gray-400 cursor-not-allowed" : ""}`}
                      />
                    </div>
                  ))}

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Gender</Label>
                    <select
                      value={profile.gender}
                      onChange={(e) => setProfile({ ...profile, gender: e.target.value })}
                      className="border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 outline-none focus:border-yellow-400 transition-colors bg-white h-11"
                    >
                      <option value="">Select gender</option>
                      <option>Female</option>
                      <option>Male</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2 flex justify-end mt-2">
                    <Button
                      type="submit"
                      className={saved ? "bg-green-500 hover:bg-green-500 text-white" : "bg-[#2D1B14] hover:bg-black text-white"}
                    >
                      {saved ? "✓ Saved!" : "Save Changes"}
                    </Button>
                  </div>
                </form>
              </div>
            )}

            {/* MY ORDERS TAB */}
            {activeTab === "My Orders" && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
                <h2 className="text-lg font-bold text-gray-800 mb-6 pb-4 border-b border-dashed border-gray-200">
                  Order History
                </h2>
                <div className="flex flex-col gap-3">
                  {ORDERS.map((order) => (
                    <div
                      key={order.id}
                      className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-yellow-200 hover:bg-yellow-50/30 transition-colors"
                    >
                      <div className="flex flex-col gap-0.5">
                        <p className="text-sm font-bold text-gray-800">{order.id}</p>
                        <p className="text-xs text-gray-400">{order.date} · {order.items} item{order.items > 1 ? "s" : ""}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <p className="text-sm font-bold text-gray-800">{order.total}</p>
                        <span className={`text-xs font-bold px-3 py-1 rounded-full ${STATUS_STYLE[order.status]}`}>
                          {order.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ADDRESSES TAB */}
            {activeTab === "Addresses" && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-dashed border-gray-200">
                  <h2 className="text-lg font-bold text-gray-800">Saved Addresses</h2>
                  <Button
                    onClick={() => setShowAddrForm((v) => !v)}
                    className="flex items-center gap-1.5 text-sm font-bold bg-[#2D1B14] hover:bg-black text-white h-9 px-4"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Add New
                  </Button>
                </div>

                {/* Add Address Form */}
                {showAddrForm && (
                  <form onSubmit={handleAddAddress} className="mb-6 p-5 bg-gray-50 rounded-xl border border-gray-200 flex flex-col gap-4">
                    <h3 className="text-sm font-bold text-gray-700">New Address</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <Label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Label</Label>
                        <select
                          value={newAddr.label}
                          onChange={(e) => setNewAddr({ ...newAddr, label: e.target.value })}
                          className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 outline-none focus:border-yellow-400 bg-white h-11"
                        >
                          <option>Home</option>
                          <option>Office</option>
                          <option>Other</option>
                        </select>
                      </div>
                      <div className="flex items-end gap-2">
                        <label className="flex items-center gap-2 cursor-pointer mb-2">
                          <input
                            type="checkbox"
                            checked={newAddr.isDefault}
                            onChange={(e) => setNewAddr({ ...newAddr, isDefault: e.target.checked })}
                            className="w-4 h-4 accent-[#2D1B14]"
                          />
                          <span className="text-sm text-gray-600 font-medium">Set as default</span>
                        </label>
                      </div>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Full Address</Label>
                      <textarea
                        required
                        rows={3}
                        placeholder="House no., Street, City, State – PIN"
                        value={newAddr.address}
                        onChange={(e) => setNewAddr({ ...newAddr, address: e.target.value })}
                        className="border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 outline-none focus:border-yellow-400 resize-none bg-white"
                      />
                    </div>
                    <div className="flex gap-3">
                      <Button type="submit" disabled={addrLoading}
                        className="bg-[#2D1B14] hover:bg-black text-white font-bold h-10 px-6">
                        {addrLoading ? "Saving..." : "Save Address"}
                      </Button>
                      <Button type="button" variant="outline" onClick={() => setShowAddrForm(false)}
                        className="h-10 px-6">
                        Cancel
                      </Button>
                    </div>
                  </form>
                )}

                {/* Address List */}
                {addresses.length === 0 && !showAddrForm ? (
                  <div className="flex flex-col items-center justify-center py-12 text-gray-400">
                    <svg className="w-12 h-12 mb-3 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <p className="text-sm font-medium">No addresses saved yet</p>
                    <p className="text-xs mt-1">Click "Add New" to add your first address</p>
                  </div>
                ) : (
                  <div className="flex flex-col gap-4">
                    {addresses.map((addr) => (
                      <div key={addr._id}
                        className="flex items-start justify-between p-5 rounded-xl border border-gray-100 hover:border-yellow-200 transition-colors">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center shrink-0">
                            <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <p className="text-sm font-bold text-gray-800">{addr.label}</p>
                              {addr.isDefault && (
                                <span className="text-[10px] font-bold bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Default</span>
                              )}
                            </div>
                            <p className="text-sm text-gray-500 leading-relaxed max-w-sm">{addr.address}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => handleRemoveAddress(addr._id)}
                          className="text-xs font-bold text-gray-400 hover:text-red-500 transition-colors shrink-0 ml-4">
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* SETTINGS TAB */}
            {activeTab === "Settings" && (
              <div className="flex flex-col gap-5">
                {/* Change Password */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
                  <h2 className="text-lg font-bold text-gray-800 mb-6 pb-4 border-b border-dashed border-gray-200">
                    Change Password
                  </h2>
                  <form className="flex flex-col gap-4 max-w-md">
                    {["Current Password", "New Password", "Confirm New Password"].map((label) => (
                      <div key={label} className="flex flex-col gap-1.5">
                        <Label className="text-xs font-bold text-gray-500 uppercase tracking-wider">{label}</Label>
                        <Input type="password" placeholder="••••••••" className="h-11 focus-visible:border-yellow-400" />
                      </div>
                    ))}
                    <Button type="submit" className="mt-2 w-fit bg-[#2D1B14] hover:bg-black text-white font-bold">
                      Update Password
                    </Button>
                  </form>
                </div>

                {/* Notifications */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
                  <h2 className="text-lg font-bold text-gray-800 mb-6 pb-4 border-b border-dashed border-gray-200">
                    Notifications
                  </h2>
                  <div className="flex flex-col gap-4">
                    {[
                      { label: "Order updates via Email",   defaultOn: true  },
                      { label: "Promotional offers & deals", defaultOn: false },
                      { label: "New product arrivals",       defaultOn: true  },
                    ].map(({ label, defaultOn }) => (
                      <div key={label} className="flex items-center justify-between">
                        <p className="text-sm text-gray-700 font-medium">{label}</p>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" defaultChecked={defaultOn} className="sr-only peer" />
                          <div className="w-10 h-5 bg-gray-200 peer-checked:bg-yellow-400 rounded-full transition-colors peer-checked:after:translate-x-5 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all" />
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Danger Zone */}
                <div className="bg-white rounded-2xl border border-red-100 shadow-sm p-8">
                  <h2 className="text-lg font-bold text-red-500 mb-2">Danger Zone</h2>
                  <p className="text-sm text-gray-400 mb-5">Once you delete your account, there is no going back.</p>
                  <Button variant="destructive" className="border-2 border-red-400 bg-transparent text-red-500 hover:bg-red-50 font-bold">
                    Delete Account
                  </Button>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </main>
  );
}
