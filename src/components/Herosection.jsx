import React from 'react';

const HeroSection = () => {
  return (
    <section className="hero-section bg-[#1d3c6b] text-white px-4 py-10 md:px-10 md:py-16 flex flex-col md:flex-row items-center justify-between">
      
      {/* Left Section: Text */}
      <div className="hero-content text-center md:text-left w-full md:w-1/2 space-y-6 mb-8 md:mb-0">
        <h1 className="text-3xl font-bold leading-tight md:text-4xl">
          Welcome to Think Academies
        </h1>
        <p className="text-base md:text-lg">
          We are glad to have you here. Explore our premium services and offerings designed for your success.
        </p>
        <button className="bg-yellow-500 text-black px-6 py-3 rounded-full text-base md:text-lg font-semibold transition-all duration-300 hover:bg-yellow-600">
          Get Started
        </button>
      </div>

      {/* Right Section: Image */}
      <div className="hero-image w-full md:w-1/2 flex justify-center items-center">
        <img
          src="hero.png"
          alt="Hero"
          className="w-[80%] max-w-[300px] md:max-w-[400px] h-auto object-contain rounded-lg shadow-xl"
        />
      </div>
    </section>
  );
};

export default HeroSection;
