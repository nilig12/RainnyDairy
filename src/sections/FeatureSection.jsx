import Image from "next/image";
import c4 from "@/assets/images/c4.jpg";
import c5 from "@/assets/images/c5.jpg";
import c6 from "@/assets/images/c6.jpg";

const features = [
  {
    percentage: "94%",
    title: "Education Support",
    desc: "Provide essential healthcare services and resources to communities",
    image: c4, // Replace with your actual path
    icon: (
      <div className="grid grid-cols-2 gap-1 w-6 h-6 border-2 border-yellow-400 p-0.5 rounded-sm">
        <div className="bg-yellow-400/20 border border-yellow-400"></div>
        <div className="bg-yellow-400/20 border border-yellow-400"></div>
        <div className="bg-yellow-400/20 border border-yellow-400"></div>
        <div className="bg-yellow-400/20 border border-yellow-400"></div>
      </div>
    ),
    order: "img-first",
  },
  {
    percentage: "95%",
    title: "Food Support",
    desc: "Provide essential healthcare services and resources to communities",
    image: c5, // Replace with your actual path
    icon: (
      <svg className="w-8 h-8 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M12 7a5 5 0 100 10 5 5 0 000-10z" />
      </svg>
    ),
    order: "text-first",
  },
  {
    percentage: "96%",
    title: "Naturally Raised, Happy Cows",
    desc: "Provide essential healthcare services and resources to communities",
    image: c6, // Replace with your actual path
    icon: (
      <svg className="w-10 h-10 text-yellow-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 3L14.5 9H20L15.5 13L17 19L12 15L7 19L8.5 13L4 9H9.5L12 3Z" />
      </svg>
    ),
    order: "img-first-right",
  },
];

export default function FeatureSection() {
  return (
    <section className="bg-[#FFF5F0] py-10 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-yellow-500 text-xl">✦</span>
            <span className="text-xs font-bold tracking-[0.2em] text-gray-800 uppercase">
              Our Feature
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
            Discover the features that <br /> define our dairy
          </h2>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
          
          {/* Column 1: Image top, Text bottom */}
          <div className="flex flex-col gap-12">
            <div className="relative h-[300px] w-full rounded-[40px] overflow-hidden shadow-lg">
              <Image src={c5} alt="Factory" fill className="object-cover" />
            </div>
            <div className="px-4">
              <div className="flex justify-between items-start mb-4">
                <span className="text-5xl font-bold text-gray-900">95%</span>
                <LeafIcon className="w-10 h-10 text-yellow-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Food Support</h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-[250px]">
                Provide essential healthcare services and resources to communities
              </p>
            </div>
          </div>

          {/* Column 2: Text top, Image bottom */}
          <div className="flex flex-col gap-12 md:translate-y-[-20px]">
             <div className="px-4">
              <div className="flex justify-between items-start mb-4">
                <span className="text-5xl font-bold text-gray-900">94%</span>
                <SquaresIcon className="w-10 h-10 text-yellow-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Education Support</h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-[250px]">
                Provide essential healthcare services and resources to communities
              </p>
            </div>
            <div className="relative h-[300px] w-full rounded-[40px] overflow-hidden shadow-lg">
              <Image src={c4} alt="Grazing" fill className="object-cover" />
            </div>
          </div>

          {/* Column 3: Image top, Text bottom */}
          <div className="flex flex-col gap-12">
            <div className="relative h-[300px] w-full rounded-[40px] overflow-hidden shadow-lg">
              <Image src={c6} alt="Farmer" fill className="object-cover" />
            </div>
            <div className="px-4">
              <div className="flex justify-between items-start mb-4">
                <span className="text-5xl font-bold text-gray-900">96%</span>
                <SunIcon className="w-10 h-10 text-yellow-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Naturally Raised, Happy Cows</h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-[250px]">
                Provide essential healthcare services and resources to communities
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

// Simple Helper Components for Icons
function LeafIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M11 20L7 14.8C5.3 12.6 5.1 9.5 6.4 7.1C7.7 4.7 10.3 3.3 13 3.3C15.7 3.3 18.3 4.7 19.6 7.1C20.9 9.5 20.7 12.6 19 14.8L15 20" />
      <path d="M13 3.3V20" />
    </svg>
  );
}

function SquaresIcon({ className }) {
  return (
    <div className={`grid grid-cols-2 gap-1 border-2 border-yellow-400 p-1 rounded ${className}`}>
      <div className="bg-yellow-400/20 w-full h-full"></div>
      <div className="bg-yellow-400/20 w-full h-full"></div>
      <div className="bg-yellow-400/20 w-full h-full"></div>
      <div className="bg-yellow-400/20 w-full h-full"></div>
    </div>
  );
}

function SunIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41m12.73-12.73l-1.41 1.41" />
    </svg>
  );
}