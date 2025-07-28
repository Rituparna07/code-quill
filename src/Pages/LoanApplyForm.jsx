import React from "react";
import { FaWhatsapp, FaEnvelope } from "react-icons/fa";

const LoanApplyForm = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      {/* FULL OUTER BORDER ADDED BELOW */}
      <div className="grid grid-cols-1 overflow-hidden bg-white border border-gray-300 rounded-lg shadow-md max-w-7xl md:grid-cols-2">

        {/* Left Section */}
        <div className="relative flex flex-col justify-center px-16 py-16 text-white bg-gradient-to-br from-teal-600 to-emerald-500">
          {/* Left content here */}

          <div className="max-w-xs">
            <h2 className="mb-4 font-serif text-4xl font-bold">Apply for a Loan</h2>
            <p className="mb-4 text-sm">
              Quick and easy loan application. Fill out the form and we’ll get back to you shortly.
            </p>
            <ul className="space-y-1 text-xs">
              <li>✔ Instant processing</li>
              <li>✔ Minimum documents</li>
              <li>✔ All types of loans</li>
            </ul>
          </div>

          {/* WhatsApp & Email Section */}
          <div className="mt-10 bg-[#26b893] py-2 px-10 rounded shadow-md">
            <div className="flex flex-col items-start justify-between space-y-8 text-white sm:flex-row sm:space-y-0 sm:space-x-10">
              {/* WhatsApp */}
              <a
                href="https://wa.me/918981437136"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 flex-[1.5] hover:underline"
              >
                <div className="text-3xl text-orange-500">
                  <FaWhatsapp />
                </div>
                <div>
                  <div className="text-sm font-medium">What’s App Chat</div>
                  <div className="text-sm font-light">+91 8981437136</div>
                </div>
              </a>

              {/* Divider */}
              <div className="hidden w-px h-12 bg-white sm:block opacity-40"></div>

              {/* Email */}
              <a
                href="mailto:support@mudra-finance.com"
                className="flex items-center flex-1 space-x-3 hover:underline"
              >
                <div className="text-3xl text-orange-500">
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

        {/* Right Section - Form */}
        <div className="p-6 bg-white">
          <form className="grid grid-cols-1 gap-4 text-sm md:grid-cols-2">
            {/* Full Name - wide */}
            <div className="col-span-2">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full p-3 border border-gray-300 rounded-md shadow-sm outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Mobile Number */}
            <div className="col-span-1">
              <input
                type="text"
                placeholder="Mobile Number"
                className="w-full p-3 border border-gray-300 rounded-md shadow-sm outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* WhatsApp Number */}
            <div className="col-span-1">
              <input
                type="text"
                placeholder="WhatsApp Number"
                className="w-full p-3 border border-gray-300 rounded-md shadow-sm outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Email - wide */}
            <div className="col-span-2">
              <input
                type="text"
                placeholder="Email Address"
                className="w-full p-3 border border-gray-300 rounded-md shadow-sm outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Aadhaar Number */}
            <div className="col-span-1">
              <input
                type="text"
                placeholder="Aadhaar Number"
                className="w-full p-3 border border-gray-300 rounded-md shadow-sm outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* PAN Card Number */}
            <div className="col-span-1">
              <input
                type="text"
                placeholder="PAN Card Number"
                className="w-full p-3 border border-gray-300 rounded-md shadow-sm outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Bank Name */}
            <div className="col-span-1">
              <input
                type="text"
                placeholder="Bank Name"
                className="w-full p-3 border border-gray-300 rounded-md shadow-sm outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Account Number */}
            <div className="col-span-1">
              <input
                type="text"
                placeholder="Account Number"
                className="w-full p-3 border border-gray-300 rounded-md shadow-sm outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* IFSC Code */}
            <div className="col-span-1">
              <input
                type="text"
                placeholder="IFSC Code"
                className="w-full p-3 border border-gray-300 rounded-md shadow-sm outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Loan Amount - wide */}
            <div className="col-span-1 md:col-span-2">
              <input
                type="text"
                placeholder="Loan Amount"
                className="w-full p-3 border border-gray-300 rounded-md shadow-sm outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Tenure Select */}
            <div className="col-span-1">
              <select className="w-full p-3 text-gray-700 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-emerald-500">
                <option>-- Select Tenure --</option>
                <option>6 Months</option>
                <option>12 Months</option>
                <option>24 Months</option>
              </select>
            </div>

            {/* Loan Type Select */}
            <div className="col-span-1">
              <select className="w-full p-3 text-gray-700 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-emerald-500">
                <option>-- Select Loan Type --</option>
                <option>Personal Loan</option>
                <option>Business Loan</option>
                <option>Education Loan</option>
                <option>Agriculture Loan</option>
                <option>Mark-Sheet Loan</option>
                <option>Home Loan</option>
                <option>Other</option>
              </select>
            </div>

            {/* Full Address */}
            <div className="col-span-2">
              <textarea
                placeholder="Full Address"
                rows="3"
                className="w-full p-3 border border-gray-300 rounded-md outline-none resize-none focus:ring-2 focus:ring-emerald-500"
              ></textarea>
            </div>

            {/* Submit Button */}
            <div className="col-span-2">
              <button
                type="submit"
                className="w-full py-2 mt-1 text-sm font-semibold text-white transition rounded bg-emerald-600 hover:bg-orange-500"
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
