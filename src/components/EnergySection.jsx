// src/components/EtronSection.jsx
import { motion } from "framer-motion";
import { Battery, Beaker, Droplet, FlaskConical } from "lucide-react";

export default function EtronSection() {
  return (
    <>
      {/* E-tron Company Section */}
      <section className="bg-white py-16 md:py-20 font-['Poppins']">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <img
              src="/A.png"
              alt="E-tron Production"
              className="rounded-2xl shadow-lg w-full"
            />
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
              E-tron Battery Solutions
            </h2>

            <p className="mt-6 text-base md:text-lg text-gray-600">
              E-tron has been a trusted name in battery manufacturing since 1968,
              focusing on innovation, safety, and quality in all our products.
            </p>

            <p className="mt-4 text-sm md:text-base text-gray-500">
              Our proprietary Acid Dilution Plant ensures consistent acid quality,
              while our high-quality Electrolyte and Water Charging Tub systems
              guarantee safe and efficient battery production.
            </p>

            {/* Features */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              <div className="flex items-center gap-3">
                <FlaskConical className="text-[#d96327] w-7 h-7 md:w-8 md:h-8" />
                <span className="font-semibold text-sm md:text-base">
                  Acid Dilution Plant
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Beaker className="text-[#d96327] w-7 h-7 md:w-8 md:h-8" />
                <span className="font-semibold text-sm md:text-base">
                  Electrolyte
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Droplet className="text-[#d96327] w-7 h-7 md:w-8 md:h-8" />
                <span className="font-semibold text-sm md:text-base">
                  Water Charging Tub
                </span>
              </div>
            </div>

            {/* Stats */}
            <div className="mt-10 flex flex-col sm:flex-row gap-6">
              <div className="bg-[#d96327] text-white px-6 py-4 rounded-xl shadow-lg flex items-center gap-3">
                <Battery className="w-7 h-7 md:w-8 md:h-8" />
                <div>
                  <h3 className="text-xl md:text-2xl font-bold">224k</h3>
                  <p className="text-xs md:text-sm">Projects Completed</p>
                </div>
              </div>
              <div className="bg-[#283b91] text-white px-6 py-4 rounded-xl shadow-lg flex items-center gap-3">
                <Beaker className="w-7 h-7 md:w-8 md:h-8" />
                <div>
                  <h3 className="text-xl md:text-2xl font-bold">983</h3>
                  <p className="text-xs md:text-sm">Satisfied Clients</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
