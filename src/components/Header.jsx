import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi';

const Heading = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative flex items-center justify-between px-6 py-3 bg-white shadow">
      {/* Logo */}
      <div className="flex items-center">
        <img
          src="https://www.dhani-finance.com/images/logo_web.png"
          alt="Dhani Logo"
          className="h-auto w-28"
        />
      </div>

      {/* Hamburger Icon */}
      <div className="md:hidden">
        <button onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <HiX size={28} /> : <HiMenu size={28} />}
        </button>
      </div>

      {/* Desktop Navigation */}
      <nav className="items-center hidden ml-auto space-x-6 font-bold text-gray-700 text-bold md:flex">
        <Link to="/" className="hover:text-orange-600">HOME</Link>
        <Link to="/aboutus" className="hover:text-orange-600">ABOUT US</Link>
        <Link to="/services" className="hover:text-orange-600">SERVICES</Link>
        <Link to="/privacy" className="hover:text-orange-600">PRIVACY</Link>
        <Link to="/status" className="hover:text-orange-600">CHECK STATUS</Link>
        <Link
          to="/apply"
          className="px-5 py-2 font-bold text-white bg-orange-600 rounded hover:bg-blue-700"
        >
          Apply
        </Link>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="absolute left-0 right-0 z-50 flex flex-col items-start px-6 py-4 space-y-4 text-base font-bold text-gray-700 bg-white shadow-md top-16 md:hidden">
          <Link to="/" onClick={() => setMenuOpen(false)} className="hover:text-orange-600">HOME</Link>
          <Link to="/aboutus" onClick={() => setMenuOpen(false)} className="hover:text-orange-600">ABOUT US</Link>
          <Link to="/services" onClick={() => setMenuOpen(false)} className="hover:text-orange-600">SERVICES</Link>
          <Link to="/privacy" onClick={() => setMenuOpen(false)} className="hover:text-orange-600">PRIVACY</Link>
          <Link to="/status" onClick={() => setMenuOpen(false)} className="hover:text-orange-600">CHECK STATUS</Link>
          <Link
            to="/apply"
            onClick={() => setMenuOpen(false)}
            className="px-5 py-2 font-bold text-white bg-orange-600 rounded hover:bg-blue-700"
          >
            Apply
          </Link>
        </div>
      )}
    </header>
  );
};

export default Heading;
