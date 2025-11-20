import React from "react";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";
import { motion } from "framer-motion";
import "../Style/contact.css";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 }
};

const Contact = () => {
  return (
    <div className="relative min-h-screen bg-gray-100">
      {/* ===== Wavy Header (Desktop Only) ===== */}
      <motion.div
        className="relative hidden overflow-hidden md:block"
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ amount: 0.2, once: false }}
      >
        <h1 className="w-full h-[350px] sm:h-[525px]">
          <svg
            viewBox="0 0 1300 650"
            xmlns="http://www.w3.org/2000/svg"
            width="1300"
            height="650"
          >
            <defs>
              <linearGradient id="wavyGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1f5f96" />
                <stop offset="65%" stopColor="#326796" />
                <stop offset="85%" stopColor="rgba(32, 129, 226, 0.45)" />
                <stop offset="100%" stopColor="rgba(0, 168, 107, 0.3)" />
              </linearGradient>
            </defs>

            <path
              fill="url(#wavyGradient)"
              d="M10,179 C212,434 528,101 936,400 C1104,551 1280,209 1280,179 L1300,0 L0,0 Z"
            />

            <text
              x="650"
              y="140"
              fill="white"
              fontSize="48"
              fontWeight="bold"
              fontFamily="'Merriweather', serif"
              textAnchor="middle"
            >
              Contact Us
            </text>

            <text
              x="650"
              y="180"
              fill="white"
              fontSize="15"
              fontFamily="'Dancing Script', cursive"
              textAnchor="middle"
            >
              Reach out anytime — we're ready to assist you.
            </text>
          </svg>
        </h1>
      </motion.div>

      {/* ===== Mobile Path ===== */}
      <svg
        viewBox="0 0 600 300"
        xmlns="http://www.w3.org/2000/svg"
        width="700"
        height="300"
        className="block md:hidden h-[300px] w-full "
      >
        <defs>
          <linearGradient
            id="wavyGradientMobile"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#1f5f96" />
            <stop offset="65%" stopColor="#326796" />
            <stop offset="85%" stopColor="rgba(32, 129, 226, 0.45)" />
            <stop offset="100%" stopColor="rgba(0, 168, 107, 0.3)" />
          </linearGradient>
        </defs>

        <path
          fill="url(#wavyGradientMobile)"
          d="M0,150 C100,220 500,80 600,150 L600,0 L0,0 Z"
        />

        <text
          x="300"
          y="80"
          fill="white"
          fontSize="48"
          fontWeight="bold"
          fontFamily="'Merriweather', serif"
          textAnchor="middle"
        >
          Contact Us
        </text>

        <text
          x="300"
          y="110"
          fill="white"
          fontSize="20"
          fontFamily="'Dancing Script', cursive"
          textAnchor="middle"
        >
          Reach out anytime — we're ready to assist you.
        </text>
      </svg>

      {/* ===== Get in Touch + Image ===== */}
      {/* Desktop Layout */}
      <div className="items-center justify-between hidden md:flex">
        <motion.div
          className="mt-[-260px] ml-48 max-w-xl"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.7 }}
          viewport={{ amount: 0.2, once: false }}
        >
          <h2 className="text-4xl font-extrabold text-center text-blue-900">
            Get in Touch
          </h2>
          <p className="mt-6 font-semibold leading-relaxed text-center text-gray-700">
            We value your feedback and inquiries. If you have any questions or
            suggestions or need assistance, our team is here to help. Don't
            hesitate to reach out to us through our contact information below.
            We look forward to hearing from you and providing the support you
            need.
          </p>
        </motion.div>

        <motion.div
          className="w-64 h-64 mr-32 -mt-48 overflow-hidden bg-white border-4 border-white rounded-full shadow-lg"
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ amount: 0.2, once: false }}
        >
          <motion.img
            src="https://media.istockphoto.com/id/695538976/photo/woman-trying-virtual-reality-simulator-glasses.jpg?s=612x612&w=0&k=20&c=v8RJPYZSQiNEJ2_cNg7NL1yocypPC8j5kqtXU2OcB3U="
            alt="Contact"
            className="object-cover w-full h-full"
            style={{ objectPosition: "center top" }}
          />
        </motion.div>
      </div>

      {/* Mobile Layout */}
      <div className="flex flex-col items-center gap-6 px-4 mt-[-100px] md:hidden">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.7 }}
          viewport={{ amount: 0.2, once: false }}
        >
          <h2 className="text-3xl font-extrabold text-center text-blue-900">
            Get in Touch
          </h2>
          <p className="mt-4 text-sm font-medium leading-relaxed text-center text-gray-700">
            We value your feedback and inquiries. If you have any questions or
            suggestions or need assistance, our team is here to help.
          </p>
        </motion.div>

        <motion.div
          className="w-40 h-40 overflow-hidden bg-white border-4 border-white rounded-full shadow-lg"
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ amount: 0.2, once: false }}
        >
          <motion.img
            src="https://media.istockphoto.com/id/695538976/photo/woman-trying-virtual-reality-simulator-glasses.jpg?s=612x612&w=0&k=20&c=v8RJPYZSQiNEJ2_cNg7NL1yocypPC8j5kqtXU2OcB3U="
            alt="Contact"
            className="object-cover w-full h-full"
            style={{ objectPosition: "center top" }}
          />
        </motion.div>
      </div>

      {/* ===== Main Content ===== */}
      <motion.div
        className="grid max-w-6xl grid-cols-1 gap-12 px-6 mx-auto mt-12 md:grid-cols-2 md:px-0"
        initial="hidden"
        whileInView="visible"
        viewport={{ amount: 0.2, once: false }}
        variants={fadeInUp}
        transition={{ duration: 0.7 }}
      >
        {/* Contact Info */}
        <motion.div
          className="relative flex flex-col justify-center p-6 space-y-8 text-blue-900 md:p-20 md:-mt-44"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ amount: 0.2, once: false }}
        >
          <h3 className="inline-block w-full pb-1 mb-6 text-2xl font-extrabold border-b-4 border-green-400 md:text-3xl md:w-80">
            Contact Information
          </h3>

          <div className="flex items-start space-x-4">
            <FiMapPin className="mt-1 text-green-500" size={24} />
            <div>
              <p className="text-lg font-semibold">Address</p>
              <p className="text-sm text-gray-700 md:text-base">
                10/4b S Purbachal, West Bengal 700078
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <FiPhone className="mt-1 text-green-500" size={24} />
            <div>
              <p className="text-lg font-semibold">Let's Talk</p>
              <p className="text-sm font-medium text-green-600 md:text-base">
                +91 973 271 0040 
               
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <FiMail className="mt-1 text-green-500" size={24} />
            <div>
              <p className="text-lg font-semibold">General Support</p>
              <p className="text-sm font-medium text-green-600 md:text-base">
                info@codequill.in
              </p>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ amount: 0.2, once: false }}
        >
          <h3 className="inline-block pb-1 mb-6 text-2xl font-extrabold text-blue-900 border-b-4 border-green-400 md:text-3xl">
            Send Us A Message
          </h3>
          <form className="space-y-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <input
                type="text"
                placeholder="First Name"
                className="px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              <input
                type="text"
                placeholder="Last Name"
                className="px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
              />
            </div>
            <input
              type="email"
              placeholder="Eg. example@email.com"
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <input
              type="tel"
              placeholder="Eg. +91  97327 10040"
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <textarea
              placeholder="Write us a message..."
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <button
              type="submit"
              className="relative w-full py-3 overflow-hidden font-bold tracking-widest text-white transition-all duration-300 ease-in-out rounded-md shadow-lg md:w-60 bg-gradient-to-r from-green-500 to-green-700 hover:from-green-600 hover:to-green-800 active:scale-95"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                SEND MESSAGE ➤
              </span>
              <span className="absolute top-0 left-[-50%] w-1/2 h-full bg-white opacity-20 transform -skew-x-12 animate-shimmer" />
            </button>
          </form>
        </motion.div>
      </motion.div>

      {/* ===== Google Map ===== */}
      <motion.div
        className="mx-auto mt-10 overflow-hidden border-4 border-gray-200 max-w-8xl rounded-xl"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        viewport={{ amount: 0.2, once: false }}
      >
        <iframe
          title="Google Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3683.243717041714!2d88.39626477457956!3d22.606819532091566!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0277ae4ef2323d%3A0x31bda869404c2221!2sPurbachal%20Housing%20Estate%2C%20Kolkata%2C%20West%20Bengal%20700078!5e0!3m2!1sen!2sin!4v1691147297756!5m2!1sen!2sin"
          width="100%"
          height="350"
          allowFullScreen=""
          loading="lazy"
          className="block"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </motion.div>
    </div>
  );
};

export default Contact;
