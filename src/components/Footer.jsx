import Image from "next/image";
import { FaFacebookF, FaGlobe, FaInstagram, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import FooterLogo from "@/assets/images/footerlogo.png";

export default function Footer() {
  return (
    <footer className="w-full">
      {/* Newsletter */}
      <div className="bg-[#FFF8F1] py-8 px-6 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Subscribe Newsletter</h2>
        <p className="text-gray-500 text-sm mb-5 max-w-xl mx-auto">
          Sign up to receive special offers and exclusive news about Ranny Dairy products
        </p>
        <div className="max-w-md mx-auto flex items-center bg-white rounded-full p-1 shadow-md">
          <Input
            type="email"
            placeholder="ENTER YOUR EMAIL"
            className="flex-1 px-5 py-2.5 rounded-full outline-none text-sm text-gray-700 placeholder-gray-400 border-none h-auto focus-visible:ring-0"
          />
          <Button className="bg-[#3D2B1F] text-white px-6 py-2.5 rounded-full font-bold text-xs hover:bg-black h-auto">
            SUBSCRIBE
          </Button>
        </div>
      </div>

      {/* Main Footer */}
      <div className="bg-[#3D2B1F] text-white pt-10 pb-5 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Logo + tagline */}
          <div className="flex flex-col gap-3">
            <a href="/" className="shrink-0 flex items-center">
              <Image
                src={FooterLogo}
                alt="Ranny Dairy Logo"
                width={200}
                height={70}
                className="object-contain"
                style={{ maxWidth: "200px", height: "auto" }}
              />
            </a>
            <p className="text-gray-400 text-xs leading-relaxed">
              Fresh dairy from farm to home. Pure, wholesome, and delivered daily.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold mb-3 uppercase tracking-wider">Quick Links</h3>
            <ul className="flex flex-col gap-2 text-gray-300 text-sm">
              {["Home", "About Us", "Products", "Contact Us"].map((l) => (
                <li key={l}><a href="#" className="hover:text-white transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          {/* Careers */}
          <div>
            <h3 className="text-sm font-bold mb-3 uppercase tracking-wider">Careers</h3>
            <ul className="flex flex-col gap-2 text-gray-300 text-sm">
              {["Delivery & Logistics", "Customer Support", "Farmhands", "FSSAI/ISO/GMP"].map((l) => (
                <li key={l}><a href="#" className="hover:text-white transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-3">
            {[
              { Icon: FaMapMarkerAlt, label: "Address", value: "Ahmedabad, Gujarat" },
              { Icon: FaEnvelope,     label: "Email",   value: "info@rannydairy.com" },
              { Icon: FaPhoneAlt,     label: "Phone",   value: "+123 456 780 123" },
            ].map(({ Icon, label, value }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <Icon className="text-gray-300 text-xs" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">{label}</p>
                  <p className="text-gray-400 text-xs">{value}</p>
                </div>
              </div>
            ))}

            {/* Social */}
            <div className="flex gap-3 mt-1">
              {[FaFacebookF, FaGlobe, FaInstagram].map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                  <Icon className="text-gray-300 text-xs" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="max-w-7xl mx-auto border-t border-white/10 mt-8 pt-4 text-center text-xs text-gray-400">
          Copyright © {new Date().getFullYear()} Ranny Dairy. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
