"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import F1 from "@/assets/images/f1.png";
import { Badge } from "@/components/ui/badge";
import F2 from "@/assets/images/f2.png";
import F3 from "@/assets/images/f3.png";
import F4 from "@/assets/images/f4.png";
import F5 from "@/assets/images/f5.jpg";
import F6 from "@/assets/images/f6.png";
import F7 from "@/assets/images/f7.png";
import F8 from "@/assets/images/f8.png";

const PRODUCTS = [
  { id: 1, img: F1, badge: "Hot",  badgeColor: "bg-pink-500",  category: "Snack",        brand: null,       name: "Fresh organic Cow Milk 500gm pack",        price: "$68.85",  old: "$72.8",  rating: 1 },
  { id: 2, img: F2, badge: "Sale", badgeColor: "bg-teal-500",  category: "Hodo Foods",   brand: null,       name: "Best Mozzarella creamy cheese 750 gm",     price: "$320.85", old: "$355.8", rating: 1 },
  { id: 3, img: F3, badge: "New",  badgeColor: "bg-green-500", category: "Curd",         brand: null,       name: "Organic fresh thick and tasty curd 750 gm",price: "$148.85", old: "$152.8", rating: 1 },
  { id: 4, img: F4, badge: null,   badgeColor: null,           category: "Paneer",       brand: "NestFood", name: "Fresh organic Desi Paneer 1 kg",           price: "$280.85", old: "$300.8", rating: 1 },
  { id: 5, img: F5, badge: null,   badgeColor: null,           category: "Lassi",        brand: null,       name: "Super Testy Vanilla Lassi",                price: "$54.85",  old: "$55.8",  rating: 1 },
  { id: 6, img: F6, badge: null,   badgeColor: null,           category: "Malai Paneer", brand: null,       name: "Best Malai Paneer - 400g",                 price: "$152.85", old: "$163.8", rating: 1 },
  { id: 7, img: F7, badge: "Sale", badgeColor: "bg-teal-500",  category: "Sweets",       brand: null,       name: "Mixed Sweets",                             price: "$450.85", old: "$537.8", rating: 1 },
  { id: 8, img: F8, badge: "Hot",  badgeColor: "bg-pink-500",  category: "Sweets",       brand: "NestFood", name: "Mava Peda",                                price: "$23.85",  old: "$25.8",  rating: 1 },
];

function AddButton() {
  const [added, setAdded] = useState(false);
  const handleClick = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };
  return (
    <motion.button
      onClick={handleClick}
      whileTap={{ scale: 0.92 }}
      animate={{ backgroundColor: added ? "#22c55e" : "#39251A" }}
      transition={{ duration: 0.3 }}
      className="flex items-center gap-1.5 px-4 py-2 rounded text-white text-sm font-medium"
    >
      {added ? (
        <motion.svg initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
        </motion.svg>
      ) : (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )}
      {added ? "Added" : "Add"}
    </motion.button>
  );
}

export default function FarmFresh() {
  return (
    <section className="w-full py-14 px-6 bg-[#fce4ec]">
      <h2 className="text-3xl font-bold text-gray-900 text-center mb-10">Farm Fresh Products</h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {PRODUCTS.map((p, i) => (
          <Link key={p.id} href="/products">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: (i % 4) * 0.1 }}
            whileHover={{ y: -4, boxShadow: "0 12px 32px 0 #0001" }}
            className="bg-white rounded-2xl overflow-hidden flex flex-col relative cursor-pointer"
          >
            {/* Badge — pill tab sticking out from top-left */}
            {p.badge && (
              <Badge className={`absolute -top-0 left-6 z-10 ${p.badgeColor} text-white text-sm font-semibold px-5 py-1.5 rounded-b-xl rounded-t-none shadow h-auto`}>
                {p.badge}
              </Badge>
            )}

            {/* Image */}
            <div className="flex items-center justify-center h-60 bg-white px-6 pt-10">
              <Image src={p.img} alt={p.name} className="h-48 w-auto object-contain" />
            </div>

            {/* Info */}
            <div className="p-5 flex flex-col gap-1.5 flex-1">
              <p className="text-xs text-gray-400">{p.category}</p>
              <p className="text-base font-bold text-gray-800 leading-snug">{p.name}</p>

              {/* Stars */}
              <div className="flex items-center gap-1 mt-1">
                <svg className="w-3.5 h-3.5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="text-xs text-gray-400">(4.0)</span>
              </div>

              {p.brand && <p className="text-xs text-gray-400">By <span className="text-green-600 font-medium">{p.brand}</span></p>}

              {/* Price + Add */}
              <div className="flex items-center justify-between mt-auto pt-3">
                <div className="flex items-center gap-2">
                  <span className="text-green-500 font-bold text-sm">{p.price}</span>
                  <span className="text-gray-400 text-xs line-through">{p.old}</span>
                </div>
                <AddButton />
              </div>
            </div>
          </motion.div>
          </Link>
        ))}
      </div>
    </section>
  );
}
