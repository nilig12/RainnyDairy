"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { User, Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { ALL_BLOG_POSTS } from "@/lib/blogData";
import PageHeader from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";

const POSTS_PER_PAGE = 6;

const Blog = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(ALL_BLOG_POSTS.length / POSTS_PER_PAGE);
  const indexOfLastPost = currentPage * POSTS_PER_PAGE;
  const indexOfFirstPost = indexOfLastPost - POSTS_PER_PAGE;
  const currentPosts = ALL_BLOG_POSTS.slice(indexOfFirstPost, indexOfLastPost);

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="w-full min-h-screen bg-white pb-20">
      <PageHeader title="Blog" />

      <div className="max-w-7xl mx-auto px-6 md:px-16">
        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {currentPosts.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`}>
              <article className="bg-white rounded-[32px] overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.08)] group cursor-pointer h-full">
                <div className="relative h-[280px] w-full overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="p-8">
                  <div className="flex items-center gap-6 mb-4">
                    <div className="flex items-center gap-2 text-[#3D2B1F]/60 text-xs">
                      <User size={14} className="text-green-500" />
                      <span>Posted by {post.author}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#3D2B1F]/60 text-xs">
                      <Calendar size={14} className="text-green-500" />
                      <span>{post.date}</span>
                    </div>
                  </div>

                  <h2 className="text-xl font-bold text-[#3D2B1F] leading-tight mb-4 group-hover:text-green-700 transition-colors">
                    {post.title}
                  </h2>

                  <p className="text-gray-500 text-sm leading-relaxed mb-6">
                    {post.excerpt}
                  </p>

                  <div className="inline-block">
                    <span className="text-xs font-bold text-[#3D2B1F] uppercase tracking-wider block mb-1">
                      Read More
                    </span>
                    <div className="w-6 h-[2px] bg-[#3D2B1F]" />
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-2 mt-20">
          <Button
            variant="outline"
            size="icon"
            onClick={() => currentPage > 1 && paginate(currentPage - 1)}
            disabled={currentPage === 1}
          >
            <ChevronLeft size={20} />
          </Button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => (
            <Button
              key={number}
              onClick={() => paginate(number)}
              variant={currentPage === number ? "default" : "ghost"}
              size="icon"
              className={currentPage === number ? "bg-[#48BB78] hover:bg-[#48BB78] text-white shadow-lg shadow-green-200" : "text-[#3D2B1F]"}
            >
              {number}
            </Button>
          ))}

          <Button
            variant="outline"
            size="icon"
            onClick={() => currentPage < totalPages && paginate(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            <ChevronRight size={20} />
          </Button>
        </div>
      </div>
    </main>
  );
};

export default Blog;
