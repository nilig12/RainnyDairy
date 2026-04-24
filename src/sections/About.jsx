import Image from "next/image";
import about1 from "@/assets/images/about1.jpg";
import about2 from "@/assets/images/about2.jpg";
import PageHeader from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import FeatureSection from "./FeatureSection";
import WhyChooseUs from "./WhyChooseUs";
import TeamSection from "./TeamSection";
import Testimonials from "./Testimonials";
import ExpertiseAndFAQ from "./ExpertiseAndFAQ";

const bullets = [
  "Enjoy fresh, natural milk without any chemicals or additives.",
  "Our milk retains natural creaminess, calcium, and essential vitamins.",
  "Deliver fresh, high-quality dairy products by caring.",
  "Pure, Wholesome Dairy Products You Can Trust.",
];

export default function About() {
  return (
    <>
      <PageHeader title="About Us" />
      <section id="about" className="w-full">
        {/* ── About Section ── */}
        <div className="max-w-7xl mx-auto px-6 md:px-16 py-24 flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left: Overlapping images */}
          <div className="relative w-full lg:w-1/2 h-[500px]">
            {/* Background Image (Farm) */}
            <div className="absolute top-0 left-0 w-[70%] h-[350px] rounded-3xl overflow-hidden border-8 border-blue-50 shadow-lg">
              <Image src={about1} alt="Farm" fill className="object-cover" />
            </div>
            {/* Foreground Image (Milk) */}
            <div className="absolute bottom-0 right-0 w-[70%] h-[350px] rounded-3xl overflow-hidden shadow-2xl z-10 border-8 border-white">
              <Image src={about2} alt="Fresh milk" fill className="object-cover" />
            </div>
          </div>

          {/* Right: Text content */}
          <div className="lg:w-1/2">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-yellow-500 text-xl">✦</span>
              <span className="text-xs font-bold tracking-[0.2em] text-gray-500 uppercase">About Us</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight mb-6">
              Fresh Dairy goodness from<br />farm to home
            </h2>
            <p className="text-gray-500 text-base leading-relaxed mb-8">
              Experience the purity of nature with every drop. We bridge the gap between our happy cows and your kitchen table, ensuring quality that hasn't been compromised.
            </p>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
              {bullets.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm font-medium text-gray-700">
                  <span className="mt-1 w-5 h-5 rounded-full bg-yellow-400 shrink-0 flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  </span>
                  {b}
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              <div className="bg-[#3D2B1F] text-white rounded-2xl p-5 flex items-center gap-4">
                <span className="text-3xl">♻️</span>
                <span className="text-sm font-bold leading-tight">Sustainable & Eco-Friendly</span>
              </div>
              <div className="bg-yellow-400 text-[#3D2B1F] rounded-2xl p-5 flex items-center gap-4">
                <span className="text-3xl">🛡️</span>
                <span className="text-sm font-bold leading-tight">Trusted By Health Experts</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-8">
              <Button variant="outline" className="border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white font-bold h-12 px-8">
                More About Us
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center">
                  <svg className="w-6 h-6 text-gray-900" fill="currentColor" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-bold">Need Help?</p>
                  <p className="text-lg font-black text-gray-900">+1 (1234 567896)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Our Approach Section (With Overlapping Cards) ── */}
      <section className="px-6 md:px-16 pt-24 pb-40 bg-white">
        <div className="max-w-7xl mx-auto relative">
          {/* Main Dark Container */}
          <div className="bg-[#302118] rounded-[40px] pt-16 pb-32 px-10 md:px-16 flex flex-col lg:flex-row justify-between items-start gap-10">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-yellow-500 text-xl">✦</span>
                <span className="text-xs font-bold text-white tracking-[0.2em] uppercase">Our Approach</span>
              </div>
              <h2 className="text-4xl md:text-4xl font-bold text-white leading-tight mb-6">
                Nurturing cows, nature, and<br />community together
              </h2>
              <p className="text-gray-400 text-base leading-relaxed">
                We follow a 'Farm-to-Home' philosophy, ensuring freshness without unnecessary processing.
              </p>
            </div>

            <Button className="shrink-0 bg-[#D4E27D] hover:bg-[#c5d36e] text-[#302118] font-bold h-12 px-8 rounded-xl gap-3">
              Contact Us
              <span className="bg-[#1A4D4E] text-white rounded p-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </span>
            </Button>
          </div>

          {/* Floating Cards (Negative Margin Overlap) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-6 md:px-10 -mt-20">
            {approachData.map((card, idx) => (
              <div key={idx} className="bg-[#44362D] rounded-[32px] p-8 flex flex-col items-center text-center shadow-2xl border border-white/5">
                <div className="w-16 h-16 rounded-full bg-[#FFB800] flex items-center justify-center mb-1 shadow-lg">
                  {card.icon}
                </div>
                <h3 className="text-white font-bold text-xl mb-3">{card.title}</h3>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">{card.desc}</p>
                <div className="w-full border-t border-white/10 pt-6 flex flex-col gap-4">
                  {["High-quality organic milk", "Comprehensive milk testing", "Organic management"].map((item) => (
                    <div key={item} className="flex items-center gap-3 text-left">
                      <div className="w-6 h-6 rounded-full bg-[#FFB800] flex items-center justify-center shrink-0">
                        <svg className="w-3 h-3 text-[#3D2B1F]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M9 5l7 7-7 7" /></svg>
                      </div>
                      <span className="text-gray-200 text-sm font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FeatureSection/>

      <WhyChooseUs/>
      

      <TeamSection/>

      <Testimonials/>

      <ExpertiseAndFAQ/>
      
    </>
  );
}

const approachData = [
  {
    title: "Our Mission",
    desc: "To promote agriculture organic milk production that nurtures the health of our community.",
    icon: <svg className="w-8 h-8 text-[#302118]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>
  },
  {
    title: "Our Vision",
    desc: "To be the leading provider of farm-fresh, ethical dairy products globally.",
    icon: <svg className="w-8 h-8 text-[#302118]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
  },
  {
    title: "Our Goal",
    desc: "Standardizing quality checks and ensuring carbon-neutral delivery by 2030.",
    icon: <svg className="w-8 h-8 text-[#302118]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
  }
];
