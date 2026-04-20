import Image from "next/image";
import c1 from "@/assets/images/c1.jpg";
import c2 from "@/assets/images/c2.jpg";
import c3 from "@/assets/images/c3.jpg";

export default function WhyChooseUs() {
  return (
    <section className="bg-[#2D1B14] py-20 px-6 md:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        
        {/* --- Left Content --- */}
        <div className="lg:w-1/2">
          {/* Label */}
          <div className="flex items-center gap-2 mb-6">
            <span className="text-yellow-500 text-xl">✦</span>
            <span className="text-xs font-bold tracking-[0.2em] text-white uppercase border border-blue-400 px-3 py-1">
              Why Choose Us
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
            Where freshness and trust <br /> come together daily
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-10 max-w-lg">
            We go beyond just delivering milk — we deliver trust, purity, and a
            promise of health. Every drop of milk comes from well-cared-for cows,
            raised in a clean and natural environment.
          </p>

          {/* Bullet Points */}
          <div className="flex flex-wrap gap-x-10 gap-y-4 mb-10 border-b border-gray-700 pb-10">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-yellow-500 flex items-center justify-center">
                <svg className="w-4 h-4 text-[#2D1B14]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-white font-medium">100% Pure and Fresh Milk</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-yellow-500 flex items-center justify-center">
                <svg className="w-4 h-4 text-[#2D1B14]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-white font-medium">Ethically Raised, Grass-Fed Cows</span>
            </div>
          </div>

          {/* Pain Points Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12 border-b border-gray-700 pb-10">
            <div className="flex items-center gap-4">
              <span className="text-3xl">📝</span>
              <span className="text-white font-bold text-lg leading-tight">Inconsistent <br /> Milk Quality</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-3xl text-yellow-500">⚙️</span>
              <span className="text-white font-bold text-lg leading-tight">Lack of Trust in <br /> Local Vendors</span>
            </div>
          </div>

          {/* Footer CTA & Testimonial Mini */}
          <div className="flex flex-wrap items-center gap-10">
            <div className="flex items-center gap-4">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-yellow-500 bg-yellow-400 flex items-center justify-center">
                <span className="text-[#2D1B14] font-bold text-lg">S</span>
              </div>
              <div>
                <p className="text-white font-bold text-sm">Sarah Mitchell</p>
                <p className="text-gray-400 text-xs">Marketing Director</p>
              </div>
            </div>

            <button className="bg-[#D4E27D] hover:bg-[#c5d36e] text-[#302118] font-bold py-3 px-6 rounded-lg flex items-center gap-3 transition-colors">
              Join Our Milk Dairy
              <span className="bg-[#1A4D4E] text-white rounded p-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </button>
          </div>
        </div>

        {/* --- Right Image Composition --- */}
        <div className="lg:w-1/2 relative h-[600px] w-full mt-10 lg:mt-0">
          {/* Main Large Image */}
          <div className="absolute top-0 left-0 w-[60%] h-[450px] rounded-3xl overflow-hidden shadow-2xl z-20">
            <Image src={c1} alt="Dairy Worker" fill className="object-cover" />
          </div>

          {/* Secondary Image */}
          <div className="absolute top-10 right-0 w-[50%] h-[350px] rounded-3xl overflow-hidden shadow-xl z-10">
            <Image src={c2} alt="Vet with cow" fill className="object-cover" />
          </div>

          {/* Bottom Wide Image */}
          <div className="absolute bottom-0 right-0 w-[70%] h-[180px] rounded-3xl overflow-hidden border-8 border-[#2D1B14] shadow-2xl z-30">
            <Image src={c3} alt="Milking process" fill className="object-cover" />
          </div>
        </div>

      </div>
    </section>
  );
}