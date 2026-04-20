import Image from "next/image";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const teamMembers = [
  {
    name: "Nguyen, Shane",
    role: "Farm Manager",
    image: "/team1.jpg", // Replace with your image paths
  },
  {
    name: "Cooper, Kristin",
    role: "Quality Head",
    image: "/team2.jpg",
  },
  {
    name: "Henry, Arthur",
    role: "Nutrition Expert",
    image: "/team3.jpg",
  },
  {
    name: "Flores, Juanita",
    role: "Client Manager",
    image: "/team4.jpg",
  },
];

export default function TeamSection() {
  return (
    <section className="bg-[#FFF5F0] py-24 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-yellow-500 text-xl">✦</span>
            <span className="text-xs font-bold tracking-[0.2em] text-gray-800 uppercase">
              Join Our Team
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#3D2B1F] leading-tight">
            Meet The Passionate People <br /> Behind Our Dairy
          </h2>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="relative group">
              {/* Image Container */}
              <div className="relative h-[400px] w-full rounded-[30px] overflow-hidden shadow-md">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Floating Info Card */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[85%] bg-white rounded-2xl p-6 shadow-xl text-center z-10">
                {/* Social Icons */}
                <div className="flex justify-center gap-4 mb-3">
                  <a href="#" className="text-yellow-500 hover:text-yellow-600 transition-colors">
                    <FaFacebookF size={14} />
                  </a>
                  <a href="#" className="text-yellow-500 hover:text-yellow-600 transition-colors">
                    <FaInstagram size={14} />
                  </a>
                  <a href="#" className="text-yellow-500 hover:text-yellow-600 transition-colors">
                    <FaTwitter size={14} />
                  </a>
                </div>

                {/* Name and Role */}
                <h3 className="text-[#3D2B1F] font-bold text-lg leading-tight">
                  {member.name}
                </h3>
                <p className="text-gray-500 text-xs font-medium uppercase tracking-wider mt-1">
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}