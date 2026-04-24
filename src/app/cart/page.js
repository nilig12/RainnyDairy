"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/hooks/useCart";
import PageHeader from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const SHIPPING = 20;

export default function CartPage() {
  const { items, removeFromCart, updateQty, subTotal, totalItems } = useCart();
  const [coupon, setCoupon] = useState("");
  const shipping = items.length > 0 ? SHIPPING : 0;
  const grandTotal = subTotal + shipping;

  return (
    <main className="w-full min-h-screen bg-gray-50 pb-20">
      <PageHeader title="Cart" />

      <div className="max-w-6xl mx-auto px-6 md:px-10">
        {/* Always two-column layout */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">

          {/* ── Left: Shopping Cart ── */}
          <div className="flex-1 min-w-0 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            {/* Title row */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-dashed border-gray-200">
              <h2 className="text-lg font-bold text-gray-800">Shopping Cart</h2>
              <span className="text-sm text-gray-500 font-medium">
                ({String(totalItems).padStart(2, "0")} Items)
              </span>
            </div>

            {items.length === 0 ? (
              /* Empty state — centered inside the card */
              <div className="flex flex-col items-center justify-center py-16 text-gray-400">
                <svg className="w-20 h-20 mb-5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                </svg>
                <p className="text-base font-medium text-gray-500 mb-3">Your cart is empty</p>
                <Button asChild variant="link" className="text-[#2D1B14] text-sm font-semibold">
                  <Link href="/products">Browse Products</Link>
                </Button>
              </div>
            ) : (
              <>
                {/* Column headers */}
                <div className="grid grid-cols-[2fr_1fr_1.2fr_1fr_auto] gap-3 pb-3 mb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  <span>Product Details</span>
                  <span>Price</span>
                  <span>Quantity</span>
                  <span>Total</span>
                  <span />
                </div>

                {/* Items */}
                <div className="flex flex-col divide-y divide-gray-100">
                  {items.map((item) => {
                    const lineTotal = (item.price * item.qty).toFixed(2);
                    return (
                      <div key={item.id}
                        className="grid grid-cols-[2fr_1fr_1.2fr_1fr_auto] gap-3 items-center py-5">
                        {/* Product info */}
                        <div className="flex items-center gap-3">
                          <div className="w-16 h-16 rounded-xl flex items-center justify-center shrink-0"
                            style={{ backgroundColor: item.bg || "#f5f5f5" }}>
                            <img src={item.img} alt={item.name}
                              className="w-12 h-12 object-contain"
                              onError={(e) => { e.target.src = "/images/D1.png"; }}/>
                          </div>
                          <div className="min-w-0">
                            <p className="font-semibold text-gray-800 text-sm leading-snug truncate">{item.name}</p>
                            <p className="text-xs text-gray-400 mt-0.5">
                              Color: <span className="font-medium text-gray-600">{item.color || "Default"}</span>
                            </p>
                          </div>
                        </div>

                        {/* Price */}
                        <span className="text-green-500 font-semibold text-sm">
                          {typeof item.price === "number" ? item.price.toFixed(3) : item.price}
                        </span>

                        {/* Qty stepper */}
                        <div className="flex items-center gap-1.5">
                          <button onClick={() => updateQty(item.id, item.qty - 1)}
                            className="w-7 h-7 rounded border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 font-bold text-base leading-none">
                            −
                          </button>
                          <span className="w-7 text-center text-sm font-semibold text-gray-800">{item.qty}</span>
                          <button onClick={() => updateQty(item.id, item.qty + 1)}
                            className="w-7 h-7 rounded border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 font-bold text-base leading-none">
                            +
                          </button>
                        </div>

                        {/* Line total */}
                        <span className="font-bold text-gray-800 text-sm">{lineTotal}</span>

                        {/* Remove */}
                        <button onClick={() => removeFromCart(item.id)}
                          className="w-7 h-7 rounded-full bg-red-100 flex items-center justify-center hover:bg-red-200 transition-colors">
                          <svg className="w-3.5 h-3.5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12"/>
                          </svg>
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Continue Shopping */}
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <Button asChild variant="ghost" className="text-gray-500 hover:text-[#2D1B14] gap-2">
                    <Link href="/products">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/>
                      </svg>
                      Continue Shopping
                    </Link>
                  </Button>
                </div>
              </>
            )}
          </div>

          {/* ── Right: Order Summary — always visible ── */}
          <div className="w-full lg:w-80 shrink-0 sticky top-36">
            <div className="border-2 border-purple-200 rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="text-xl font-bold text-gray-800 text-center mb-6">Order Summary</h3>

              {/* Coupon */}
              <div className="flex items-center gap-2 mb-6">
                <Input
                  placeholder="Apply Coupons"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  className="flex-1 h-10 focus-visible:border-purple-300"
                />
                <Button className="bg-purple-500 hover:bg-purple-600 text-white font-bold whitespace-nowrap h-10">
                  Apply
                </Button>
              </div>

              {/* Price breakdown */}
              <div className="space-y-3 mb-2">
                <p className="text-sm font-bold text-gray-700">Product Details:</p>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Sub Total</span>
                  <span className="font-bold text-gray-800">${subTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Shipping</span>
                  <span className="font-bold text-gray-800">${shipping.toFixed(2)}</span>
                </div>
              </div>

              <div className="border-t border-gray-100 mt-4 pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-gray-800 text-base">Grand Total</span>
                  <span className="font-bold text-green-500 text-xl">${grandTotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout */}
              <Button className="w-full h-12 bg-[#2D1B14] hover:bg-black text-white font-bold text-sm rounded-xl">
                Process to Checkout
              </Button>

              {/* Trust badge */}
              <div className="flex items-start gap-2 mt-5">
                <svg className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                </svg>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Safe and Secure Payments. Easy Returns. 100% Authentic Products
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
