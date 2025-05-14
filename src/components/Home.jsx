import React from 'react';
import HeroSection from '../components/Herosection';
import ServicesSection from '../components/ServicesSection';
import Highlights from '../components/Highlights';  // Correct import based on the new filename
import Features from '../components/Features';  // Import the Features component
import Partner from '../components/Partner';  // Import the Partner component
import ContactUs from '../components/ContactUs';  // Import the ContactUs component

const Home = () => {
  return (
    <div>
      <HeroSection />
      <ServicesSection /> {/* ← Newly added Services section */}
      <Highlights /> {/* ← Newly added Highlights section */}
      <Features /> {/* ← Newly added Features section */}
      <Partner /> {/* ← Newly added Partner section */}
      <ContactUs /> {/* ← Newly added ContactUs section */}
    </div>
  );
};

export default Home;
