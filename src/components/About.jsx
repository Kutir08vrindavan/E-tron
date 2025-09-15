// src/components/About.jsx
import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="relative bg-white py-20 font-['Poppins']">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <span className="text-sm font-semibold tracking-wider uppercase text-[#d96327]">
            Who We Are
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-[#283b91] leading-tight">
            About <span className="text-[#d96327]">E-tron</span>
          </h1>
          <p className="text-gray-600 text-lg">
            Welcome to E-tron! We are a leading provider of innovative technology solutions 
            for modern businesses.
          </p>
          <p className="text-gray-600">
            Our mission is to deliver high-quality products and services that empower 
            our clients to succeed in a digital world.
          </p>

          <button className="mt-4 px-6 py-3 bg-[#d96327] text-white rounded-2xl shadow-lg hover:bg-[#283b91] transition-all duration-300">
            Learn More
          </button>

          {/* 👇 Added Oberoi family text below */}
          <div className="mt-8 text-gray-700 text-lg leading-relaxed space-y-4">
            <p>
              The Oberoi family has been a significant presence in the battery industry since 1968, 
              transitioning from trading to manufacturing with their own plant in 1981.
            </p>
            <p>
              A key challenge in battery production was effectively cooling sulfuric acid while maintaining its quality.
            </p>
            <p>
              They addressed this by developing a proprietary Automatic Acid Dilution Plant.
            </p>
            <p>
              This plant ensures consistent acid quality and efficiency in battery production by diluting acid to specific gravities and quantities.
            </p>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <img
            src="/A.png" // 👉 Replace with your actual image
            alt="About E-tron"
            className="rounded-2xl shadow-lg max-h-[420px] object-cover"
          />
        </motion.div>
      </div>

      {/* Background Accent */}
      <div className="absolute top-0 left-0 w-full h-full bg-[#283b91]/5 -z-10"></div>
    </section>
  );
}
