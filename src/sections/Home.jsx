import dynamic from "next/dynamic";
import Hero from "@/components/Hero";
import ExpressDelivery from "@/sections/ExpressDelivery";
import BestSellers from "@/sections/BestSellers";
import Static from "@/sections/Static";

const FarmFresh   = dynamic(() => import("@/sections/FarmFresh"));
const PromoCards  = dynamic(() => import("@/sections/PromoCards"));
const BestOffer   = dynamic(() => import("@/sections/BestOffer"));
const Testimonials = dynamic(() => import("./Testimonials"));
const BlogSection  = dynamic(() => import("./BlogSection"));

export default function Home() {
  return (
    <section id="home" className="w-full">
      <Hero />
      <ExpressDelivery />
      <BestSellers />
      <Static />
      <FarmFresh />
      <PromoCards />
      <BestOffer />
      <Testimonials />
      <BlogSection />
    </section>
  );
}
