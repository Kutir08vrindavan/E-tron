// src/components/Features.jsx
import { Battery, Droplet, FlaskConical, Beaker, ArrowRight } from "lucide-react"; 
import { motion } from "framer-motion";
import AboutSection from "./AboutSection"; 

export default function Features() {
  const features = [
    {
      title: "Electrolyte",
      desc: "High-quality electrolyte ensuring safe and efficient battery performance.",
      icon: <Beaker className="w-10 h-10 md:w-12 md:h-12 transition-colors duration-300 text-[#d96327]" />,
    },
    {
      title: "Water Charging Tub",
      desc: "Durable tubs designed for precise water charging and reliable usage.",
      icon: <Droplet className="w-10 h-10 md:w-12 md:h-12 transition-colors duration-300 text-[#d96327]" />,
    },
    {
      title: "Battery Acid Dilution Plant",
      desc: "Advanced plants engineered for efficient and safe acid dilution processes.",
      icon: <FlaskConical className="w-10 h-10 md:w-12 md:h-12 transition-colors duration-300 text-[#d96327]" />,
    },
    {
      title: "Acid Storage Tank",
      desc: "High-strength tanks ensuring safety, reliability, and long-lasting performance.",
      icon: <Battery className="w-10 h-10 md:w-12 md:h-12 transition-colors duration-300 text-[#d96327]" />,
    },
  ];

  return (
    <>
      {/* Features Section */}
      <section className="py-16 md:py-20 bg-white overflow-hidden" id="features">
        <div className="max-w-6xl mx-auto px-4 md:px-6 text-center">
          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-2xl md:text-4xl font-bold mb-12 text-gray-800 font-['Poppins']"
          >
            Our <span className="text-[#d96327]">Services</span>
          </motion.h2>

          {/* Responsive Grid of Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="p-6 md:p-8 rounded-2xl shadow-lg border-2 border-[#d96327] bg-white font-['Poppins'] 
                           transition-all duration-300 hover:bg-[#283b91] hover:text-white cursor-pointer relative group"
              >
                {/* Icon */}
                <div className="flex justify-center mb-4 md:mb-6 text-[#d96327] group-hover:text-white transition-colors duration-300">
                  {feature.icon}
                </div>

                {/* Title */}
                <h3 className="text-lg md:text-xl font-semibold mb-2 md:mb-4 text-[#d96327] group-hover:text-white transition-colors duration-300">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-sm md:text-base text-gray-600 group-hover:text-gray-100 transition-colors duration-300">
                  {feature.desc}
                </p>

                {/* Arrow on hover */}
                <motion.div
                  className="absolute bottom-3 right-3 md:bottom-4 md:right-4 opacity-0 group-hover:opacity-100 text-white"
                  initial={{ x: -10 }}
                  animate={{ x: 0 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <ArrowRight className="w-5 h-5 md:w-6 md:h-6" />
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AboutSection comes right after Features */}
      <AboutSection />
    </>
  );
}
