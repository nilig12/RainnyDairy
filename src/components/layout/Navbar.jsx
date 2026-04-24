"use client";

import { useState, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { TOP_NAV_LINKS } from "@/lib/constants";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  NavigationMenu, NavigationMenuList, NavigationMenuItem,
  NavigationMenuTrigger, NavigationMenuLink, navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [category, setCategory] = useState("All Categories");
  const [searchQuery, setSearchQuery] = useState("");
  const [dropOpen, setDropOpen] = useState(false);
  const [navCategories, setNavCategories] = useState([]);
  const { data: session } = useSession();
  const { totalItems } = useCart();
  const { totalWishlist } = useWishlist();
  const user = session?.user;

  useEffect(() => {
    fetch("/api/categories")
      .then((r) => r.json())
      .then((data) => setNavCategories(Array.isArray(data) ? data : []))
      .catch(() => {});
  }, []);

  return (
    <header className="w-full fixed top-0 z-50 bg-white shadow-sm">

      {/* ── Row 1: Logo + Search bar + Login ── */}
      <div className="border-b border-gray-100">
        <div className="w-full px-4 flex items-center gap-3 h-16 md:h-20">

          {/* Logo */}
          <a href="#home" className="shrink-0 flex items-center">
            <Image
              src="/images/logo.png"
              alt="Ranny Dairy Logo"
              width={130}
              height={48}
              className="object-contain md:w-[180px]"
              priority
            />
          </a>

          {/* Search bar — hidden on mobile */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-auto border-2 border-teal-400 rounded-lg overflow-hidden shadow-sm focus-within:border-teal-500 transition-colors">
            <Input
              type="text"
              placeholder="Search For items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  const params = new URLSearchParams();
                  if (searchQuery) params.set("search", searchQuery);
                  if (category !== "All Categories") params.set("category", category);
                  window.location.href = `/products?${params}`;
                }
              }}
              className="flex-1 px-4 py-3 text-sm outline-none text-gray-700 placeholder-gray-400 bg-white border-none rounded-none h-auto focus-visible:ring-0"
            />
            <div className="border-l border-gray-200 flex items-center bg-gray-50">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="px-3 py-3 text-sm text-gray-600 bg-transparent outline-none cursor-pointer pr-6"
              >
                <option>All Categories</option>
                {navCategories.map((cat) => (
                  <option key={cat._id} value={cat.name}>{cat.name}</option>
                ))}
              </select>
            </div>
            <Button
              onClick={() => {
                const params = new URLSearchParams();
                if (searchQuery) params.set("search", searchQuery);
                if (category !== "All Categories") params.set("category", category);
                window.location.href = `/products?${params}`;
              }}
              className="bg-gray-900 px-5 text-white hover:bg-gray-700 rounded-none h-auto"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
              </svg>
            </Button>
          </div>

          {/* Login / User Avatar */}
          <div className="ml-auto">
          {user ? (
            <div className="relative shrink-0">
              <button onClick={() => setDropOpen((o) => !o)} className="flex items-center gap-2">
                <Avatar className="w-9 h-9 border-2 border-yellow-400">
                  <AvatarImage src={user.image} alt={user.name} />
                  <AvatarFallback className="bg-yellow-400 text-gray-900 font-bold text-sm">
                    {user.name?.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm font-semibold text-gray-700 hidden lg:block">{user.name?.split(" ")[0]}</span>
              </button>
              {dropOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setDropOpen(false)} />
                  <div className="absolute right-0 top-12 z-50 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-2">
                    <Link href="/account" onClick={() => setDropOpen(false)}
                      className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 font-medium">My Account</Link>
                    <Link href="/account" onClick={() => setDropOpen(false)}
                      className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50">My Orders</Link>
                    <div className="border-t border-gray-100 my-1" />
                    <button onClick={() => { setDropOpen(false); signOut({ callbackUrl: "/login" }); }}
                      className="w-full text-left px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 font-medium">
                      Sign Out
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <Button asChild className="shrink-0 px-4 md:px-7 py-2 bg-yellow-400 text-gray-900 font-bold text-sm rounded-lg hover:bg-yellow-300 shadow-sm h-auto">
              <Link href="/login">Login</Link>
            </Button>
          )}
          </div>
        </div>

        {/* Mobile search bar */}
        <div className="md:hidden px-4 pb-3">
          <div className="flex border-2 border-teal-400 rounded-lg overflow-hidden">
            <Input
              type="text"
              placeholder="Search For items..."
              className="flex-1 px-3 py-2 text-sm bg-white border-none rounded-none h-10 focus-visible:ring-0"
            />
            <Button className="bg-gray-900 px-4 text-white hover:bg-gray-700 rounded-none h-10">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
              </svg>
            </Button>
          </div>
        </div>
      </div>

      {/* ── Row 2: Nav links + Actions ── */}
      <div className="w-full px-4 flex items-center h-12 gap-6">

        <nav className="hidden md:flex items-center gap-1">
          <NavigationMenu>
            <NavigationMenuList>
              {TOP_NAV_LINKS.map((link) =>
                link.hasDropdown ? (
                  <NavigationMenuItem key={link.label}>
                    <NavigationMenuTrigger
                      onClick={() => setMegaOpen((o) => !o)}
                      className="text-base text-gray-700 font-semibold hover:text-teal-600 hover:bg-teal-50 px-3 py-2 h-auto rounded-md bg-transparent"
                    >
                      {link.label}
                    </NavigationMenuTrigger>
                  </NavigationMenuItem>
                ) : (
                  <NavigationMenuItem key={link.label}>
                    <NavigationMenuLink asChild>
                      <Link
                        href={link.href}
                        className={`${navigationMenuTriggerStyle()} text-base text-gray-700 font-semibold hover:text-teal-600 hover:bg-teal-50 px-3 py-2 h-auto rounded-md bg-transparent`}
                        onClick={() => setMegaOpen(false)}
                      >
                        {link.label}
                      </Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                )
              )}
            </NavigationMenuList>
          </NavigationMenu>
        </nav>

        {/* Action icons — desktop */}
        <div className="hidden md:flex items-center gap-1 ml-auto">
          <Link href="/account"
            className="flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-gray-700 hover:text-teal-600 hover:bg-teal-50 rounded-md transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            Account
          </Link>

          <Link href="/wishlist"
            className="relative flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-gray-700 hover:text-teal-600 hover:bg-teal-50 rounded-md transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            Wishlist
            {totalWishlist > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-400 text-white text-xs font-bold rounded-full flex items-center justify-center">
                {totalWishlist > 99 ? "99+" : totalWishlist}
              </span>
            )}
          </Link>

          <Link href="/cart"
            className="relative flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-gray-700 hover:text-teal-600 hover:bg-teal-50 rounded-md transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            Cart
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-yellow-400 text-gray-900 text-xs font-bold rounded-full flex items-center justify-center">
                {totalItems > 99 ? "99+" : totalItems}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden ml-auto p-2 rounded-md hover:bg-gray-100 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className="block w-5 h-0.5 bg-gray-700 mb-1.5" />
          <span className="block w-5 h-0.5 bg-gray-700 mb-1.5" />
          <span className="block w-5 h-0.5 bg-gray-700" />
        </button>
      </div>

      {/* ── Mega Menu Panel ── */}
      {megaOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setMegaOpen(false)} />
          <div className="absolute left-0 right-0 top-[128px] z-50 px-6">
            <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl border border-gray-100 p-8 relative">
              <button
                onClick={() => setMegaOpen(false)}
                className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-700 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {navCategories.length === 0 ? (
                <p className="text-sm text-gray-400 text-center py-4">No categories found.</p>
              ) : (
                <div className="grid grid-cols-4 gap-8">
                  {navCategories.map((col) => (
                    <div key={col._id}>
                      <Link
                        href={`/products?category=${encodeURIComponent(col.name)}`}
                        onClick={() => setMegaOpen(false)}
                        className="block text-base font-bold text-gray-900 mb-3 hover:text-teal-600 transition-colors"
                      >
                        {col.name}
                      </Link>
                      <div className="w-full h-px bg-gray-200 mb-4" />
                      {col.subCategories?.length > 0 && (
                        <ul className="flex flex-col gap-3">
                          {col.subCategories.map((item) => (
                            <li key={item}>
                              <Link
                                href={`/products?category=${encodeURIComponent(col.name)}`}
                                onClick={() => setMegaOpen(false)}
                                className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                              >
                                {item}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-1 shadow-md">
          {TOP_NAV_LINKS.map((link) => (
            <div key={link.href}>
              <Link
                href={link.href}
                className="block px-3 py-2.5 text-sm text-gray-700 hover:text-teal-600 hover:bg-teal-50 rounded-md font-medium transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
              {link.hasDropdown && navCategories.length > 0 && (
                <div className="ml-4 flex flex-col gap-0.5 mt-1">
                  {navCategories.map((cat) => (
                    <Link
                      key={cat._id}
                      href={`/products?category=${encodeURIComponent(cat.name)}`}
                      className="block px-3 py-2 text-xs text-gray-500 hover:text-teal-600 hover:bg-teal-50 rounded-md transition-colors"
                      onClick={() => setMenuOpen(false)}
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="border-t border-gray-100 mt-2 pt-2 flex flex-col gap-1">
            {["Account", "Wishlist", "Cart"].map((item) => (
              <Link
                key={item}
                href={item === "Account" ? "/account" : item === "Wishlist" ? "/wishlist" : "/cart"}
                className="block px-3 py-2.5 text-sm text-gray-700 hover:text-teal-600 hover:bg-teal-50 rounded-md font-medium transition-colors"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
