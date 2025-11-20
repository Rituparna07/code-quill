import React from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const FooterGradient = () => {
  const navigate = useNavigate();

  // ====== Link Navigation ======
  const quickLinks = [
    { label: "About us", path: "/aboutus" },
    { label: "Contact us", path: "/contact" },
    { label: "Our Services", path: "/services" },
    { label: "Our Projects"},
  ];

  const helpLinks = [
    { label: "Terms Of Use" },
    { label: "Privacy Policy"},
    { label: "Help"},
    { label: "FAQs" },
    { label: "Contact Us", path: "/contact" },
  ];

  return (
    <>
      <style>
        {`
          @keyframes shake {
            0%, 100% { transform: translateX(0); }
            20%, 60% { transform: translateX(-3px); }
            40%, 80% { transform: translateX(3px); }
          }
          .hover-shake:hover {
            animation: shake 0.3s ease-in-out;
          }
          .link-button {
            background: none;
            border: none;
            padding: 0;
            font: inherit;
            color: inherit;
            cursor: pointer;
          }
          .link-button:hover {
            color: #34d399;
          }
        `}
      </style>

      <footer className="relative px-10 py-8 mx-auto overflow-hidden text-gray-300 shadow-xxl bg-gradient-to-r from-blue-900 to-gray-600 md:px-24 rounded-t-3xl max-w-7xl">

        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1600&q=80')] 
                        bg-cover bg-center opacity-20"></div>

        <div className="relative z-10 grid grid-cols-1 gap-12 md:grid-cols-4">

          {/* ==== ABOUT ==== */}
          <div>
            <h2 className="mb-5 text-4xl font-bold drop-shadow-lg">
              <span className="font-poppins text-[#e6ebf4]">CODE</span>
              <span className="font-poppins text-emerald-500 ml-[6px]">QUILL</span>
            </h2>

            <p className="max-w-xs text-sm leading-relaxed text-justify text-gray-300">
              At Code & Quill, we blend technology with storytelling. Forward-thinking IT
              solutions plus impactful content designed to elevate your brand and drive
              results.
            </p>
          </div>

          {/* ==== QUICK LINKS ==== */}
          <div>
            <h3 className="pb-2 mb-6 text-xl font-semibold border-b border-emerald-500 text-emerald-500">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm text-gray-300">
              {quickLinks.map((item) => (
                <li key={item.label} className="flex items-center gap-3 group">
                  <span className="w-2 h-2 transition-transform duration-300 rotate-45 border-t-2 border-r-2 border-emerald-500 group-hover:translate-x-1 group-hover:scale-110"></span>

                  <button
                    type="button"
                    onClick={() => navigate(item.path)}
                    className="transition-colors duration-300 hover:text-emerald-400 hover-shake"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* ==== HELP LINKS ==== */}
          <div>
            <h3 className="pb-2 mb-6 text-xl font-semibold border-b border-emerald-500 text-emerald-500">
              Help Links
            </h3>
            <ul className="space-y-3 text-sm text-gray-300">
              {helpLinks.map((item) => (
                <li key={item.label} className="flex items-center gap-3 group">
                  <span className="w-2 h-2 transition-transform duration-300 rotate-45 border-t-2 border-r-2 border-emerald-500 group-hover:translate-x-1 group-hover:scale-110"></span>

                  <button
                    type="button"
                    onClick={() => navigate(item.path)}
                    className="transition-colors duration-300 hover:text-emerald-400 hover-shake"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* ==== CONTACT ==== */}
          <div>
            <h3 className="pb-2 mb-6 text-xl font-semibold border-b border-emerald-500 text-emerald-500">
              Contact
            </h3>

            <address className="max-w-xs space-y-4 text-sm not-italic text-gray-300">
              <p className="flex items-center space-x-2">
                <FaMapMarkerAlt className="text-red-500" />
                <span>10/4b S Purbachal, WB, India</span>
              </p>

              <p className="flex items-start gap-2">
                <span className="text-lg">📞</span>
                <a
                  href="tel:+919732710040"
                  className="font-medium transition-colors hover:text-emerald-400"
                >
                  +91 973 271 0040
                </a>
              </p>

              <p className="flex items-center gap-2">
                <span className="text-lg">✉️</span>
                <a
                  href="mailto:info@codequill.in"
                  className="font-medium transition-colors hover:text-emerald-400"
                >
                  info@codequill.in
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="relative z-10 pt-5 text-sm text-center text-gray-300 border-t border-emerald-700 mt-14">
          © {new Date().getFullYear()} Code & Quill, All rights reserved.
        </div>

      </footer>
    </>
  );
};

export default FooterGradient;
