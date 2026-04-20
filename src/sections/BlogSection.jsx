"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Blog1 from "@/assets/images/Blog1.png";
import Blog2 from "@/assets/images/Blog2.jpg";
import Blog3 from "@/assets/images/Blog3.jpg";
import Blog4 from "@/assets/images/Blog4.jpg";
import Blog5 from "@/assets/images/Blog5.jpg";

const BLOG_POSTS = [
  {
    id: 1,
    title: "From Pasture to Prosperity: The Art of Cow Farming",
    excerpt: "Lorem ipsum dolor sit amet consectetur of a adipiscing elitilmim semper adipiscing massa gravida nisi cras enim quis nibholm varius amet gravida ut facilisis neque egestas.",
    image: Blog1,
    author: "Admin",
    date: "October 30, 2022",
    isLarge: true,
  },
  {
    id: 2,
    title: "Creamy Goodness in Every Bite: The Magic of Dairy",
    image: Blog2,
    author: "Admin",
    date: "October 30, 2022",
  },
  {
    id: 3,
    title: "Exploring the World of Dairy Products",
    image: Blog3,
    author: "Admin",
    date: "October 30, 2022",
  },
  {
    id: 4,
    title: "Animal Farming: The Backbone of Agriculture and Nutrition",
    image: Blog4,
    author: "Admin",
    date: "October 30, 2022",
  },
  {
    id: 5,
    title: "Farm Fresh to Your Doorstep: How We Deliver Pure Dairy Daily",
    image: Blog5,
    author: "Admin",
    date: "October 30, 2022",
  },
];

export default function BlogSection() {
  const mainPost = BLOG_POSTS[0];
  const secondaryPosts = BLOG_POSTS.slice(1);

  return (
    <section className="w-full py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Row */}
        <div className="flex justify-between items-center border-b border-blue-400 pb-4 mb-10">
          <h2 className="text-yellow-500 font-bold text-sm uppercase tracking-widest">
            Our Blog & Articls
          </h2>
          <Button asChild className="px-6 py-2.5 bg-[#3d2b1f] text-white text-sm font-bold rounded-full hover:bg-black h-auto">
            <Link href="/blog">Read All Article</Link>
          </Button>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left: Large Featured Post */}
          <Link href="/blog" className="lg:col-span-6">
            <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow border border-gray-100 h-full cursor-pointer">
              <div className="relative h-96 w-full">
                <Image 
                  src={mainPost.image} 
                  alt={mainPost.title} 
                  fill 
                  className="object-cover"
                />
              </div>
              <div className="p-8">
                <div className="flex items-center gap-4 mb-4">
                  <span className="flex items-center gap-1.5 text-xs text-gray-500">
                    <span className="text-green-500">👤</span> Posted by {mainPost.author}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-gray-500">
                    <span className="text-green-500">📅</span> {mainPost.date}
                  </span>
                </div>
                <h3 className="text-2xl font-black text-slate-800 mb-4 leading-tight">
                  {mainPost.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {mainPost.excerpt}
                </p>
              </div>
            </div>
          </Link>

          {/* Right: 2x2 Small Posts Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {secondaryPosts.map((post) => (
              <Link href="/blog" key={post.id} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow border border-gray-100 cursor-pointer">
                <div className="relative h-44 w-full">
                  <Image 
                    src={post.image} 
                    alt={post.title} 
                    fill 
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-[10px] text-gray-500 flex items-center gap-1">
                      <span className="text-green-500">👤</span> {post.author}
                    </span>
                    <span className="text-[10px] text-gray-500 flex items-center gap-1">
                      <span className="text-green-500">📅</span> {post.date}
                    </span>
                  </div>
                  <h4 className="text-sm font-black text-slate-800 leading-snug group-hover:text-green-600 transition-colors">
                    {post.title}
                  </h4>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}