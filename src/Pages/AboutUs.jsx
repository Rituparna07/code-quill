import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

function AboutPage() {
  const navigate = useNavigate();

  return (
    <div className="text-gray-900 bg-gray-50 selection:bg-gray-200">
      {/* ====== HEADING ====== */}
      <div className="px-4 mt-20 text-center">
        <h2 className="text-2xl sm:text-[2.5rem] font-bold font-[Merriweather,serif] text-[#003366]">
          About Us
        </h2>
        <p className="text-sm sm:text-[0.9rem] font-[Playfair_Display,serif] text-black max-w-[700px] mx-auto mt-2 md:mt-4">
          Building robust software with clarity and purpose
        </p>
      </div>

      {/* ====== WHO WE ARE ====== */}
      <section className="grid items-center max-w-6xl gap-12 px-4 py-10 mx-auto sm:px-10 sm:py-24 md:grid-cols-2">
        
        {/* ====== IMAGE SECTION (Mobile first) ====== */}
        <motion.div
          className="relative flex justify-center order-1 md:order-2"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          {/* Rotating Border Image */}
          <motion.div
            aria-hidden
            className="absolute w-32 h-32 overflow-hidden border-2 border-gray-300 border-dashed rounded-full sm:w-44 sm:h-44 md:w-64 md:h-64 -top-6 sm:-top-8 md:-top-14 right-4 sm:right-6 md:right-10"
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            style={{ filter: "blur(0.2px)" }}
          >
            <motion.img
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
              alt="Collaborative workspace"
              className="object-cover w-full h-full"
            />
          </motion.div>

          {/* Main Image */}
          <div className="relative flex justify-center w-full">
            <motion.img
              src="https://images.unsplash.com/photo-1556761175-4b46a572b786"
              alt="Collaborative workspace"
              className="relative z-10 w-[220px] h-[150px] sm:w-[280px] sm:h-[190px] md:w-[350px] md:h-[270px] object-cover rounded-xl shadow-lg mt-10 sm:mt-16"
              animate={{
                rotate: ["-15deg", "-12deg", "-15deg"],
                scale: [1, 1.02, 1],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </div>
        </motion.div>

        {/* ====== CONTENT SECTION ====== */}
        <motion.div
          className="order-2 text-center md:order-1 md:text-left"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="mb-4 text-2xl font-bold leading-snug tracking-tight text-blue-900 sm:mb-6 sm:text-2xl md:text-4xl">
            Who We Are
          </h1>
          <p className="mb-4 text-base leading-relaxed text-justify text-gray-700 sm:mb-6 sm:text-lg">
            We’re a focused team of engineers, designers, and product thinkers. We build
            <span className="font-medium text-green-600"> robust systems</span> with clear communication,
            predictable delivery, and measurable outcomes.
          </p>
          <p className="mb-6 text-base leading-relaxed text-gray-800 sm:text-lg">
            From early discovery to post-launch optimization, our process is pragmatic and transparent.
            We believe great software is quiet: <span className="font-semibold text-green-600">stable</span>,
            <span className="font-semibold text-green-600"> secure</span>, and easy to use.
          </p>

          {/* ====== READ MORE BUTTON ====== */}
          <div className="flex justify-center md:justify-start">
            <button
              onClick={() => navigate("/aboutus")}
              className="relative inline-flex items-center px-6 py-3 overflow-hidden font-medium text-white transition-all bg-green-600 rounded-lg shadow-lg group hover:bg-gradient-to-r hover:from-blue-900 hover:to-indigo-600 hover:scale-105"
            >
              <span className="absolute left-0 w-0 h-0 transition-all duration-300 ease-out bg-white opacity-10 group-hover:w-full group-hover:h-full"></span>
              <span className="relative flex items-center">
                Read More
                <svg
                  className="w-5 h-5 ml-2 transition-transform duration-300 transform group-hover:translate-x-2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

export default AboutPage;
