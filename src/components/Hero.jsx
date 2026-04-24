import Image from "next/image";
import Link from "next/link";
import HeroBg from "@/assets/images/Herobg.jpg";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar";

const CATEGORIES = [
  { label: "Dairy Product", img: "/images/D1.png", value: "Milks & Dairies" },
  { label: "Sweets",        img: "/images/D2.png", value: "Sweets" },
  { label: "Ice Cream",     img: "/images/D3.png", value: "Ice Cream" },
  { label: "Beverages",     img: "/images/D4.png", value: "Beverages" },
  { label: "Baby Nutrition",img: "/images/D5.png", value: "Baby Nutrition" },
  
];

export default function Hero() {
  return (
    <>
      {/* ── Category Icons Row ── */}
      <section className="w-full bg-gray-50 border-b border-gray-200">
        <div className="flex items-stretch overflow-x-auto scrollbar-none w-full">
          {CATEGORIES.map((cat, index) => (
            <Link
              key={cat.label}
              href={`/products?category=${encodeURIComponent(cat.value)}`}
              className={`flex flex-col items-center justify-center gap-1.5 py-4 px-3 md:py-5 cursor-pointer transition-all duration-200 hover:bg-yellow-50 border-r border-gray-200 last:border-r-0 flex-shrink-0 w-[calc(100%/3)] sm:w-auto md:flex-1 bg-white`}
            >
              <div className="relative">
                <Image
                  src={cat.img}
                  alt={cat.label}
                  width={44}
                  height={44}
                  className="object-contain w-10 h-10 md:w-14 md:h-14"
                />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-400 rounded-full" />
              </div>
              <span className="text-xs md:text-sm text-gray-800 font-semibold text-center leading-tight">
                {cat.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Hero Banner ── */}
      <section className="w-full relative min-h-[420px] md:min-h-[580px] flex items-center">
        <Image
          src={HeroBg}
          alt="Hero background"
          fill
          priority
          className="object-cover object-center"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/55" />

        {/* Content */}
        <div className="relative z-10 px-5 md:px-10 py-10 md:py-16 max-w-xl w-full">
          <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-3 md:mb-4">
            Goodness of milk straight{" "}
            <span className="text-yellow-400">from the source</span>
          </h1>
          <p className="text-gray-200 text-sm md:text-base mb-6 md:mb-8 leading-relaxed">
            Lorem ipsum dolor sit amet consectetur. Pellentesque lacus a duis viverra congue
            massa nisi orci. Ac maecenas orci auctor gravida lacus mi sit.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap items-center gap-4 mb-8 md:mb-10">
            <Button asChild className="flex items-center gap-2 px-5 py-2.5 md:px-6 md:py-3 bg-yellow-400 text-gray-900 font-bold rounded-lg hover:bg-yellow-300 h-auto text-sm md:text-base">
              <a href="#">
                Visit Our Farm
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </Button>
            <Button asChild variant="ghost" className="flex items-center gap-2 text-white font-semibold hover:text-yellow-400 hover:bg-transparent px-0 h-auto text-sm md:text-base">
              <a href="#">
                Subscribe Now
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </Button>
          </div>

          {/* Happy clients */}
          <div className="flex items-center gap-3">
            <AvatarGroup>
              {[["YC", "bg-yellow-400"], ["GC", "bg-green-400"], ["BC", "bg-blue-400"]].map(([initials, color], i) => (
                <Avatar key={i} className="border-2 border-white w-8 h-8 md:w-9 md:h-9">
                  <AvatarFallback className={`${color} text-gray-900 text-xs font-bold`}>{initials}</AvatarFallback>
                </Avatar>
              ))}
            </AvatarGroup>
            <div>
              <p className="text-white font-bold text-xs md:text-sm">Our Happy Client</p>
              <p className="text-gray-300 text-xs">4.5 Review (14k+client)</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
