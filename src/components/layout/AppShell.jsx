"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";

const AUTH_ROUTES = ["/login", "/register"];

export default function AppShell({ children }) {
  const pathname = usePathname();
  const isAuth = AUTH_ROUTES.includes(pathname);

  if (isAuth) return <CartProvider><WishlistProvider>{children}</WishlistProvider></CartProvider>;

  return (
    <CartProvider>
      <WishlistProvider>
        <Navbar />
        <main className="flex-1 pt-[160px] md:pt-[128px]">{children}</main>
        <Footer />
        <ScrollToTop />
      </WishlistProvider>
    </CartProvider>
  );
}
