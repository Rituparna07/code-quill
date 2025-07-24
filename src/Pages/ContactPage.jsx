import React from "react";
import { FaPhoneAlt, FaEnvelope, FaGlobe } from "react-icons/fa";
import { motion } from "framer-motion";

// Reusable animation variants
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div
        className="relative flex flex-col items-center justify-center px-4 py-20 text-center text-white"
        style={{
          backgroundImage: `url("https://tse3.mm.bing.net/th/id/OIP.7zqgavNGsyyTNNSEI6yDeAHaC2?pid=Api&P=0&h=180")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <motion.div
          className="relative z-10"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          <h1 className="font-serif text-4xl font-bold md:text-5xl">Contact Us</h1>
          <p className="mt-3 text-sm font-thin text-blue-100">
            Have questions or need help? We’re here to assist you.
          </p>
        </motion.div>
      </div>

      {/* Form Section */}
      <motion.div
        className="px-4 py-10 sm:px-6 lg:px-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeUp}
      >
        <h2 className="mb-6 font-serif text-4xl font-bold text-center text-black">
          Send Your Message
        </h2>

        <div className="max-w-5xl p-8 mx-auto bg-white border rounded-md shadow-md">
          <form className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {[
              { label: "First Name *", placeholder: "Amit", type: "text" },
              { label: "Last Name", placeholder: "Singh", type: "text" },
              {
                label: "Phone Number *",
                placeholder: "888.555.66.77",
                type: "tel",
              },
              {
                label: "Email address",
                placeholder: "example@example.com",
                type: "email",
              },
            ].map((item, i) => (
              <motion.div key={i} custom={i} variants={fadeUp}>
                <label className="block mb-1 text-lg font-medium text-gray-700">
                  {item.label}
                </label>
                <input
                  type={item.type}
                  placeholder={item.placeholder}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-blue-200"
                />
              </motion.div>
            ))}

            <motion.div
              className="md:col-span-2"
              custom={4}
              variants={fadeUp}
            >
              <label className="block mb-1 text-lg font-medium text-gray-700">
                Message
              </label>
              <textarea
                rows="4"
                placeholder="Write your message here..."
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-blue-200"
              ></textarea>
            </motion.div>

            <motion.div
              className="text-center md:col-span-2"
              custom={5}
              variants={fadeUp}
            >
              <button
                type="submit"
                className="px-8 py-2 font-semibold text-black transition duration-300 bg-gray-300 rounded-full hover:bg-orange-600 hover:text-white"
              >
                Submit
              </button>
            </motion.div>
          </form>
        </div>
      </motion.div>

      {/* Get In Touch Section */}
      <div className="py-4 bg-gray-50">
        <motion.h3
          className="mt-2 mb-10 font-serif text-4xl font-bold text-center text-black"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <span className="px-4">Get In Touch</span>
        </motion.h3>

        <div className="grid max-w-5xl grid-cols-1 gap-8 px-4 mx-auto md:grid-cols-3">
          {[FaGlobe, FaPhoneAlt, FaEnvelope].map((Icon, i) => (
            <motion.div
              key={i}
              className="p-6 text-center bg-white border rounded-md shadow"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
              variants={fadeUp}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <div className="flex items-center justify-center mx-auto mb-4 text-2xl text-white bg-orange-500 rounded-full w-14 h-14">
                <Icon />
              </div>

              {i === 0 && (
                <p className="text-gray-700">
                  37, Panchkori Sadhukhan Rd, Natagarh Kadamtala Bazar, Binoy
                  Pally, Natagarh, Kolkata, West Bengal 700113
                </p>
              )}

              {i === 1 && (
                <>
                  <p className="font-semibold text-gray-900">Support 24/7</p>
                  <a
                    href="tel:+918981437136"
                    className="inline-block mt-1 text-blue-600 hover:underline"
                  >
                    +91 8981437136
                  </a>
                </>
              )}

              {i === 2 && (
                <>
                  <p className="font-semibold text-gray-900">Business Query</p>
                  <a
                    href="mailto:support@dhani-finance.com"
                    className="inline-block mt-1 text-blue-600 hover:underline"
                  >
                    support@dhani-finance.com
                  </a>
                </>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
