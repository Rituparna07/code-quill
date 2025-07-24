import React from 'react';
import { motion } from 'framer-motion';

const Aboutus = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Header with Background Image and Overlay */}
      <div
        className="relative flex flex-col items-center justify-center px-4 py-16 text-center text-white sm:py-24"
        style={{
          backgroundImage: `url("https://pica.zhimg.com/v2-6aa6e5b1b65f8218731d317566995979_720w.jpg?source=172ae18b")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div>

        {/* Animated Header Content */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, ease: 'easeInOut' }}
          viewport={{ once: true, amount: 0.3 }}
          className="relative z-10 max-w-full px-2"
        >
          <h1 className="font-serif text-3xl font-bold tracking-wide text-white sm:text-5xl">
            About Us
          </h1>
          <p className="mt-3 text-sm font-thin text-white sm:text-base">
            Empowering your financial needs with flexible and secure loan options.
          </p>
        </motion.div>
      </div>

      {/* About Section */}
      <div className="px-4 py-10 mx-4 rounded-md max-w-7xl sm:mx-6 sm:py-12">
        <h1 className="mb-6 font-serif text-2xl font-bold text-center text-black sm:mb-8 sm:text-4xl">
          About Loan Portal
        </h1>

        <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-6">
          {/* Image Side - Scroll-triggered motion from Left */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.6, ease: 'easeInOut' }}
            viewport={{ once: true, amount: 0.2 }}
            className="w-full md:w-[48%] flex justify-center items-start md:pt-3"
          >
            <img
              src="https://www.dhani-finance.com/images/loan2.jpg"
              alt="Secure loan application process"
              className="w-full max-w-[490px] max-h-[270px] object-cover rounded-md shadow-lg"
            />
          </motion.div>

          {/* Text Side - Scroll-triggered motion from Right */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.6, ease: 'easeInOut' }}
            viewport={{ once: true, amount: 0.2 }}
            className="w-full md:w-[50%] text-base leading-6 text-justify text-gray-600 md:-ml-6 tracking-tight"
          >
            <p className="mb-4 text-sm sm:text-base">
              In finance, a loan is the lending of money by one or more individuals, organizations,
              or other entities to other individuals, organizations etc. The recipient (i.e. the borrower)
              incurs a debt, and is usually liable to pay interest on that debt until it is repaid, and
              also to repay the principal amount borrowed.
            </p>
            <p className="text-sm sm:text-base">
              The document evidencing the debt, e.g. a promissory note, will normally specify, among other
              things, the principal amount of money borrowed, the interest rate the lender is charging,
              and date of repayment. A loan entails the reallocation of the subject asset(s) for a period
              of time, between the lender and the borrower. The interest provides an incentive for the
              lender to engage in the loan. In a legal loan, each of these obligations and restrictions
              is enforced by contract, which can also place the borrower under additional restrictions
              known as loan covenants.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Aboutus;
