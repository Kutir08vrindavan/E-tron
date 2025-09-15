// src/App.jsx
import Topbar from "./components/Topbar";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Routes, Route } from "react-router-dom";

// Import your page components
import HeroSection from "./components/HeroSection";
import Features from "./components/Features";
import About from "./components/About";
import Services from "./components/Services";
import Blogs from "./components/Blogs";
import Contact from "./components/Contact";
import Team from "./components/Team";
import WorldMapSection from "./components/WorldMapSection";
import HowWeWork from "./components/HowWeWork";
import ProjectsSection from "./components/ProjectsSection";
import Testimonials from "./components/Testimonials"; 
import BlogSection from "./components/BlogSection"; // 👈 Import BlogSection

function App() {
  return (
    <>
      <Topbar />
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <HeroSection />
              <Features /> {/* 👈 Features below Hero */}
              <WorldMapSection /> {/* 👈 World Map */}
              <HowWeWork /> {/* 👈 How We Work */}
              <ProjectsSection /> {/* 👈 Projects below How We Work */}
              <Testimonials /> {/* 👈 Testimonials below Projects */}
              <BlogSection /> {/* 👈 Blog Section below Testimonials */}
            </>
          }
        />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/team" element={<Team />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
