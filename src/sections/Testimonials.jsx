"use client";

import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, EffectFade } from "swiper/modules";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

import cow from "@/assets/images/cows.jpg"; 
import Test1 from "@/assets/images/Test1.jpg";
import Test2 from "@/assets/images/Test2.jpg";

const TESTIMONIALS = [
  {
    name: "Flores Miles",
    role: "Lorem ipsum",
    image: Test1,
    content: "Lorem ipsum dolor sit amet consectetur. Pellentesque lacus a duis viverra congue massa nisi orci. Ac maecenas orci auctor gravida lacus mi sit. Ac maecenas orci auctor gravida lacus mi sit Ac maecenas orci auctor gravida lacus mi sit",
    stars: 5,
  },
  {
    name: "Ananya Iyer",
    role: "Nutritionist",
    image: Test2,
    content: "The quality of Ranny Dairy products is unmatched. As a nutritionist, I prioritize purity, and their farm-to-table approach ensures exactly that for my family and patients.",
    stars: 5,
  },
  {
    name: "Flores Miles",
    role: "Lorem ipsum",
    image: Test1,
    content: "Lorem ipsum dolor sit amet consectetur. Pellentesque lacus a duis viverra congue massa nisi orci. Ac maecenas orci auctor gravida lacus mi sit. Ac maecenas orci auctor gravida lacus mi sit Ac maecenas orci auctor gravida lacus mi sit",
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="relative w-full min-h-[700px] flex items-center overflow-hidden py-20 lg:py-0">
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={cow}
          alt="Cows in field"
          fill
          className="object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Side Content */}
        <div className="text-white">
          <div className="flex items-center gap-2 mb-6">
            <span className="text-yellow-400 text-xl">✦</span>
            <span className="text-sm font-bold tracking-widest uppercase">Our Testimonials</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            What Our Happy <br className="hidden md:block"/> Customers say <br className="hidden md:block"/> About us
          </h2>
          
          <p className="text-gray-200 text-sm md:text-base max-w-md mb-12 leading-relaxed opacity-90">
            Lorem ipsum dolor sit amet consectetur. Pellentesque lacus a duis viverra congue massa nisi orci. Ac maecenas orci auctor gravida lacus mi sit.
          </p>

          <div className="flex items-end gap-6">
            <span className="text-6xl md:text-7xl font-bold text-white">94%</span>
            <p className="text-lg font-medium leading-tight pb-2 text-white/90">
              Pure Milk, Happy <br /> Customers Always.
            </p>
          </div>
        </div>

        {/* Right Side: Swiper Card */}
        <div className="relative w-full max-w-xl lg:max-w-none mx-auto">
          <Swiper
            modules={[Navigation, Autoplay, EffectFade]}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            loop={true}
            autoHeight={false} // Force consistent height
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            navigation={{
              nextEl: ".swiper-button-next-custom",
              prevEl: ".swiper-button-prev-custom",
            }}
            className="rounded-[40px] overflow-visible" // Visible so shadows aren't cut
          >
            {TESTIMONIALS.map((item, i) => (
              <SwiperSlide key={i} className="h-full">
                <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 md:p-12 rounded-[40px] text-white flex flex-col justify-between h-[500px] shadow-2xl">
                  <div>
                    {/* Stars */}
                    <div className="flex gap-1 mb-8">
                      {[...Array(item.stars)].map((_, index) => (
                        <span key={index} className="text-yellow-400 text-xl">★</span>
                      ))}
                    </div>

                    {/* Content */}
                    <div className="relative mb-10">
                       {/* Quote Icon SVG for proper styling */}
                      <svg className="absolute -top-4 -right-2 w-10 h-10 text-white/20" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M14.017 21L14.017 18C14.017 16.899 14.899 16 16.017 16H19.017C19.567 16 20.017 15.55 20.017 15V9C20.017 8.45 19.567 8 19.017 8H15.017C14.467 8 14.017 8.45 14.017 9V11C14.017 11.55 13.567 12 13.017 12H12.017V5H22.017V15C22.017 18.314 19.331 21 16.017 21H14.017ZM3.017 21V18C3.017 16.899 3.899 16 5.017 16H8.017C8.567 16 9.017 15.55 9.017 15V9C9.017 8.45 8.567 8 8.017 8H4.017C3.467 8 3.017 8.45 3.017 9V11C3.017 11.55 2.567 12 2.017 12H1.017V5H11.017V15C11.017 18.314 8.331 21 5.017 21H3.017Z" />
                      </svg>
                      <p className="text-white/90 italic leading-relaxed text-base md:text-lg relative z-10 line-clamp-6">
                        "{item.content}"
                      </p>
                    </div>
                  </div>

                  <div>
                    <hr className="border-white/10 mb-8" />

                    {/* User Info & Navigation */}
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <Avatar className="w-14 h-14 border-2 border-white/30 shrink-0">
                          <AvatarImage src={item.image.src} alt={item.name} />
                          <AvatarFallback className="bg-white/20 text-white font-bold">
                            {item.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="overflow-hidden">
                          <h4 className="font-bold text-xl truncate">{item.name}</h4>
                          <p className="text-white/60 text-sm truncate">{item.role}</p>
                        </div>
                      </div>

                      {/* Custom Navigation Buttons */}
                      <div className="flex gap-3 shrink-0">
                        <Button variant="outline" className="swiper-button-prev-custom w-10 h-10 rounded-full border border-white/30 bg-transparent text-white hover:bg-white hover:text-black p-0">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                          </svg>
                        </Button>
                        <Button variant="outline" className="swiper-button-next-custom w-10 h-10 rounded-full border border-white/30 bg-transparent text-white hover:bg-white hover:text-black p-0">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}