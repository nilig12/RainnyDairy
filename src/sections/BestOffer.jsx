"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

// ── placeholder images ── swap these paths once you save the images ──
// Left column
import iceCreamImg   from "@/assets/images/B3.jpg";   // Ice Cream
import gheeImg       from "@/assets/images/B4.jpg";   // Ghee
import babyImg       from "@/assets/images/f5.jpg";   // Baby Nutrition
// Center
import milkBigImg    from "@/assets/images/f1.png";   // Milk Product (big)
// Right column
import curdImg       from "@/assets/images/D3.png";   // Curd
import lassiImg      from "@/assets/images/D5.png";   // Mango Lassi
import cheeseImg     from "@/assets/images/D2.png";   // Cheese

const LEFT = [
  { id: 1, img: iceCreamImg, name: "Ice Cream",      price: "$350.00", old: "$400.00", rating: 5, reviews: 5, discount: "-23%" },
  { id: 2, img: gheeImg,     name: "Ghee",           price: "$250.00", old: null,      rating: 2, reviews: 2, discount: null   },
  { id: 3, img: babyImg,     name: "Baby Nutrition", price: "$250.00", old: "$300.50", rating: 4, reviews: 3, discount: "-12%" },
];

const RIGHT = [
  { id: 4, img: curdImg,   name: "Curd",       price: "$18.00", old: null, rating: 0, reviews: 0, discount: null },
  { id: 5, img: lassiImg,  name: "Mango Lassi",price: "$60.00", old: null, rating: 0, reviews: 0, discount: null },
  { id: 6, img: cheeseImg, name: "Cheese",     price: "$50.00", old: null, rating: 0, reviews: 0, discount: null },
];

