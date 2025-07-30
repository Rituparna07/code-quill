import React from "react";
import { FaWhatsapp, FaEnvelope } from "react-icons/fa";

const LoanApplyForm = () => {
  return (
    <div className="flex items-center justify-center min-h-screen px-4 bg-gray-50">
      <div className="grid w-full grid-cols-1 overflow-hidden bg-white border border-gray-300 rounded-lg shadow-md max-w-7xl md:grid-cols-2">
        {/* Left Section */}
        <div className="relative flex flex-col justify-center px-8 py-12 text-white bg-gradient-to-br from-teal-600 to-emerald-500">
          <div className="max-w-sm">
            <h2 className="mb-4 font-serif text-3xl font-bold">Apply for a Loan</h2>
            <p className="mb-4 text-sm">
              Quick and easy loan application. Fill out the form and we’ll get back to you shortly.
            </p>
            <ul className="space-y-1 text-xs">
              <li>✔ Instant processing</li>
              <li>✔ Minimum documents</li>
              <li>✔ All types of loans</li>
            </ul>
          </div>

          {/* WhatsApp & Email */}
          <div className="mt-10 bg-[#26b893] py-3 px-6 rounded shadow-md">
            <div className="flex flex-col space-y-6 text-white sm:flex-row sm:space-y-0 sm:space-x-10">
              {/* WhatsApp */}
              <a
                href="https://wa.me/918981437136"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 hover:underline"
              >
                <div className="text-2xl text-orange-500">
                  <FaWhatsapp />
                </div>
                <div>
                  <div className="text-sm font-medium">What’s App Chat</div>
                  <div className="text-sm font-light">+91 8981437136</div>
                </div>
              </a>

              {/* Divider */}
              <div className="hidden w-px h-10 bg-white sm:block opacity-40"></div>

              {/* Email */}
              <a
                href="mailto:support@mudra-finance.com"
                className="flex items-center space-x-3 hover:underline"
              >
                <div className="text-2xl text-orange-500">
                  <FaEnvelope />
                </div>
                <div>
                  <div className="text-sm font-medium">Get in touch</div>
                  <div className="text-sm font-light">support@mudra-finance.com</div>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="w-full p-6 bg-white sm:p-10">
          <form className="grid grid-cols-1 gap-4 text-sm">
            {/* Full Name */}
            <div>
              <label className="block mb-1 text-sm font-bold text-gray-700">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter full name"
                className="w-full p-3 border border-gray-300 rounded-md shadow-sm outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Mobile Number */}
            <div>
              <label className="block mb-1 text-sm font-bold text-gray-700">
                Mobile Number
              </label>
              <input
                type="text"
                placeholder="Enter mobile number"
                className="w-full p-3 border border-gray-300 rounded-md shadow-sm outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Email Address */}
            <div>
              <label className="block mb-1 text-sm font-bold text-gray-700">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter email address"
                className="w-full p-3 border border-gray-300 rounded-md shadow-sm outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Loan Amount */}
            <div>
              <label className="block mb-1 text-sm font-bold text-gray-700">
                Loan Amount
              </label>
              <input
                type="text"
                placeholder="Enter loan amount"
                className="w-full p-3 border border-gray-300 rounded-md shadow-sm outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Loan Type */}
            <div>
              <label className="block mb-1 text-sm font-bold text-gray-700">
                Loan Type
              </label>
              <select className="w-full p-3 text-gray-700 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-emerald-500">
                <option value="">-- Select Loan Type --</option>
                <option>Personal Loan</option>
                <option>Business Loan</option>
                <option>Education Loan</option>
                <option>Agriculture Loan</option>
                <option>Mark-Sheet Loan</option>
                <option>Home Loan</option>
                <option>Other</option>
              </select>
            </div>

            {/* Submit */}
            <div>
              <button
                type="submit"
                className="w-full py-3 mt-2 text-sm font-semibold text-white transition rounded bg-emerald-600 hover:bg-orange-500"
              >
                Submit Application →
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoanApplyForm;
