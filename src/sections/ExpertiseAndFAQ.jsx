"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

// Replace with your actual assets
import ex1 from "@/assets/images/ex1.jpg";
import ex2 from "@/assets/images/ex2.jpg";
import ex3 from "@/assets/images/ex3.jpg";

export default function ExpertiseAndFAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    "How is your milk different from store-bought milk?",
    "How is you ensure the quality and safety of your milk?",
    "Dairy Farm Hero Section?",
    "Can i customize my delivery schedule?",
    "How do you ensure milk quality and hygiene?",
    "Do You Offer Home delivery services?",
    "Are your cows treated humanely?",
  ];

  return (
    <div className="w-full font-sans overflow-hidden">
      
      {/* ─── SECTION 1: OUR EXPERTISE ─── */}
      <section className="bg-[#FFF5F0] py-24 px-6 md:px-16">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left Content */}
          <div className="lg:w-1/2">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-yellow-500 text-xl">✦</span>
              <span className="text-xs font-bold tracking-[0.2em] text-gray-500 uppercase">Our Expertise</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-[#3D2B1F] leading-tight mb-6">
              Our Expertise in Sustainable <br /> and Ethical Dairy
            </h2>
            
            <p className="text-gray-500 text-base leading-relaxed mb-8 max-w-xl">
              We bring deep expertise in sustainable farming, animal wellness, and nutritional science. 
              Our dairy practices deliver true health from farm to fridge.
            </p>

            <div className="flex flex-wrap gap-6 mb-12">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-yellow-400 flex items-center justify-center">
                  <svg className="w-3 h-3 text-[#3D2B1F]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M9 5l7 7-7 7" /></svg>
                </div>
                <span className="font-bold text-[#3D2B1F] text-sm">Ethical Dairy Farming</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-yellow-400 flex items-center justify-center">
                  <svg className="w-3 h-3 text-[#3D2B1F]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M9 5l7 7-7 7" /></svg>
                </div>
                <span className="font-bold text-[#3D2B1F] text-sm">Sustainable Agriculture</span>
              </div>
            </div>

            {/* Progress Bars */}
            <div className="space-y-8">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-bold text-[#3D2B1F]">Sustainable Agriculture</span>
                  <span className="font-bold text-gray-500">94%</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "94%" }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-full bg-yellow-400" 
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-bold text-[#3D2B1F]">Digestive Health</span>
                  <span className="font-bold text-gray-500">76%</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "76%" }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-full bg-yellow-400" 
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Images (Overlapping Layout) */}
          <div className="lg:w-1/2 relative min-h-[500px] w-full">
            {/* Main Image */}
            <div className="absolute right-0 top-0 w-[80%] h-[500px] rounded-3xl overflow-hidden shadow-xl">
              <div className="bg-gray-300 w-full h-full relative">
                <Image src={ex2} fill className="object-cover" alt="Farmer" />
              </div>
            </div>
            {/* Top Inset Image */}
            <div className="absolute left-0 top-10 w-[45%] h-[180px] rounded-2xl border-8 border-[#FFF5F0] overflow-hidden shadow-lg z-20">
              <div className="bg-gray-400 w-full h-full relative">
                 <Image src={ex1} fill className="object-cover" alt="Milk" />
              </div>
            </div>
            {/* Bottom Inset Image */}
            <div className="absolute left-0 bottom-10 w-[45%] h-[220px] rounded-2xl border-8 border-[#FFF5F0] overflow-hidden shadow-lg z-20">
              <div className="bg-gray-500 w-full h-full relative">
                    <Image src={ex3} fill className="object-cover" alt="Lab" />
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* ─── SECTION 2: FAQ ─── */}
      <section className="bg-[#302118] py-24 px-6 md:px-16">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20">
          
          {/* Left Column */}
          <div className="lg:w-[40%]">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-yellow-500 text-xl">✦</span>
              <span className="text-xs font-bold tracking-[0.2em] text-white uppercase">FAQ</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
              Common questions about <br /> our fresh milk
            </h2>
            <p className="text-gray-400 text-base mb-12">
              Lorem ipsum dolor sit amet consectetur. Pellentesque lacus a duis viverra congue massa nisi orci. 
              Ac maecenas orci auctor gravida lacus mi sit.
            </p>

            {/* Support Card */}
            <div className="bg-[#FFB84D] rounded-[32px] p-10 text-[#302118]">
              <p className="text-sm font-medium mb-4">We Always take care of your smile</p>
              <h3 className="text-2xl font-black mb-2">24/7 Dairy Delivery</h3>
              <p className="text-xl font-bold">(+ 5464) 66373838</p>
            </div>
          </div>

          {/* Right Column: FAQ List */}
          <div className="lg:w-[60%] flex flex-col">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className="border-b border-white/10 py-6 first:pt-0 cursor-pointer group"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <div className="flex justify-between items-center text-white">
                  <h4 className="text-xl font-bold group-hover:text-yellow-400 transition-colors">
                    {faq}
                  </h4>
                  <span className="text-2xl">{openIndex === index ? "−" : "+"}</span>
                </div>
                {openIndex === index && (
                  <motion.p 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="text-gray-400 mt-4 text-sm leading-relaxed"
                  >
                    Our dairy delivery ensures that you get the freshest milk within 24 hours of milking. 
                    We prioritize temperature control and hygienic handling at every step.
                  </motion.p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}