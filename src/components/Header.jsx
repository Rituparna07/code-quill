import React from 'react';
import { Link } from 'react-router-dom';

const Heading = () => {
  return (
    <header className="flex items-center justify-between px-8 py-3 bg-white shadow">
      {/* Logo */}
      <div className="flex items-center">
        <img
          src="https://www.dhani-finance.com/images/logo_web.png"
          alt="Dhani Logo"
          className="h-auto w-28"
        />
      </div>

      {/* Navigation */}
      <nav className="flex items-center ml-auto space-x-6 text-sm font-bold text-gray-700">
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
    </header>
  );
};

export default Heading;
