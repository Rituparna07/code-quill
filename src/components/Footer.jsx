import React from "react";
import { Link } from "react-router-dom";
import { FaAngleRight, FaMapMarkerAlt, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#1e3a8a] text-white px-6 py-1">
      <div className="grid grid-cols-1 gap-10 mx-auto max-w-7xl sm:grid-cols-2 md:grid-cols-4">

        {/* About Section */}
        <div>
          <h2 className="mb-4 text-lg font-bold text-orange-400">About Dhani Finance India</h2>
          <p className="text-sm leading-6 text-justify text-white/90">
            A loan is when you receive money from a friend, bank or financial institution in exchange for future repayment of the principal, plus interest. Lenders charge interest to cover their risk.
          </p>
        </div>

        {/* Useful Links */}
        <div>
          <h2 className="mb-4 text-lg font-bold text-orange-400">Useful Links</h2>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center transition hover:text-orange-300">
              <FaAngleRight className="mr-2 text-xs" />
              <Link to="/" className="no-underline">Home</Link>
            </li>
            <li className="flex items-center transition hover:text-orange-300">
              <FaAngleRight className="mr-2 text-xs" />
              <Link to="/privacy" className="no-underline">Privacy</Link>
            </li>
            <li className="flex items-center transition hover:text-orange-300">
              <FaAngleRight className="mr-2 text-xs" />
              <Link to="/aboutus" className="no-underline">About Us</Link>
            </li>
            <li className="flex items-center transition hover:text-orange-300">
              <FaAngleRight className="mr-2 text-xs" />
              <Link to="/contact" className="no-underline">Contact Us</Link>
            </li>
            <li className="flex items-center transition hover:text-orange-300">
              <FaAngleRight className="mr-2 text-xs" />
              <Link to="/apply" className="no-underline">Apply For Loan</Link>
            </li>
          </ul>
        </div>

        {/* Loan Categories */}
        <div>
          <h2 className="mb-4 text-lg font-bold text-orange-400">Loan Categories</h2>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2 transition-all hover:text-orange-300">
              <FaAngleRight className="text-xs mt-[1px]" />
              <Link to="/services" className="no-underline">Personal Loans</Link>
            </li>
            <li className="flex items-center gap-2 transition-all hover:text-orange-300">
              <FaAngleRight className="text-xs mt-[1px]" />
              <Link to="/services" className="no-underline">Business Loans</Link>
            </li>
            <li className="flex items-center gap-2 transition-all hover:text-orange-300">
              <FaAngleRight className="text-xs mt-[1px]" />
              <Link to="/services" className="no-underline">Car Loan</Link>
            </li>
            <li className="flex items-center gap-2 transition-all hover:text-orange-300">
              <FaAngleRight className="text-xs mt-[1px]" />
              <Link to="/services" className="no-underline">Home Loan</Link>
            </li>
            <li className="flex items-center gap-2 transition-all hover:text-orange-300">
              <FaAngleRight className="text-xs mt-[1px]" />
              <Link to="/services" className="no-underline">Education Loan</Link>
            </li>
            <li className="flex items-center gap-2 transition-all hover:text-orange-300">
              <FaAngleRight className="text-xs mt-[1px]" />
              <Link to="/services" className="no-underline">Agriculture Loan</Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h2 className="mb-4 text-lg font-bold text-orange-500">Contact Us</h2>
          <div className="flex items-start mb-3 text-sm">
            <FaMapMarkerAlt className="mt-1 mr-2 text-orange-500" />
            <span>
              <span className="font-semibold">Address:</span><br />
              37, Panchkori Sadhukhan Rd, Natagarh,<br />
              Kadamtala Bazar, Binoy Pally,<br />
              Kolkata, West Bengal 700113
            </span>
          </div>
          <div className="flex items-center mb-2 text-sm">
            <FaEnvelope className="mr-2 text-orange-500" />
            <span>
              <span className="font-semibold">Email:</span> support@dhani-finance.com
            </span>
          </div>
          <div className="flex items-center text-sm">
            <FaPhoneAlt className="mr-2 text-orange-500" />
            <span>
              <span className="font-semibold">Phone:</span> +91 8981437136
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="pt-5 mt-5 text-base text-center border-t border-white/20 text-white/70">
        &copy; <span className="font-medium text-white ">Dhani Finance India</span> {new Date().getFullYear()} | All Rights Reserved
      </div>
    </footer>
  );
};

export default Footer;
