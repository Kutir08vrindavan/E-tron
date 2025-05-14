// src/components/Footer.jsx
import React from "react";
import { FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-10">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        
        {/* IT Services */}
        <div>
          <h3 className="text-lg font-semibold mb-4">IT Infrastructure Services</h3>
          <ul className="space-y-2 text-sm">
            <li>IT Infrastructure Services</li>
            <li>Help Desk Support</li>
            <li>Cloud Solutions</li>
            <li>Custom IT Solutions</li>
          </ul>
        </div>

        {/* Web & Marketing */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Web Development & Design</h3>
          <ul className="space-y-2 text-sm">
            <li>Digital Marketing Services</li>
            <li>Search Engine Optimization</li>
            <li>Pay-Per-Click Advertising</li>
            <li>Social Media Management</li>
            <li>Content Marketing</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
          <ul className="space-y-2 text-sm">
            <li>Email: <a href="mailto:info@thinkacademies.in" className="text-blue-400 hover:underline">info@thinkacademies.in</a></li>
            <li>Phone: <a href="tel:+918383989274" className="text-blue-400 hover:underline">+91-8383989274</a></li>
            <li>
              Address:<br />
              6th Floor, Altf Spaces, Sector-142,<br />
              Noida, Uttar Pradesh - 201304
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
          <div className="flex space-x-4 text-xl">
            <a href="https://www.instagram.com/thinkacademies/#" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500">
              <FaInstagram />
            </a>
            <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400">
              <FaTwitter />
            </a>
            <a href="https://www.linkedin.com/company/think-academies" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">
              <FaLinkedin />
            </a>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="bg-gray-800 text-center py-4 text-sm">
        <p>© 2025 IT Infrastructure Services. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
