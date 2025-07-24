import React from "react";
import { FaWhatsapp, FaEnvelope } from "react-icons/fa";

const LoanApplyForm = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="grid w-full max-w-5xl grid-cols-1 overflow-hidden bg-white rounded-lg shadow-lg md:grid-cols-2">

        {/* Left Section */}
        <div className="relative flex flex-col justify-center px-8 py-10 text-white bg-gradient-to-br from-teal-600 to-emerald-500">
          {/* Center Left Content */}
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

          {/* WhatsApp & Email - Clickable */}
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
                href="mailto:support@dhani-finance.com"
                className="flex items-center flex-1 space-x-3 hover:underline"
              >
                <div className="text-3xl text-orange-500">
                  <FaEnvelope />
                </div>
                <div>
                  <div className="text-sm font-medium">Get in touch</div>
                  <div className="text-sm font-light">support@dhani-finance.com</div>
                </div>
              </a>

            </div>
          </div>
        </div>

        {/* Right Section - Form */}
        <div className="p-6 bg-white">
          <form className="grid grid-cols-1 gap-4 text-sm md:grid-cols-2">
            {[
              "Full Name",
              "Mobile Number",
              "Email Address",
              "WhatsApp Number",
              "Aadhaar Number",
              "PAN Card Number",
              "Bank Name",
              "Account Number",
              "IFSC Code",
              "Loan Amount",
            ].map((placeholder, index) => (
              <div
                key={index}
                className="col-span-1 p-3 border rounded-md shadow-sm bg-gray-50"
              >
                <input
                  type="text"
                  placeholder={placeholder}
                  className="w-full bg-transparent outline-none"
                />
              </div>
            ))}

            {/* Select Tenure */}
            <div className="col-span-1 p-3 border rounded-md shadow-sm bg-gray-50">
              <select className="w-full text-green-600 bg-transparent outline-none">
                <option>-- Select Tenure --</option>
                <option>6 Months</option>
                <option>12 Months</option>
                <option>24 Months</option>
              </select>
            </div>

            {/* Select Loan Type */}
            <div className="col-span-1 p-3 border rounded-md shadow-sm bg-gray-50">
              <select className="w-full text-green-600 bg-transparent outline-none">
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

            {/* Address */}
            <div className="col-span-2 p-3 border rounded-md shadow-sm bg-gray-50">
              <textarea
                placeholder="Full Address"
                rows="2"
                className="w-full bg-transparent outline-none resize-none"
              ></textarea>
            </div>

            {/* Submit Button */}
            <div className="col-span-2">
              <button
                type="submit"
                className="py-2 mt-1 text-sm font-semibold text-white transition rounded w-52 bg-emerald-600 hover:bg-orange-500"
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
