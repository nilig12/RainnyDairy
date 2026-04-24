"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/hooks/useCart";

function AddButton({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleClick = (e) => {
    e.preventDefault();
    addToCart({
      id: product._id,
      name: product.name,
      price: product.price,
      img: product.img,
    });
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

const BADGE_COLORS = {
  Hot: "bg-pink-500",
  Sale: "bg-teal-500",
  New: "bg-green-500",
};

export default function FarmFresh() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((data) => setProducts(Array.isArray(data) ? data : data?.products ?? []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="w-full py-14 px-6 bg-[#fce4ec]">
      <h2 className="text-3xl font-bold text-gray-900 text-center mb-10">Farm Fresh Products</h2>

      {loading ? (
        <p className="text-center text-gray-400">Loading...</p>
      ) : products.length === 0 ? (
        <p className="text-center text-gray-400">No products found.</p>
      ) : (
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {products.map((p, i) => (
            <Link key={p._id} href={`/products/${p.slug}`}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: (i % 4) * 0.1 }}
                whileHover={{ y: -4, boxShadow: "0 12px 32px 0 #0001" }}
                className="bg-white rounded-2xl overflow-hidden flex flex-col relative cursor-pointer"
              >
                {p.discount && (
                  <Badge className={`absolute -top-0 left-6 z-10 ${BADGE_COLORS[p.discount] ?? "bg-gray-500"} text-white text-sm font-semibold px-5 py-1.5 rounded-b-xl rounded-t-none shadow h-auto`}>
                    {p.discount}
                  </Badge>
                )}

                <div className="flex items-center justify-center h-60 bg-white px-6 pt-10">
                  {p.img && (
                    <Image src={p.img} alt={p.name} width={180} height={180} className="h-48 w-auto object-contain" />
                  )}
                </div>

                <div className="p-5 flex flex-col gap-1.5 flex-1">
                  <p className="text-xs text-gray-400">{p.category}</p>
                  <p className="text-base font-bold text-gray-800 leading-snug">{p.name}</p>

                  <div className="flex items-center gap-1 mt-1">
                    <svg className="w-3.5 h-3.5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-xs text-gray-400">({p.rating ?? "4.0"})</span>
                  </div>

                  {p.vendor?.name && (
                    <p className="text-xs text-gray-400">By <span className="text-green-600 font-medium">{p.vendor.name}</span></p>
                  )}

                  <div className="flex items-center justify-between mt-auto pt-3">
                    <div className="flex items-center gap-2">
                      <span className="text-green-500 font-bold text-sm">${p.price}</span>
                      {p.oldPrice && <span className="text-gray-400 text-xs line-through">${p.oldPrice}</span>}
                    </div>
                    <AddButton product={p} />
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
