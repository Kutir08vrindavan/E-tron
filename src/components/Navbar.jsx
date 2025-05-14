import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-white w-full py-4 px-6 shadow-md font-sans">
      <div className="max-w-screen-xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <img src="/logo.png" alt="Logo" className="h-16 object-contain" />

        {/* Nav Links */}
        <ul className="flex space-x-8 text-navy-900 text-lg">
          <li><Link to="/" className="hover:text-blue-700">Home</Link></li>
          <li><Link to="/about" className="hover:text-blue-700">About</Link></li>
          <li><Link to="/contact" className="hover:text-blue-700">Contact</Link></li>
          <li><Link to="/services" className="hover:text-blue-700">Services</Link></li>
          <li><Link to="/courses" className="hover:text-blue-700">Courses</Link></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
