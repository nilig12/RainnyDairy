"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { CATEGORY_SUB_FILTERS, WEIGHT_OPTIONS } from "@/lib/productsData";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import PageHeader from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const PRODUCTS_PER_PAGE = 9;

const CATEGORY_ITEMS = [
  { name: "Milks & Dairies", count: 11 },
  { name: "Sweets",          count: 13 },
  { name: "Baby Nutrition",  count: 15 },
  { name: "Beverages",       count: 25 },
  { name: "Ice Cream",       count: 32 },
];

// SVG icons for the "All Products" category cards
const CAT_SVGS = {
  "Milks & Dairies": (
    <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none" stroke="#5a3e2b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="10" y="18" width="12" height="22" rx="2"/><path d="M10 22c0-4 12-4 12 0"/><path d="M13 18v-4l3-4 3 4v4"/>
      <rect x="26" y="14" width="12" height="26" rx="2"/><path d="M26 20h12"/><path d="M29 14v-3"/><path d="M35 14v-3"/>
    </svg>
  ),
  "Sweets": (
    <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none" stroke="#5a3e2b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 28c0-6.627 5.373-12 12-12s12 5.373 12 12"/><ellipse cx="24" cy="30" rx="12" ry="6"/>
      <path d="M18 24c1-2 3-3 6-3s5 1 6 3"/><path d="M16 34c1 2 4 4 8 4s7-2 8-4"/><circle cx="24" cy="20" r="2" fill="#5a3e2b"/>
    </svg>
  ),
  "Baby Nutrition": (
    <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none" stroke="#5a3e2b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="14" y="16" width="16" height="22" rx="4"/><path d="M20 16v-3a2 2 0 014 0v3"/>
      <path d="M30 22h3a1 1 0 010 6h-3"/><path d="M18 28h8"/><path d="M18 32h5"/>
    </svg>
  ),
  "Beverages": (
    <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none" stroke="#5a3e2b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 14h16l-2 24H16L14 14z"/><path d="M14 14h16"/><path d="M30 20h4a2 2 0 010 4h-4"/>
      <path d="M17 22h10"/><path d="M18 28h8"/><path d="M16 10h12"/>
    </svg>
  ),
  "Ice Cream": (
    <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none" stroke="#5a3e2b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 26l6 14 6-14"/><circle cx="24" cy="18" r="8"/><path d="M16 26h16"/>
      <path d="M20 14c0-2 2-4 4-4"/><path d="M22 10c1-1 2-1 3-1"/>
    </svg>
  ),
};

