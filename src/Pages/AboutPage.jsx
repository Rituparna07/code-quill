import React from "react";
import { motion } from "framer-motion";

function AboutPage() {
  return (
    <div className="text-gray-900 bg-gray-50 selection:bg-gray-200">

      {/* ====== HERO / HEADER ====== */}
      <section className="relative h-[60vh] sm:h-[70vh] overflow-hidden flex items-center justify-center">
        <motion.img
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
          alt="Team at work"
          className="absolute inset-0 object-cover w-full h-full"
          initial={{ scale: 1 }}
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          style={{ filter: "brightness(0.85) contrast(1.05)", opacity: 0.9 }}
        />

        {/* Overlay */}
        <section className="relative h-[60vh] sm:h-[70vh] flex items-center justify-center w-full">
  {/* Overlay hamesha neeche rahega */}
  <div className="absolute inset-0 bg-black/40"></div>

  {/* Text content */}
  <motion.div
    className="relative px-4 text-center"
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
  >
    <motion.h1
      className="text-white font-bold font-['Merriweather',serif] text-[32px] sm:text-[48px]"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      About Us
    </motion.h1>
    <motion.p
      className="text-white text-[14px] sm:text-[15px] font-['Dancing_Script',cursive] mt-2"
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.3, duration: 1 }}
    >
      Blending creativity, strategy, and technology to craft impactful digital experiences.
    </motion.p>
  </motion.div>
</section>


        {/* Bottom Scrolling Text */}
        <motion.div
          className="absolute bottom-0 w-full border-t border-white/10 bg-black/20 backdrop-blur-[2px]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <motion.div
            className="py-2 text-xs sm:py-3 sm:text-sm md:text-base whitespace-nowrap text-gray-100/80"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            {[
              "OUR MISSION",
              "OUR VISION",
              "INNOVATION",
              "TRUST",
              "CUSTOMER FOCUS",
            ].map((word, idx) => (
              <span key={idx} className="mx-4 tracking-wider sm:mx-6">{word}</span>
            )).concat(
              [
                "OUR MISSION",
                "OUR VISION",
                "INNOVATION",
                "TRUST",
                "CUSTOMER FOCUS",
              ].map((word, idx) => (
                <span key={`dup-${idx}`} className="mx-4 tracking-wider sm:mx-6">{word}</span>
              ))
            )}
          </motion.div>
        </motion.div>
      </section>

      {/* ====== WHO WE ARE ====== */}
      <section className="grid items-center max-w-6xl gap-12 px-4 py-10 mx-auto sm:px-10 sm:py-24 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="mb-4 text-2xl font-semibold leading-snug tracking-tight text-blue-900 sm:mb-6 sm:text-3xl md:text-4xl">
            Who We Are
          </h2>
          <p className="mb-4 text-base leading-relaxed text-justify text-gray-700 sm:mb-6 sm:text-lg">
            We’re a focused team of engineers, designers, and product thinkers. We build
            <span className="font-medium text-green-600"> robust systems</span> with clear communication,
            predictable delivery, and measurable outcomes.
          </p>
          <p className="text-base leading-relaxed text-gray-800 sm:text-lg">
            From early discovery to post-launch optimization, our process is pragmatic and transparent.
            We believe great software is quiet: <span className="font-semibold text-green-600">stable</span>,
            <span className="font-semibold text-green-600"> secure</span>, and easy to use.
          </p>
        </motion.div>

        <motion.div
          className="relative flex justify-center"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <motion.div
            aria-hidden
            className="absolute w-40 h-40 overflow-hidden border-2 border-gray-300 border-dashed rounded-full sm:w-64 sm:h-64 -top-8 sm:-top-14 right-6 sm:right-10"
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
          <div className="relative -left-10 sm:-left-20">
            <motion.img
              src="https://images.unsplash.com/photo-1556761175-4b46a572b786"
              alt="Collaborative workspace"
              className="relative z-10 w-[220px] h-[140px] sm:w-[290px] sm:h-[250px] md:w-[350px] md:h-[270px] object-cover rounded-xl shadow-lg ml-20 sm:ml-40 mt-10 sm:mt-16"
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
      </section>

      {/* ====== OUR STORY ====== */}
      <motion.section
        className="flex flex-col md:flex-row items-center py-4 sm:py-3 px-[4%] gap-8 sm:gap-14 bg-white shadow-md relative z-[1]"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="absolute bottom-[-20px] right-[-20px] w-[40px] sm:w-[60px] h-[35px] sm:h-[50px] bg-[#3498db14] [clip-path:polygon(50%_0%,0%_100%,100%_100%)] z-[-1]"></div>

        {/* Image first on desktop, last on mobile */}
        <motion.div
          className="relative flex-1 order-2 md:order-1"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.8 }}
        >
          <motion.img
            src="https://images.unsplash.com/photo-1551836022-d5d88e9218df"
            alt="Our Story"
            className="w-full max-w-[360px] sm:max-w-[560px] h-[250px] sm:h-[350px] rounded-[50%_20%_50%_20%] shadow-xl -rotate-2 object-cover mx-auto"
            whileHover={{ scale: 1.04, rotate: -1 }}
            transition={{ type: "spring", stiffness: 200 }}
          />
          <div className="absolute inset-0 max-w-[360px] sm:max-w-[560px] h-[250px] sm:h-[350px] mx-auto rounded-[50%_20%_50%_20%] bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none"></div>
          <div className="absolute px-3 py-2 rounded-lg shadow-lg sm:px-5 sm:py-3 top-4 sm:top-8 left-4 sm:left-8 bg-white/85 backdrop-blur-md">
            <p className="text-xs font-semibold tracking-wide text-green-700 sm:text-sm">
              Innovating With Purpose
            </p>
          </div>
        </motion.div>

        {/* Text first on mobile, second on desktop */}
        <motion.div
          className="flex-1 order-1 p-4 sm:p-8 md:order-2"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <h3 className="mb-4 text-2xl font-semibold leading-snug tracking-tight text-blue-900 sm:mb-6 sm:text-3xl md:text-4xl">
            Our Story
          </h3>
          <p className="leading-7 sm:leading-8 mb-6 sm:mb-8 text-[0.95rem] sm:text-[1.10rem] text-gray-800 text-justify">
            From our very first project, we’ve been driven by the belief that
            technology should be <span className="font-medium text-green-600">human</span>,
            <span className="font-semibold text-navy-700"> meaningful</span>, and lasting.
            Our mission is to design solutions that blend <span className="font-semibold text-green-600">innovation</span> with genuine care,
            making a real difference for the people who use them. Over the years, we’ve grown not only in size but in vision, learning from every challenge and celebrating every milestone.
            Each experience has shaped the way we approach design and technology, ensuring that every solution we create is both effective and thoughtful.
            Every product we develop reflects our commitment to <span className="font-medium text-green-600">quality</span>,
            <span className="font-semibold text-green-500"> trust</span>, and sustainable impact.
          </p>
        </motion.div>
      </motion.section>

    </div>
  );
}

export default AboutPage;
