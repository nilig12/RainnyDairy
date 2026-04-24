"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { useParams } from "next/navigation";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";

const BADGE_COLORS = ["bg-red-500", "bg-blue-500", "bg-green-500", "bg-pink-500"];

function CartBtn({ label = "Add to cart", onAdd }) {
  const [added, setAdded] = useState(false);
  return (
    <button
      onClick={() => { onAdd(); setAdded(true); setTimeout(() => setAdded(false), 1500); }}
      className={`flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-sm text-white transition-colors ${added ? "bg-green-500" : "bg-[#2D1B14] hover:bg-black"}`}
    >
      {added ? (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
        </svg>
      ) : (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )}
      {added ? "Added!" : label}
    </button>
  );
}

export default function ProductDetailPage() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [related, setRelated]   = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    async function load() {
      const res = await fetch(`/api/products/${slug}`);
      if (!res.ok) { notFound(); return; }
      const data = await res.json();
      setProduct(data);

      const relRes = await fetch(`/api/products?category=${encodeURIComponent(data.category)}`);
      const relData = await relRes.json();
      setRelated(relData.filter((p) => p.slug !== slug).slice(0, 4));
      setLoading(false);
    }
    load();
  }, [slug]);

  const [activeImg, setActiveImg] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState("description");

  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  useEffect(() => {
    if (product) {
      setActiveImg(prev => prev ?? product.img);
      setSelectedSize(prev => prev ?? product.defaultSize);
    }
  }, [product]);

  if (loading) return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="w-10 h-10 border-4 border-[#2D1B14] border-t-transparent rounded-full animate-spin" />
    </div>
  );
  if (!product) return notFound();

  const wished = isWishlisted(product._id);

  const tabs = [
    { key: "description", label: "Description" },
    { key: "additional", label: "Additional info" },
    { key: "vendor", label: "Vendor" },
    { key: "reviews", label: `Reviews (${product?.reviewCount || 0})` },
  ];

  return (
    <main className="w-full min-h-screen bg-white pb-20">
      {/* Breadcrumb */}
      <div className="bg-[#2D1B14] py-3 px-6 md:px-16 mb-10">
        <p className="text-white text-sm">
          <Link href="/products" className="hover:text-yellow-400 transition-colors">Products</Link>
          <span className="mx-2 text-gray-400">/</span>
          <span>{product.name}</span>
        </p>
      </div>

      <div className="max-w-5xl mx-auto px-6 md:px-10">

        {/* ── Top Section: Image + Info ── */}
        <div className="flex flex-col lg:flex-row gap-12 mb-12">

          {/* Left: Image Gallery */}
          <div className="lg:w-[420px] shrink-0 flex flex-col gap-4">
            <div className="border border-gray-100 rounded-2xl flex items-center justify-center h-80 bg-white p-6">
              <img
                src={activeImg}
                alt={product.name}
                className="h-64 w-auto object-contain drop-shadow-lg"
                onError={(e) => { e.target.src = "/images/D1.png"; }}
              />
            </div>
            {/* Thumbnails */}
            <div className="flex gap-3">
              {product.thumbnails.map((thumb, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(thumb)}
                  className={`w-20 h-20 rounded-xl border-2 flex items-center justify-center bg-gray-50 overflow-hidden transition-all ${activeImg === thumb ? "border-[#2D1B14]" : "border-gray-100 hover:border-gray-300"}`}
                >
                  <img src={thumb} alt="" className="h-14 w-auto object-contain" onError={(e) => { e.target.src = "/images/D1.png"; }} />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="flex-1 flex flex-col gap-4">
            <h1 className="text-3xl font-bold text-[#1a2e44]">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-2">
              {[1,2,3,4,5].map((star) => (
                <svg key={star} className={`w-4 h-4 ${star <= Math.round(product.rating) ? "text-yellow-400" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
              <span className="text-sm text-gray-500">{product.rating} / 5</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3">
              <span className="text-4xl font-bold text-[#1a2e44]">${product.price}</span>
              <span className="text-sm font-bold text-green-500 bg-green-50 px-2 py-0.5 rounded">{product.discount}</span>
              <span className="text-lg text-gray-400 line-through">${product.oldPrice}</span>
            </div>

            {/* Description */}
            <p className="text-sm text-gray-500 leading-relaxed">{product.desc}</p>

            {/* Size / Weight */}
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-sm font-semibold text-gray-600">Size / Weight:</span>
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSelectedSize(s)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-all ${selectedSize === s ? "bg-[#2D1B14] text-white border-[#2D1B14]" : "border-gray-200 text-gray-600 hover:border-gray-400"}`}
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Qty + Add to cart + Wishlist + Share */}
            <div className="flex items-center gap-3 flex-wrap">
              {/* Quantity */}
              <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                <span className="px-4 py-3 text-sm font-medium text-gray-700 min-w-[40px] text-center">{qty}</span>
                <div className="flex flex-col border-l border-gray-200">
                  <button onClick={() => setQty(q => q + 1)} className="px-2 py-1 text-gray-500 hover:bg-gray-50 text-xs leading-none">▲</button>
                  <button onClick={() => setQty(q => Math.max(1, q - 1))} className="px-2 py-1 text-gray-500 hover:bg-gray-50 text-xs leading-none border-t border-gray-200">▼</button>
                </div>
              </div>
              <CartBtn onAdd={() => addToCart({ ...product, qty })} />
              {/* Wishlist */}
              <button onClick={() => toggleWishlist(product)} className="w-11 h-11 rounded-lg border border-gray-200 flex items-center justify-center hover:border-red-300 transition-colors">
                <svg className={`w-5 h-5 ${wished ? "text-red-500 fill-red-500" : "text-gray-400"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
              {/* Share */}
              <button className="w-11 h-11 rounded-lg border border-gray-200 flex items-center justify-center hover:border-gray-400 transition-colors">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
              </button>
            </div>

            {/* Meta info grid */}
            <div className="grid grid-cols-2 gap-x-8 gap-y-2 pt-4 border-t border-gray-100 text-sm">
              <div><span className="text-gray-400">Type: </span><span className="text-green-500 font-medium">{product.type}</span></div>
              <div><span className="text-gray-400">SKU: </span><span className="text-gray-600">{product.sku}</span></div>
              <div><span className="text-gray-400">MFG: </span><span className="text-green-500 font-medium">{product.mfg}</span></div>
              <div><span className="text-gray-400">Tags: </span>{product.tags.map((t) => <span key={t} className="text-green-500 font-medium mr-1">{t}</span>)}</div>
              <div><span className="text-gray-400">LIFE: </span><span className="text-green-500 font-medium">{product.life}</span></div>
              <div><span className="text-green-500 font-medium">{product.stock}</span></div>
            </div>
          </div>
        </div>

        {/* ── Tabs Section ── */}
        <div className="border border-gray-100 rounded-2xl overflow-hidden mb-12">
          {/* Tab headers */}
          <div className="flex border-b border-gray-100">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-6 py-4 text-sm font-medium transition-colors ${activeTab === tab.key ? "text-green-600 border-b-2 border-green-500 bg-white" : "text-gray-500 hover:text-gray-700"}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="p-8">
            {activeTab === "description" && (
              <div className="text-sm text-gray-600 leading-relaxed space-y-6">
                <p>{product.description}</p>

                <div>
                  <p className="font-semibold text-gray-800 mb-2">• {product.nutritionTitle}</p>
                  <p className="ml-4 mb-2">{product.nutritionIntro}</p>
                  <ul className="ml-8 space-y-1">
                    {product.nutritionItems.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-gray-400 mt-1">•</span>{item}
                      </li>
                    ))}
                  </ul>
                </div>

                <p>{product.nutritionOutro}</p>

                <div>
                  <p className="font-semibold text-gray-800 mb-3">Health Benefits of Buffalo Fat Milk</p>
                  <ul className="space-y-3">
                    {product.benefits.map((b, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-gray-400 mt-1">•</span>
                        <div><span className="font-semibold text-gray-700">{b.title}</span><br /><span className="ml-4">{b.text}</span></div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="font-semibold text-gray-800 mb-2">{product.usesTitle}</p>
                  <p className="ml-4 mb-2">{product.usesIntro}</p>
                  <ul className="ml-8 space-y-1 list-disc">
                    {product.usesList.map((u, i) => <li key={i}>{u}</li>)}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-[#1a2e44] mb-3">Conclusion</h3>
                  <p>{product.conclusion}</p>
                </div>
              </div>
            )}

            {activeTab === "additional" && (
              <div className="text-sm text-gray-600 space-y-3">
                {Object.entries(product.additionalInfo).map(([k, v]) => (
                  <div key={k} className="flex gap-4 border-b border-gray-50 pb-3">
                    <span className="font-semibold text-gray-700 w-32 capitalize">{k}:</span>
                    <span>{v}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "vendor" && (
              <div className="text-sm text-gray-600 space-y-3">
                {Object.entries(product.vendor).map(([k, v]) => (
                  <div key={k} className="flex gap-4 border-b border-gray-50 pb-3">
                    <span className="font-semibold text-gray-700 w-32 capitalize">{k}:</span>
                    <span>{v}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="flex flex-col gap-6">
                {product.reviews?.length > 0 ? (
                  <>
                    {/* Summary */}
                    <div className="flex items-center gap-6 pb-6 border-b border-gray-100">
                      <div className="text-center">
                        <p className="text-5xl font-bold text-[#1a2e44]">{product.rating}</p>
                        <div className="flex gap-0.5 justify-center mt-1">
                          {[1,2,3,4,5].map((star) => (
                            <svg key={star} className={`w-4 h-4 ${star <= Math.round(product.rating) ? "text-yellow-400" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                        <p className="text-xs text-gray-400 mt-1">{product.reviewCount} reviews</p>
                      </div>
                    </div>

                    {/* Reviews list */}
                    <div className="flex flex-col gap-4">
                      {product.reviews.map((review, idx) => (
                        <div key={idx} className="flex flex-col gap-3 p-5 border border-gray-100 rounded-xl">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-[#2D1B14] flex items-center justify-center text-white font-bold text-sm">
                                {review.user?.charAt(0).toUpperCase() || "U"}
                              </div>
                              <div>
                                <p className="font-semibold text-gray-800 text-sm">{review.user}</p>
                                <p className="text-xs text-gray-400">{new Date(review.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>
                              </div>
                            </div>
                            <div className="flex gap-0.5">
                              {[1,2,3,4,5].map((star) => (
                                <svg key={star} className={`w-4 h-4 ${star <= review.rating ? "text-yellow-400" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20">
                                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                              ))}
                            </div>
                          </div>
                          <p className="text-sm text-gray-600 leading-relaxed">{review.comment}</p>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <p className="text-sm text-gray-500">No reviews yet. Be the first to review this product.</p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* ── Related Products ── */}
        {related.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-[#1a2e44] mb-6">Related products</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {related.map((p, i) => (
                <Link key={p._id} href={`/products/${p.slug}`}>
                  <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow flex flex-col cursor-pointer">
                    <div className="relative flex items-center justify-center h-44 px-4 pt-4" style={{ backgroundColor: p.bg }}>
                      {/* Badge */}
                      <span className={`absolute top-2 left-2 text-white text-xs font-bold px-2.5 py-1 rounded-full ${BADGE_COLORS[i % BADGE_COLORS.length]}`}>
                        {["Hot", "-12%", "New", "Hot"][i % 4]}
                      </span>
                      <img src={p.img} alt={p.name} className="h-32 w-auto object-contain drop-shadow" onError={(e) => { e.target.src = "/images/D1.png"; }} />
                    </div>
                    <div className="p-3 flex flex-col gap-1">
                      <h4 className="font-bold text-[#1a2e44] text-sm leading-snug">{p.name}</h4>
                      <p className="text-xs text-gray-400">{p.desc}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-green-500 font-bold">${p.price}</span>
                        <button className="w-8 h-8 rounded-full bg-[#2D1B14] flex items-center justify-center hover:bg-black transition-colors">
                          <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