function CartButton({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        addToCart(product);
        setAdded(true);
        setTimeout(() => setAdded(false), 1500);
      }}
      className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors shrink-0 ${added ? "bg-green-500" : "bg-[#2D1B14]"}`}
    >
      {added ? (
        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7"/>
        </svg>
      ) : (
        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
        </svg>
      )}
    </button>
  );
}

function ProductCard({ p }) {
  const { toggleWishlist, isWishlisted } = useWishlist();
  const wished = isWishlisted(p._id);
  return (
    <Link href={`/products/${p.slug}`}>
      <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow flex flex-col cursor-pointer h-full">
        <div className="relative flex items-center justify-center h-52 px-6 pt-6 pb-4 rounded-t-2xl" style={{ backgroundColor: p.bg }}>
          <button onClick={(e) => { e.preventDefault(); toggleWishlist(p); }}
            className="absolute top-3 left-3 w-8 h-8 bg-white rounded-full shadow flex items-center justify-center hover:scale-110 transition-transform">
            <svg className={`w-4 h-4 ${wished ? "text-red-500 fill-red-500" : "text-gray-400"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
            </svg>
          </button>
          <img src={p.img} alt={p.name} className="h-36 w-auto object-contain drop-shadow-md"
            onError={(e) => { e.target.src = "/images/D1.png"; }}/>
        </div>
        <div className="p-4 flex flex-col gap-2 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-bold text-[#1a2e44] text-sm leading-snug">{p.name}</h3>
            <span className="flex items-center gap-0.5 text-xs text-gray-500 shrink-0 mt-0.5">
              <svg className="w-3.5 h-3.5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
              </svg>
              <span className="font-medium">{p.rating}/5</span>
            </span>
          </div>
          <p className="text-xs text-gray-400 leading-relaxed">{p.desc}</p>
          <div className="flex items-center justify-between mt-auto pt-2">
            <span className="text-green-500 font-bold text-base">${typeof p.price === "number" ? p.price.toFixed(2) : p.price}</span>
            <CartButton product={p}/>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeSubCat, setActiveSubCat] = useState("");
  const [priceRange, setPriceRange] = useState(50);
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState("grid");
  const [sidebarCategories, setSidebarCategories] = useState([]);

  useEffect(() => {
    fetch("/api/categories")
      .then((r) => r.json())
      .then((data) => setSidebarCategories(Array.isArray(data) ? data : []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const cat = searchParams.get("category");
    setActiveCategory(cat || "All");
    setActiveSubCat("");
    setCurrentPage(1);
  }, [searchParams]);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (activeCategory !== "All") params.set("category", activeCategory);
    if (search) params.set("search", search);
    if (sort !== "default") params.set("sort", sort);
    const res = await fetch(`/api/products?${params}`);
    const data = await res.json();
    setProducts(Array.isArray(data) ? data : []);
    setLoading(false);
  }, [activeCategory, search, sort]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const isCategoryView = activeCategory !== "All";
  const subFilters = isCategoryView ? (CATEGORY_SUB_FILTERS[activeCategory] || []) : [];
  const featuredProducts = products.slice(0, 4);

  const totalPages = Math.ceil(products.length / PRODUCTS_PER_PAGE);
  const paginated = products.slice((currentPage - 1) * PRODUCTS_PER_PAGE, currentPage * PRODUCTS_PER_PAGE);
  const goTo = (p) => { setCurrentPage(p); window.scrollTo({ top: 0, behavior: "smooth" }); };

  const navCat = (cat) => {
    if (cat === "All") router.push("/products");
    else router.push(`/products?category=${encodeURIComponent(cat)}`);
  };

  return (
    <main className="w-full min-h-screen bg-white pb-20">
      <PageHeader
        title={isCategoryView ? activeCategory : "All Products"}
        crumbs={isCategoryView ? [{ label: "Products", href: "/products" }] : []}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Top bar — search + view + count + sort all in one row */}
        <div className="flex items-center gap-4 mb-8 flex-wrap">
          {/* Search */}
          <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
            <Input
              placeholder="Search"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
              className="w-40 border-0 rounded-none h-10 focus-visible:ring-0"
            />
            <button className="px-3 py-2.5 text-gray-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"/>
              </svg>
            </button>
          </div>
          {/* View toggles */}
          <div className="flex items-center gap-1">
            <Button
              variant={viewMode === "grid" ? "default" : "outline"}
              onClick={() => setViewMode("grid")}
              className={`w-10 h-10 p-0 shrink-0 ${viewMode === "grid" ? "bg-yellow-400 border-yellow-400 hover:bg-yellow-300 text-gray-900" : ""}`}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z"/>
              </svg>
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "outline"}
              onClick={() => setViewMode("list")}
              className={`w-10 h-10 p-0 shrink-0 ${viewMode === "list" ? "bg-yellow-400 border-yellow-400 hover:bg-yellow-300 text-gray-900" : ""}`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
            </Button>
          </div>
          {/* Results count */}
          <p className="text-sm text-gray-500">
            Showing {products.length === 0 ? 0 : (currentPage - 1) * PRODUCTS_PER_PAGE + 1}–{Math.min(currentPage * PRODUCTS_PER_PAGE, products.length)} of {products.length} results
          </p>
          {/* Sort */}
          <div className="ml-auto">
            <Select value={sort} onValueChange={(v) => { setSort(v); setCurrentPage(1); }}>
              <SelectTrigger className="w-44 h-10">
                <SelectValue placeholder="Default Sorting" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="default">Default Sorting</SelectItem>
                <SelectItem value="price-asc">Price: Low to High</SelectItem>
                <SelectItem value="price-desc">Price: High to Low</SelectItem>
                <SelectItem value="rating">Rating</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex gap-8">
          {/* ── Sidebar ── */}
          <aside className="w-56 shrink-0 flex flex-col gap-6">

            {isCategoryView ? (
              /* ── Category-specific sidebar ── */
              <>
                {/* Sub-categories with radio buttons */}
                <div>
                  <h3 className="font-bold text-[#1a2e44] text-base mb-4">Categories</h3>
                  <ul className="flex flex-col gap-2.5">
                    {subFilters.map((sub) => (
                      <li key={sub}>
                        <label className="flex items-center gap-2.5 cursor-pointer group">
                          <input type="radio" name="subcat" checked={activeSubCat === sub}
                            onChange={() => setActiveSubCat(sub)}
                            className="w-4 h-4 accent-[#2D1B14] cursor-pointer"/>
                          <span className={`text-sm transition-colors ${activeSubCat === sub ? "text-[#2D1B14] font-semibold" : "text-gray-600 group-hover:text-gray-900"}`}>
                            {sub}
                          </span>
                        </label>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-gray-100" />

                {/* Filter by Price */}
                <div>
                  <h3 className="font-bold text-[#1a2e44] text-base mb-4">Filter By Price</h3>
                  <input type="range" min={5} max={50} value={priceRange}
                    onChange={(e) => setPriceRange(Number(e.target.value))}
                    className="w-full h-1.5 rounded-lg appearance-none cursor-pointer"
                    style={{ background: `linear-gradient(to right, #2D1B14 0%, #2D1B14 ${((priceRange - 5) / 45) * 100}%, #e5e7eb ${((priceRange - 5) / 45) * 100}%, #e5e7eb 100%)` }}
                  />
                  <p className="text-sm text-gray-600 mt-3">
                    Range: <span className="font-semibold">${5} - ${priceRange}</span>
                  </p>
                </div>

                <div className="border-t border-gray-100" />

                {/* Featured Products */}
                <div>
                  <h3 className="font-bold text-[#1a2e44] text-base mb-4">Featured Products</h3>
                  <div className="flex flex-col gap-3">
                    {featuredProducts.map((p) => (
                      <Link key={p.id} href={`/products/${p.slug}`} className="flex items-center gap-3 group">
                        <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 flex items-center justify-center" style={{ backgroundColor: p.bg }}>
                          <img src={p.img} alt={p.name} className="w-10 h-10 object-contain"
                            onError={(e) => { e.target.src = "/images/D1.png"; }}/>
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-gray-700 group-hover:text-[#2D1B14] transition-colors leading-snug truncate">{p.name}</p>
                          <p className="text-xs mt-0.5">
                            <span className="text-gray-400 line-through mr-1">${p.oldPrice}</span>
                            <span className="text-green-500 font-bold">${typeof p.price === "number" ? p.price.toFixed(2) : p.price}</span>
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              /* ── All Products sidebar ── */
              <>
                {/* Categories with SVG icons */}
                <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
                  <h3 className="text-xl font-bold text-[#1a2e44] mb-1">Categories</h3>
                  <div className="w-12 h-0.5 bg-green-400 mb-4"/>
                  <ul className="flex flex-col gap-2.5">
                    {sidebarCategories.map((cat) => (
                      <li key={cat._id}
                        onClick={() => navCat(cat.name)}
                        className={`flex items-center justify-between border rounded-xl px-2.5 py-2 cursor-pointer transition-all ${
                          activeCategory === cat.name ? "border-yellow-400 bg-yellow-50" : "border-gray-100 hover:border-yellow-300 hover:bg-gray-50"
                        }`}>
                        <div className="flex items-center gap-2">
                          <div className="w-9 h-9 flex items-center justify-center shrink-0">{CAT_SVGS[cat.name]}</div>
                          <span className={`text-xs font-medium ${activeCategory === cat.name ? "text-yellow-600" : "text-gray-700"}`}>{cat.name}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Filter by Price */}
                <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
                  <h3 className="font-bold text-[#1a2e44] text-base mb-4">Filter By Price</h3>
                  <input type="range" min={20} max={250} value={priceRange}
                    onChange={(e) => setPriceRange(Number(e.target.value))}
                    className="w-full h-1.5 rounded-lg appearance-none cursor-pointer"
                    style={{ background: `linear-gradient(to right, #2D1B14 0%, #2D1B14 ${((priceRange - 20) / 230) * 100}%, #e5e7eb ${((priceRange - 20) / 230) * 100}%, #e5e7eb 100%)` }}
                  />
                  <p className="text-sm text-gray-700 font-medium mt-3 mb-3">Price : <span className="font-bold">${20} – ${priceRange}</span></p>
                  <Button className="w-full bg-[#2D1B14] hover:bg-black text-white font-bold">Filter</Button>
                </div>

                {/* Weight */}
                <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
                  <h3 className="font-bold text-[#1a2e44] text-base mb-4">Weight</h3>
                  <ul className="flex flex-col gap-2.5">
                    {WEIGHT_OPTIONS.map((w) => (
                      <li key={w}>
                        <label className="flex items-center gap-2.5 cursor-pointer group">
                          <input type="checkbox" className="w-4 h-4 rounded border-gray-300 accent-[#2D1B14] cursor-pointer"/>
                          <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">{w}</span>
                        </label>
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            )}
          </aside>

          {/* ── Product Grid ── */}
          <div className="flex-1 min-w-0">
            {loading ? (
              <div className="flex items-center justify-center h-64">
                <div className="w-10 h-10 border-4 border-[#2D1B14] border-t-transparent rounded-full animate-spin" />
              </div>
            ) : paginated.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                <p className="text-lg font-medium">No products found</p>
                <Button variant="link" onClick={() => navCat("All")} className="mt-4 text-[#2D1B14]">
                View all products
              </Button>
              </div>
            ) : viewMode === "grid" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginated.map((p) => <ProductCard key={p._id} p={p}/>)}
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {paginated.map((p) => (
                  <Link key={p._id} href={`/products/${p.slug}`}>
                    <div className="flex gap-5 bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
                      <div className="w-36 h-32 flex items-center justify-center shrink-0 px-4" style={{ backgroundColor: p.bg }}>
                        <img src={p.img} alt={p.name} className="h-24 w-auto object-contain" onError={(e) => { e.target.src = "/images/D1.png"; }}/>
                      </div>
                      <div className="flex flex-col justify-center gap-1 py-4 pr-4 flex-1">
                        <h3 className="font-bold text-[#1a2e44] text-sm">{p.name}</h3>
                        <p className="text-xs text-gray-400">{p.desc}</p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-green-500 font-bold">${typeof p.price === "number" ? p.price.toFixed(2) : p.price}</span>
                          <CartButton product={p}/>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-12">
                <button onClick={() => goTo(Math.max(1, currentPage - 1))} disabled={currentPage === 1}
                  className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:border-[#2D1B14] disabled:opacity-30">←</button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => {
                  if (n === 1 || n === totalPages || Math.abs(n - currentPage) <= 1)
                    return (
                      <button key={n} onClick={() => goTo(n)}
                        className={`w-9 h-9 flex items-center justify-center rounded-lg text-sm font-bold transition-all ${currentPage === n ? "bg-[#2D1B14] text-white" : "border border-gray-200 text-gray-600 hover:border-[#2D1B14]"}`}>
                        {n}
                      </button>
                    );
                  if (Math.abs(n - currentPage) === 2) return <span key={n} className="text-gray-400">...</span>;
                  return null;
                })}
                <button onClick={() => goTo(Math.min(totalPages, currentPage + 1))} disabled={currentPage === totalPages}
                  className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:border-[#2D1B14] disabled:opacity-30">→</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
