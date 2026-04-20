import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { User, Calendar } from "lucide-react";
import { FaLinkedinIn, FaInstagram, FaFacebookF } from "react-icons/fa";
import { ALL_BLOG_POSTS, POPULAR_CATEGORIES, TAGS } from "@/lib/blogData";
import CommentsSection from "./CommentsSection";

export async function generateStaticParams() {
  return ALL_BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const post = ALL_BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) return {};
  return { title: `${post.title} | Ranny Dairy` };
}

export default function BlogDetailPage({ params }) {
  const post = ALL_BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const currentIndex = ALL_BLOG_POSTS.findIndex((p) => p.slug === params.slug);
  const prevPost = currentIndex > 0 ? ALL_BLOG_POSTS[currentIndex - 1] : null;
  const nextPost = currentIndex < ALL_BLOG_POSTS.length - 1 ? ALL_BLOG_POSTS[currentIndex + 1] : null;
  const related = ALL_BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 2);

  return (
    <main className="w-full min-h-screen bg-white pb-20">
      {/* Header Bar */}
      <div className="bg-[#3D2B1F] py-4 px-6 mb-10 md:px-16">
        <p className="text-white text-xs font-bold uppercase tracking-widest">Blog</p>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <div className="flex flex-col lg:flex-row gap-12">

          {/* ── Main Content ── */}
          <article className="flex-1 min-w-0">
            {/* Hero Image */}
            <div className="relative w-full h-[420px] rounded-2xl overflow-hidden mb-8">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Meta */}
            <div className="flex items-center gap-6 mb-4">
              <div className="flex items-center gap-2 text-[#3D2B1F]/60 text-sm">
                <User size={14} className="text-green-500" />
                <span>By : {post.author}</span>
              </div>
              <div className="flex items-center gap-2 text-[#3D2B1F]/60 text-sm">
                <Calendar size={14} className="text-green-500" />
                <span>{post.date}</span>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-2xl md:text-3xl font-bold text-[#3D2B1F] leading-tight mb-6">
              {post.title}
            </h1>

            {/* Body */}
            <p className="text-gray-500 text-sm leading-relaxed mb-8">{post.body}</p>

            {/* Quote Block */}
            <blockquote className="border-l-4 border-blue-400 bg-blue-50 rounded-r-2xl px-8 py-6 mb-8">
              <span className="text-blue-400 text-3xl font-serif leading-none block mb-2">"</span>
              <p className="text-gray-700 italic text-base leading-relaxed">{post.quote}</p>
            </blockquote>

            {/* Extra Body */}
            <p className="text-gray-500 text-sm leading-relaxed mb-10">{post.bodyExtra}</p>

            {/* ── Related Tags + Social Share ── */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6 border-t border-b border-gray-200">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="font-bold text-[#3D2B1F] text-sm">Releted Tags</span>
                {["Ghee", "Paneer", "Curd"].map((tag) => (
                  <span key={tag} className="px-4 py-1.5 bg-[#3D2B1F] text-white text-xs font-medium rounded-full cursor-pointer hover:bg-[#2a1d14] transition-colors">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-3">
                <span className="font-bold text-[#3D2B1F] text-sm">Social Share</span>
                {[FaLinkedinIn, FaInstagram, FaFacebookF].map((Icon, i) => (
                  <a key={i} href="#" className="w-8 h-8 rounded-full bg-yellow-400 flex items-center justify-center hover:bg-yellow-500 transition-colors">
                    <Icon className="text-white text-xs" />
                  </a>
                ))}
              </div>
            </div>

            {/* ── Prev / Next ── */}
            <div className="flex items-center justify-between py-6">
              {prevPost ? (
                <Link href={`/blog/${prevPost.slug}`} className="flex items-center gap-2 text-sm font-bold text-[#3D2B1F] hover:text-yellow-500 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                  Prev
                </Link>
              ) : <span />}
              {nextPost ? (
                <Link href={`/blog/${nextPost.slug}`} className="flex items-center gap-2 text-sm font-bold text-[#3D2B1F] hover:text-yellow-500 transition-colors">
                  Next
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </Link>
              ) : <span />}
            </div>

            {/* ── Author Card ── */}
            <div className="bg-gray-50 rounded-2xl p-8 flex flex-col items-center text-center gap-3 mb-10">
              <div className="relative w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-md">
                <Image src={post.image} alt="Author" fill className="object-cover" />
              </div>
              <div>
                <p className="font-bold text-[#3D2B1F] text-lg">Billy wallson</p>
                <p className="text-gray-400 text-sm">Senior Director</p>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed max-w-md italic">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut ali.
              </p>
            </div>

            {/* ── Comments + Form ── */}
            <CommentsSection />

          </article>

          {/* ── Sidebar ── */}
          <aside className="w-full lg:w-[320px] shrink-0 flex flex-col gap-10">

            {/* Search */}
            <div>
              <h3 className="text-lg font-bold text-[#3D2B1F] border-b border-gray-200 pb-3 mb-5">
                Search News
              </h3>
              <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                <input
                  type="text"
                  placeholder="Search Here..."
                  className="flex-1 px-4 py-3 text-sm outline-none text-gray-600 placeholder-gray-400"
                />
                <button className="bg-yellow-400 px-4 py-3 hover:bg-yellow-500 transition-colors">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Popular Category */}
            <div>
              <h3 className="text-lg font-bold text-[#3D2B1F] border-b border-gray-200 pb-3 mb-5">
                Popular Category
              </h3>
              <ul className="flex flex-col gap-3">
                {POPULAR_CATEGORIES.map((cat) => (
                  <li key={cat} className="text-center text-gray-600 text-sm hover:text-[#3D2B1F] cursor-pointer transition-colors">
                    {cat}
                  </li>
                ))}
              </ul>
            </div>

            {/* Follow Us */}
            <div>
              <h3 className="text-lg font-bold text-[#3D2B1F] border-b border-gray-200 pb-3 mb-5">
                Follow Us
              </h3>
              <div className="flex justify-center gap-4">
                {[FaLinkedinIn, FaInstagram, FaFacebookF].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center hover:bg-yellow-500 transition-colors"
                  >
                    <Icon className="text-white text-sm" />
                  </a>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div>
              <h3 className="text-lg font-bold text-[#3D2B1F] border-b border-gray-200 pb-3 mb-5">
                Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 bg-[#3D2B1F] text-white text-xs font-medium rounded-full cursor-pointer hover:bg-[#2a1d14] transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Related Posts */}
            <div>
              <h3 className="text-lg font-bold text-[#3D2B1F] border-b border-gray-200 pb-3 mb-5">
                Related Posts
              </h3>
              <div className="flex flex-col gap-4">
                {related.map((p) => (
                  <Link key={p.id} href={`/blog/${p.slug}`} className="flex gap-3 group">
                    <div className="relative w-20 h-16 rounded-lg overflow-hidden shrink-0">
                      <Image src={p.image} alt={p.title} fill className="object-cover" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-1">{p.date}</p>
                      <p className="text-sm font-semibold text-[#3D2B1F] leading-snug group-hover:text-green-700 transition-colors line-clamp-2">
                        {p.title}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

          </aside>
        </div>
      </div>
    </main>
  );
}
