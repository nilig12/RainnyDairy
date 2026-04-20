"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";

const STEPS = [
  {
    title: "Select Freshness",
    label: "Step 01",
    desc: "Browse our farm-fresh catalog and customize your dairy basket.",
    color: "bg-orange-500",
    lightBg: "bg-orange-50",
    icon: "🥛"
  },
  {
    title: "Instant Checkout",
    label: "Step 02",
    desc: "One-tap secure payments with multiple local payment options.",
    color: "bg-blue-500",
    lightBg: "bg-blue-50",
    icon: "💳"
  },
  {
    title: "Live Tracking",
    label: "Step 03",
    desc: "Pin your location and watch our delivery hero in real-time.",
    color: "bg-red-500",
    lightBg: "bg-red-50",
    icon: "📍"
  },
  {
    title: "Enjoy at Home",
    label: "Step 04",
    desc: "Freshness delivered to your doorstep within 30 minutes.",
    color: "bg-yellow-500",
    lightBg: "bg-yellow-50",
    icon: "🚲"
  },
];

export default function AutoplayProcess() {
  const [activeStep, setActiveStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-100px" });

  useEffect(() => {
    if (isPaused || !isInView) return;

    const interval = setInterval(() => {
      setActiveStep((prev) => (prev === STEPS.length - 1 ? 0 : prev + 1));
    }, 2000);

    return () => clearInterval(interval);
  }, [isPaused, isInView]);

  return (
    <section ref={ref} className="w-full py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-gray-900 mb-4">Express Delivery Journey</h2>
          <div className="flex justify-center gap-1">
             {STEPS.map((_, i) => (
               <div 
                key={i} 
                className={`h-1.5 rounded-full transition-all duration-500 ${activeStep === i ? "w-12 bg-yellow-400" : "w-4 bg-gray-200"}`} 
               />
             ))}
          </div>
        </div>

        {/* Navigation Dots */}
        <div className="relative flex justify-between items-center mb-12 px-4 md:px-10 max-w-2xl mx-auto">
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 -translate-y-1/2 z-0" />
          
          {STEPS.map((_, i) => (
            <button
              key={i}
              onMouseEnter={() => { setActiveStep(i); setIsPaused(true); }}
              onMouseLeave={() => setIsPaused(false)}
              className="relative z-10 flex flex-col items-center"
            >
              <motion.div
                animate={{
                  scale: activeStep === i ? 1.2 : 1,
                  backgroundColor: activeStep === i ? "#111827" : "#fff",
                  borderColor: activeStep === i ? "#facc15" : "#f3f4f6"
                }}
                className="w-10 h-10 rounded-full border-4 flex items-center justify-center shadow-lg transition-colors"
              >
                <span className={`text-xs font-bold ${activeStep === i ? "text-white" : "text-gray-400"}`}>
                  0{i + 1}
                </span>
              </motion.div>
            </button>
          ))}
        </div>

        {/* Content Display Area */}
        <div 
          className="relative mt-10 min-h-[380px] bg-slate-900 rounded-[3rem] overflow-hidden shadow-2xl border border-slate-800"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="flex flex-col md:flex-row items-center h-full"
            >
              {/* Left Side: Animated Icon container */}
              <div className="w-full md:w-1/2 p-12 flex justify-center items-center">
                <div className="relative">
                    {/* Pulsing Background ring */}
                    <motion.div 
                        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.1, 0.2] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className={`absolute inset-0 rounded-full ${STEPS[activeStep].color} blur-2xl`}
                    />
                    <motion.div 
                        className={`w-40 h-40 md:w-56 md:h-56 rounded-[2.5rem] ${STEPS[activeStep].lightBg} flex items-center justify-center text-7xl md:text-8xl shadow-2xl relative z-10`}
                    >
                        {STEPS[activeStep].icon}
                    </motion.div>
                </div>
              </div>

              {/* Right Side: Text Content */}
              <div className="w-full md:w-1/2 p-8 md:p-12 md:pl-0 text-white text-center md:text-left">
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <span className={`inline-block px-4 py-1 rounded-full text-xs font-black uppercase tracking-tighter mb-4 ${STEPS[activeStep].color}`}>
                        Current Phase
                    </span>
                    <h3 className="text-4xl md:text-5xl font-black mb-4 leading-tight">
                        {STEPS[activeStep].title}
                    </h3>
                    <p className="text-gray-400 text-lg leading-relaxed max-w-sm mx-auto md:mx-0">
                        {STEPS[activeStep].desc}
                    </p>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Autoplay Progress Indicator (Bottom Bar) */}
          <div className="absolute bottom-0 left-0 w-full h-1 bg-white/10">
            <motion.div 
              key={activeStep + (isPaused ? "-paused" : "-running")}
              initial={{ width: "0%" }}
              animate={isPaused ? { width: "0%" } : { width: "100%" }}
              transition={{ duration: 2, ease: "linear" }}
              className={`h-full ${STEPS[activeStep].color}`}
            />
          </div>
        </div>
        
        <p className="text-center mt-8 text-gray-400 text-xs font-medium uppercase tracking-widest">
           {isPaused ? "⏸ Autoplay Paused" : "▶ Autoplay Active"}
        </p>
      </div>
    </section>
  );
}