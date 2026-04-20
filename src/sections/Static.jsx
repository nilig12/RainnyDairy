"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const features = [
  {
    icon: (
      <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none">
        <circle cx="32" cy="32" r="20" stroke="#222" strokeWidth="2.5" />
        <path d="M24 32l6 6 10-12" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="32" cy="32" r="26" stroke="#222" strokeWidth="2" strokeDasharray="4 3" />
      </svg>
    ),
    title: "Premium Quality",
    desc: "The quality and safety of our products is our top priority. We continue to quest for even greater product quality",
    color: "#3b82f6",
  },
  {
    icon: (
      <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none">
        <path d="M32 10 C24 10 18 16 20 24 C22 30 28 32 32 38 C36 32 42 30 44 24 C46 16 40 10 32 10Z" fill="#22c55e" opacity="0.8" />
        <path d="M26 18 C26 18 28 22 32 22 C36 22 38 18 38 18" stroke="#166534" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="32" y1="38" x2="32" y2="50" stroke="#166534" strokeWidth="2" strokeLinecap="round" />
        <path d="M26 44 C26 44 29 42 32 44 C35 46 38 44 38 44" stroke="#166534" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: "Alway Fresh",
    desc: "Ranny Dairy is always committed to 100% fresh, organic food has a certificate of food safety certification",
    color: "#22c55e",
  },
  {
    icon: (
      <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none">
        <ellipse cx="32" cy="46" rx="14" ry="6" fill="#92400e" opacity="0.3" />
        <path d="M32 14 C32 14 28 20 30 26 C32 32 32 44 32 44" stroke="#92400e" strokeWidth="2" strokeLinecap="round" />
        <path d="M32 22 C32 22 26 18 22 20" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" />
        <path d="M32 28 C32 28 38 24 42 26" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" />
        <circle cx="32" cy="46" r="4" fill="#92400e" opacity="0.5" />
      </svg>
    ),
    title: "Organic Farming",
    desc: "Agricultural system that uses ecologically based pest controls and biological fertilizers derived largely from animal",
    color: "#f59e0b",
  },
];

function DashedLine({ inView }) {
  return (
    <div className="flex-shrink-0 mt-12 w-16 overflow-hidden">
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: inView ? 1 : 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        style={{ originX: 0 }}
        className="border-t-2 border-dashed border-green-400 w-full"
      />
    </div>
  );
}

export default function Static() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [hovered, setHovered] = useState(null);

  return (
    <section ref={ref} className="w-full py-12 md:py-16 bg-white border-t border-b border-gray-100">
      <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center sm:items-start justify-between gap-8 sm:gap-0">
        {features.map((f, i) => (
          <div key={f.title} className="flex flex-col sm:flex-row items-center sm:items-start flex-1 w-full">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 40 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              onHoverStart={() => setHovered(i)}
              onHoverEnd={() => setHovered(null)}
              className="flex flex-col items-center text-center flex-1 px-4 sm:px-6 cursor-default w-full"
            >
              <motion.div
                animate={{
                  scale: hovered === i ? 1.12 : 1,
                  boxShadow: hovered === i ? `0 8px 32px 0 ${f.color}33` : "0 2px 8px 0 #0001",
                  backgroundColor: hovered === i ? `${f.color}18` : "#f3f4f6",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="w-24 h-24 rounded-full flex items-center justify-center mb-6"
              >
                <motion.div
                  animate={{ rotate: hovered === i ? [0, -10, 10, -6, 6, 0] : 0 }}
                  transition={{ duration: 0.5 }}
                >
                  {f.icon}
                </motion.div>
              </motion.div>

              <motion.h3
                animate={{ color: hovered === i ? f.color : "#111827" }}
                transition={{ duration: 0.3 }}
                className="text-base font-bold mb-3"
              >
                {f.title}
              </motion.h3>

              <motion.p
                animate={{ opacity: hovered === i ? 1 : 0.7 }}
                transition={{ duration: 0.3 }}
                className="text-sm text-gray-500 leading-relaxed max-w-[220px]"
              >
                {f.desc}
              </motion.p>

              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: hovered === i ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                style={{ backgroundColor: f.color, originX: 0.5 }}
                className="h-0.5 w-12 rounded-full mt-3"
              />
            </motion.div>

            {i < features.length - 1 && (
              <>
                <div className="hidden sm:flex flex-shrink-0 mt-12 w-16 overflow-hidden">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: inView ? 1 : 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    style={{ originX: 0 }}
                    className="border-t-2 border-dashed border-green-400 w-full"
                  />
                </div>
                <div className="flex sm:hidden justify-center w-full py-1">
                  <motion.div
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: inView ? 1 : 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    style={{ originY: 0 }}
                    className="border-l-2 border-dashed border-green-400 h-8"
                  />
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
