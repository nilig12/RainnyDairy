"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import B1 from "@/assets/images/B1.png";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import B2 from "@/assets/images/B2.jpg";
import B3 from "@/assets/images/B3.jpg";
import B4 from "@/assets/images/B4.jpg";

const CATEGORIES = ["All Product", "Milk", "Ice Cream", "Sweet", "Baby Nutrition", "Beverages"];

const PRODUCTS = [
  { id: 1, img: B1, name: "Mixed Dryfruit sweets",  price: "$999.00",  old: "$1299.00", rating: 4, reviews: 5, discount: "-17%", timer: true,  category: "Sweet" },
  { id: 2, img: B2, name: "Creamy Cheese cubs",     price: "$299.00",  old: null,       rating: 4, reviews: 4, discount: null,   timer: false, category: "Milk" },
  { id: 3, img: B3, name: "Ice Cream cone",         price: "$199.00",  old: "$299.00",  rating: 4, reviews: 4, discount: null,   timer: false, category: "Ice Cream" },
  { id: 4, img: B4, name: "Cow Pure Milk",          price: "$54.00",   old: null,       rating: 5, reviews: 5, discount: "-17%", timer: false, category: "Milk" },
  { id: 5, img: B1, name: "Almond Chocolate Box",   price: "$749.00",  old: "$999.00",  rating: 5, reviews: 8, discount: "-25%", timer: false, category: "Sweet" },
  { id: 6, img: B3, name: "Vanilla Soft Serve",     price: "$149.00",  old: null,       rating: 4, reviews: 6, discount: null,   timer: false, category: "Ice Cream" },
  { id: 7, img: B2, name: "Fresh Butter Block",     price: "$89.00",   old: "$120.00",  rating: 4, reviews: 3, discount: "-10%", timer: false, category: "Milk" },
  { id: 8, img: B4, name: "Baby Formula Milk",      price: "$120.00",  old: null,       rating: 5, reviews: 7, discount: null,   timer: false, category: "Baby Nutrition" },
];

function Stars({ count }) {
  return (
    <span className="flex gap-0.5">
      {[1,2,3,4,5].map(i => (
        <svg key={i} className={`w-4 h-4 ${i <= count ? "text-yellow-400" : "text-gray-300"}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </span>
  );
}

function CartButton() {
  const [added, setAdded] = useState(false);
  const handleClick = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };
  return (
    <motion.button
      onClick={handleClick}
      whileHover={{ scale: 1.12 }}
      whileTap={{ scale: 0.88 }}
      animate={{ backgroundColor: added ? "#22c55e" : "#f3f4f6" }}
      transition={{ duration: 0.3 }}
      className="relative w-11 h-11 rounded-full flex items-center justify-center overflow-hidden"
    >
      <AnimatePresence mode="wait">
        {added ? (
          <motion.svg
            key="check"
            initial={{ scale: 0, rotate: -45 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            className="w-5 h-5 text-white"
            fill="none" stroke="currentColor" viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </motion.svg>
        ) : (
          <motion.svg
            key="cart"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            className="w-5 h-5 text-gray-600"
            fill="none" stroke="currentColor" viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </motion.svg>
        )}
      </AnimatePresence>
      {added && (
        <motion.span
          initial={{ scale: 0.6, opacity: 0.5 }}
          animate={{ scale: 2.4, opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 rounded-full bg-green-400"
        />
      )}
    </motion.button>
  );
}

function ProductCard({ p }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden flex flex-col h-full">
      <div className="relative">
        <Image src={p.img} alt={p.name} className="w-full h-72 object-cover" />
        {p.discount && (
          <Badge className="absolute top-3 left-3 bg-yellow-400 text-gray-900 text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1 h-auto">
            ⚡ {p.discount}
          </Badge>
        )}
        {p.timer && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
            {[["130","Days"],["04","Hours"],["56","Mins"],["28","Secs"]].map(([val, lbl]) => (
              <div key={lbl} className="bg-white rounded px-2 py-1 text-center min-w-[40px]">
                <div className="text-xs font-bold text-gray-900">{val}</div>
                <div className="text-[10px] text-gray-400">{lbl}</div>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="p-5 flex flex-col gap-3 flex-1">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Stars count={p.rating} />
            <span className="text-xs text-gray-400">({p.reviews})</span>
          </div>
          <Button variant="ghost" size="icon-sm" className="text-gray-300 hover:text-red-400 hover:bg-transparent p-0 h-auto w-auto">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </Button>
        </div>
        <p className="text-base font-semibold text-gray-800 text-left">{p.name}</p>
        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-center gap-2">
            <span className="text-green-500 font-bold text-base">{p.price}</span>
            {p.old && <span className="text-gray-400 text-sm line-through">{p.old}</span>}
          </div>
          <CartButton />
        </div>
      </div>
    </div>
  );
}

export default function BestSellers() {
  const [active, setActive] = useState("All Product");

  const filtered = active === "All Product"
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === active);

  return (
    <section className="w-full py-16 text-center bg-white">
      <h2 className="text-4xl font-bold text-gray-900 mb-6">Best Sellers</h2>

      {/* Category tabs */}
      <div className="flex flex-wrap justify-center gap-8 mb-10">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`text-base font-medium transition-colors ${active === cat ? "text-yellow-500 border-b-2 border-yellow-500 pb-1" : "text-gray-500 hover:text-yellow-500"}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Swiper */}
      <div className="bg-[#e8f5f5] py-12 px-6">
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            640:  { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 },
          }}
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          className="!pb-12"
        >
          {filtered.map(p => (
            <SwiperSlide key={p.id}>
              <ProductCard p={p} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
