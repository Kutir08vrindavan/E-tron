// src/components/AboutSection.jsx
import { motion } from "framer-motion";
import { TreePine, Sun, FlaskConical, Droplet } from "lucide-react";

export default function AboutSection() {
  const highlights = [
    {
      title: "Electrolyte Handling",
      desc: "Safe and durable tubs designed for precise electrolyte water charging.",
      icon: <Droplet className="w-8 h-8 md:w-10 md:h-10 text-white" />,
    },
    {
      title: "Acid Dilution",
      desc: "Advanced dilution plants ensuring efficiency and operator safety.",
      icon: <FlaskConical className="w-8 h-8 md:w-10 md:h-10 text-white" />,
    },
    {
      title: "Acid Storage",
      desc: "High-strength storage tanks for reliable and long-lasting performance.",
      icon: <TreePine className="w-8 h-8 md:w-10 md:h-10 text-white" />,
    },
    {
      title: "Energy Solutions",
      desc: "Sustainable approaches aligned with modern energy strategies.",
      icon: <Sun className="w-8 h-8 md:w-10 md:h-10 text-white" />,
    },
  ];

  return (
    <>
      {/* About Section */}
      <section className="py-16 md:py-20 bg-[#283b91] font-['Poppins']" id="about">
        <div className="max-w-6xl mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-2xl md:text-4xl font-bold mb-4 md:mb-6 text-white">
              Energetic Solutions for a Safer Future
            </h2>
            <p className="text-sm md:text-base text-white mb-6 md:mb-8 leading-relaxed">
              We specialize in advanced solutions for electrolyte handling, battery acid dilution, 
              and secure storage tanks. Our mission is to provide safe, reliable, and eco-friendly 
              products designed for long-term industrial performance.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="flex items-start gap-3 md:gap-4"
                >
                  {item.icon}
                  <div className="text-left">
                    <h3 className="text-base md:text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs md:text-sm text-white">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="rounded-2xl overflow-hidden shadow-lg"
          >
            <img
              src="/plant.png"
              alt="Company strategy"
              className="w-full h-auto md:h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

     
    </>
  );
}