const BADGES = [
  {
    icon: (
      <svg className="w-8 h-8 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A2 2 0 013 12V7a2 2 0 012-2z" />
      </svg>
    ),
    title: "Best prices & offers",
    sub: "Orders $50 or more",
  },
  {
    icon: (
      <svg className="w-8 h-8 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: "Free delivery",
    sub: "24/7 amazing services",
  },
  {
    icon: (
      <svg className="w-8 h-8 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: "Great daily deal",
    sub: "When you sign up",
  },
  {
    icon: (
      <svg className="w-8 h-8 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
    title: "Easy returns",
    sub: "Within 30 days",
  },
];

function Stars({ count }) {
  return (
    <span className="flex gap-0.5">
      {[1,2,3,4,5].map(i => (
        <svg key={i} className={`w-3.5 h-3.5 ${i <= count ? "text-yellow-400" : "text-gray-300"}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </span>
  );
}

function CartBtn() {
  const [added, setAdded] = useState(false);
  return (
    <motion.button
      onClick={() => { setAdded(true); setTimeout(() => setAdded(false), 1800); }}
      whileTap={{ scale: 0.88 }}
      animate={{ backgroundColor: added ? "#22c55e" : "#f3f4f6" }}
      className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
    >
      <AnimatePresence mode="wait">
        {added ? (
          <motion.svg key="check" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </motion.svg>
        ) : (
          <motion.svg key="cart" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </motion.svg>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

// Small horizontal card (left & right columns)
function SmallCard({ p, i }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: i * 0.1 }}
      whileHover={{ y: -3, boxShadow: "0 8px 24px 0 #0001" }}
      className="bg-white rounded-2xl flex items-center gap-3 p-3 relative overflow-hidden"
    >
      {p.discount && (
        <span className="absolute top-2 left-2 bg-yellow-400 text-gray-900 text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5 z-10">
          ⚡{p.discount}
        </span>
      )}
      <Image src={p.img} alt={p.name} className="w-20 h-20 object-cover rounded-xl flex-shrink-0" />
      <div className="flex flex-col gap-1 flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Stars count={p.rating} />
            <span className="text-[10px] text-gray-400">({p.reviews})</span>
          </div>
          <Button variant="ghost" size="icon-sm" className="text-gray-300 hover:text-red-400 hover:bg-transparent p-0 h-auto w-auto">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </Button>
        </div>
        <p className="text-sm font-semibold text-gray-800 truncate">{p.name}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="text-green-500 font-bold text-sm">{p.price}</span>
            {p.old && <span className="text-gray-400 text-xs line-through">{p.old}</span>}
          </div>
          <CartBtn />
        </div>
      </div>
    </motion.div>
  );
}

export default function BestOffer() {
  return (
    <section className="w-full py-14 bg-white">
      {/* Blue border wrapper */}
      <div className="max-w-6xl mx-auto border-2 border-blue-400 rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Best Offer For You</h2>

        <div className="grid grid-cols-3 gap-4">
          {/* Left column — 3 small cards */}
          <div className="flex flex-col gap-4">
            {LEFT.map((p, i) => <SmallCard key={p.id} p={p} i={i} />)}
          </div>

          {/* Center — big card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl overflow-hidden flex flex-col shadow-sm border border-gray-100"
          >
            <div className="relative flex-1">
              <span className="absolute top-3 left-3 bg-yellow-400 text-gray-900 text-xs font-bold px-2 py-1 rounded-full z-10 flex items-center gap-1">
                ⚡ -21%
              </span>
              <Button variant="ghost" size="icon-sm" className="absolute top-3 right-3 text-gray-300 hover:text-red-400 hover:bg-transparent z-10 p-0 h-auto w-auto">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </Button>
              <Image src={milkBigImg} alt="Milk Product" className="w-full h-64 object-cover" />
              {/* Timer */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
                {[["266","Days"],["04","Hours"],["56","Mins"],["28","Secs"]].map(([v,l]) => (
                  <div key={l} className="bg-white rounded px-2 py-1 text-center min-w-[42px] shadow-sm">
                    <div className="text-xs font-bold text-gray-900">{v}</div>
                    <div className="text-[10px] text-gray-400">{l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="p-4 flex flex-col gap-2">
              <div className="flex items-center gap-1">
                <Stars count={0} />
                <span className="text-xs text-gray-400">(0)</span>
              </div>
              <p className="text-base font-semibold text-gray-800">Milk Product</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-green-500 font-bold">$599.00</span>
                  <span className="text-gray-400 text-sm line-through">$799.00</span>
                </div>
                <CartBtn />
              </div>
            </div>
          </motion.div>

          {/* Right column — 3 small cards */}
          <div className="flex flex-col gap-4">
            {RIGHT.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                whileHover={{ y: -3, boxShadow: "0 8px 24px 0 #0001" }}
                className="bg-white rounded-2xl flex items-center gap-3 p-3 relative overflow-hidden border border-gray-50"
              >
                <Image src={p.img} alt={p.name} className="w-20 h-20 object-cover rounded-xl flex-shrink-0" />
                <div className="flex flex-col gap-1 flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <Stars count={p.rating} />
                      <span className="text-[10px] text-gray-400">({p.reviews})</span>
                    </div>
                    <Button variant="ghost" size="icon-sm" className="text-gray-300 hover:text-red-400 hover:bg-transparent p-0 h-auto w-auto">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </Button>
                  </div>
                  <p className="text-sm font-semibold text-gray-800 truncate">{p.name}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-green-500 font-bold text-sm">{p.price}</span>
                    <CartBtn />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom badges */}
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 px-4">
        {BADGES.map((b, i) => (
          <motion.div
            key={b.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            whileHover={{ y: -3, boxShadow: "0 8px 24px 0 #0001" }}
            className="bg-gray-50 rounded-2xl p-5 flex items-center gap-4"
          >
            <div className="flex-shrink-0">{b.icon}</div>
            <div>
              <p className="text-sm font-bold text-gray-800">{b.title}</p>
              <p className="text-xs text-gray-400">{b.sub}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
