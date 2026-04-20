"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import simple1 from "@/assets/images/simple1.png";
import simple2 from "@/assets/images/simple2.png";
import simple3 from "@/assets/images/simple3.png";
import Welcome from "@/assets/images/Welcome.png";
import s1 from "@/assets/images/s1.png";
import s2 from "@/assets/images/s2.png";
import HOme from "@/assets/images/HOme.png";

const PROMOS = [
  { img: simple1, bg: "#f5f0e8", text: "Everyday fresh & Clean With Our Products" },
  { img: simple2, bg: "#fce4ec", text: "50 % off on all type of cheese" },
  { img: simple3, bg: "#eef0f8", text: "Fresh Paneer at your door Step" },
];

const FEATURES = [
  {
    img: s1,
    title: "Premium Quality",
    desc: "The quality and safety of our products is our top priority. We continue to quest for even greater product quality",
  },
  {
    img: s2,
    title: "Alway Fresh",
    desc: "Ranny Dairy is always committed to 100% fresh, organic Milk has a certificate of Dairy Product safety certification",
  },
];

export default function PromoCards() {
  return (
    <>
      {/* Promo Cards */}
      <section className="w-full py-12 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROMOS.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ y: -4, boxShadow: "0 12px 32px 0 #0002" }}
              style={{ backgroundColor: p.bg }}
              className="rounded-2xl p-7 flex items-center justify-between gap-4 overflow-hidden"
            >
              <div className="flex flex-col gap-4 flex-1">
                <p className="text-lg font-bold text-[#39251A] leading-snug max-w-[160px]">{p.text}</p>
                <Button
                  asChild
                  className="flex items-center gap-1 bg-[#39251A] text-white text-sm font-medium px-4 py-2 rounded-lg w-fit h-auto hover:bg-[#39251A]/90"
                >
                  <motion.button whileHover={{ x: 4 }} whileTap={{ scale: 0.95 }}>
                    Shop Now →
                  </motion.button>
                </Button>
              </div>
              <motion.div
                whileHover={{ scale: 1.08, rotate: 2 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="flex-shrink-0"
              >
                <Image src={p.img} alt={p.text} className="h-32 w-auto object-contain" />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Welcome Ranny Dairy */}
      <section className="w-full py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">

          {/* Left — bottle image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="flex-1 flex justify-center"
          >
            <Image src={Welcome} alt="Welcome Ranny Dairy" className="w-72 md:w-96 object-contain" />
          </motion.div>

          {/* Right — text + cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="flex-1 flex flex-col gap-6"
          >
            <p className="text-yellow-500 font-bold text-sm tracking-widest uppercase">Welcome Ranny Dairy</p>
            <h2 className="text-4xl font-extrabold text-gray-900 leading-tight">Who We Are, What We Do?</h2>
            <p className="text-gray-500 text-sm leading-relaxed max-w-lg">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas sed dui tempor eros porttitor tristique eget eu lectus. Sed auctor mi vitae velit aliquet, quis pharetra sem vestibulum. Nam vel lectus imperdiet.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-2">
              {FEATURES.map((card, i) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  whileHover={{ y: -4, boxShadow: "0 12px 32px 0 #0001" }}
                  className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col gap-3"
                >
                  <Image src={card.img} alt={card.title} className="w-12 h-12 rounded-full object-cover" />
                  <h4 className="font-bold text-gray-900">{card.title}</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">{card.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stay Home Section */}
      <section className="w-full py-6 px-6 bg-white">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="max-w-6xl mx-auto bg-[#e8f5e9] rounded-3xl flex flex-col md:flex-row items-center overflow-hidden"
        >
          {/* Left — text + subscribe */}
          <div className="flex-1 p-12 flex flex-col gap-6">
            <h2 className="text-4xl font-bold text-gray-900 leading-tight max-w-sm">
              Stay Home & Get Your Daily Needs From Our Shop
            </h2>
            <p className="text-gray-500 text-sm">Start Your Daily Shopping with Ranny Dairy</p>
            <div className="flex items-center mt-4 rounded-full overflow-hidden shadow-sm max-w-md">
              <Input
                type="email"
                placeholder="Enter Your Email Address"
                className="flex-1 px-6 py-4 text-sm text-gray-600 outline-none bg-white border-none rounded-none h-auto focus-visible:ring-0"
              />
              <Button
                asChild
                className="bg-[#39251A] text-white px-8 py-4 text-sm font-semibold whitespace-nowrap rounded-none h-auto hover:bg-[#39251A]/90"
              >
                <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                  Subscribe
                </motion.button>
              </Button>
            </div>
          </div>

          {/* Right — products image */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex-1 flex justify-center items-end"
          >
            <Image src={HOme} alt="Daily Dairy Products" className="w-full max-w-lg object-contain" />
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}
