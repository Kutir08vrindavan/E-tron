// src/components/HeroSection.jsx
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import EnergySection from "./EnergySection"; // 👈 Import Energy Section

export default function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const images = ["/hero.png", "/hero1.png"];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000); // change every 4s

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full h-[80vh] md:h-[90vh] flex items-center px-4 md:px-20 overflow-hidden">
        {/* Background Slideshow */}
        <div className="absolute inset-0 w-full h-full">
          {images.map((img, index) => (
            <motion.img
              key={index}
              src={img}
              alt="Hero background"
              initial={{ opacity: 0 }}
              animate={{ opacity: currentIndex === index ? 1 : 0 }}
              transition={{ duration: 2, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          ))}
        </div>

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/60"></div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-white max-w-3xl text-left"
        >
          {/* Logo Always Left */}
          <div className="mb-6 flex justify-start">
            <img
              src="/Logo.png"
              alt="E-tron Logo"
              className="h-24 md:h-48 w-auto drop-shadow-2xl"
            />
          </div>

          {/* CTA Button */}
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#"
            style={{ backgroundColor: "#d96327" }}
            className="inline-block text-white font-semibold 
              px-4 py-2 text-sm     /* 👈 smaller on mobile */
              md:px-8 md:py-3 md:text-base /* 👈 normal on desktop */
              rounded-full shadow-lg transition-all duration-300 font-['Poppins'] hover:opacity-90"
          >
            Explore now
          </motion.a>
        </motion.div>
      </section>

      {/* Energy Section below Hero */}
      <EnergySection />
    </>
  );
}
