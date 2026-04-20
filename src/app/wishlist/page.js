"use client";

import Link from "next/link";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";

export default function WishlistPage() {
  const { items, removeFromWishlist, totalWishlist } = useWishlist();
  const { addToCart } = useCart();

  return (
    <main className="w-full min-h-screen bg-gray-50 pb-20">
      <PageHeader title="Wishlist" />

      <div className="max-w-5xl mx-auto px-6 md:px-10">
        {/* Title */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-800">My Wishlist</h2>
          <span className="text-sm text-gray-500 font-medium">
            ({String(totalWishlist).padStart(2, "0")} Items)
          </span>
        </div>

        {items.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center justify-center py-20 text-gray-400">
            <svg className="w-20 h-20 mb-5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
            </svg>
            <p className="text-base font-medium text-gray-500 mb-3">Your wishlist is empty</p>
            <Button asChild variant="link" className="text-[#2D1B14] font-semibold">
              <Link href="/products">Browse Products</Link>
            </Button>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            {/* Table header */}
            <div className="grid grid-cols-[2fr_1fr_1fr_1fr] gap-4 px-6 py-4 border-b border-gray-100 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              <span>Product</span>
              <span>Price</span>
              <span>Status</span>
              <span>Action</span>
            </div>

            {/* Items */}
            <div className="divide-y divide-gray-100">
              {items.map((item) => (
                <div key={item.id} className="grid grid-cols-[2fr_1fr_1fr_1fr] gap-4 items-center px-6 py-5">
                  {/* Product */}
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: item.bg || "#f5f5f5" }}>
                      <img src={item.img} alt={item.name}
                        className="w-12 h-12 object-contain"
                        onError={(e) => { e.target.src = "/images/D1.png"; }}/>
                    </div>
                    <div>
                      <Link href={`/products/${item.slug}`}
                        className="font-semibold text-gray-800 text-sm hover:text-[#2D1B14] transition-colors leading-snug block">
                        {item.name}
                      </Link>
                      <p className="text-xs text-gray-400 mt-0.5">{item.category}</p>
                    </div>
                  </div>

                  {/* Price */}
                  <span className="text-green-500 font-bold text-sm">
                    ${typeof item.price === "number" ? item.price.toFixed(2) : item.price}
                  </span>

                  {/* Status */}
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-green-600">
                    <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
                    In Stock
                  </span>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    <Button
                      onClick={() => { addToCart(item); removeFromWishlist(item.id); }}
                      className="bg-[#2D1B14] hover:bg-black text-white text-xs font-bold h-8 gap-1.5"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                      </svg>
                      Add to Cart
                    </Button>
                    <Button
                      variant="destructive"
                      size="icon"
                      onClick={() => removeFromWishlist(item.id)}
                      className="w-8 h-8 rounded-full"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12"/>
                      </svg>
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
              <Button asChild variant="ghost" className="text-gray-500 hover:text-[#2D1B14] gap-2">
                <Link href="/products">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/>
                  </svg>
                  Continue Shopping
                </Link>
              </Button>
              <Button
                onClick={() => items.forEach((item) => { addToCart(item); removeFromWishlist(item.id); })}
                className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold gap-2"
              >
                Add All to Cart
              </Button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
