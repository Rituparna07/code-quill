import React from 'react';

const AboutLoanPortal = () => {
  return (
    <div className="mx-6 rounded-md max-w-7xl">
      <h1 className="mt-8 mb-6 font-serif text-3xl font-bold text-center text-orange-500 sm:mt-10 sm:mb-8 sm:text-4xl">
        About Loan Portal
      </h1>

      <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-6">
        {/* Image Side */}
        <div className="w-full  md:w-[48%] flex justify-center items-start md:pt-3">
          <img
            src="https://www.dhani-finance.com/images/loan2.jpg"
            alt="Illustration of loan processing"
            className="w-full max-w-[480px] max-h-[290px] object-cover rounded-md shadow-lg"
          />
        </div>

        {/* Text Side */}
        <div className="w-full md:w-[50%] text-sm sm:text-base leading-6 text-justify text-gray-600 md:-ml-6 tracking-tight px-1">
          <p className="mb-6 sm:mb-10">
            In finance, a loan is the lending of money by one or more individuals, organizations,
            or other entities to other individuals or organizations. The recipient (i.e., the borrower)
            incurs a debt and is usually liable to pay interest on that debt until it is repaid, in addition
            to repaying the principal amount borrowed.
          </p>

          <p>
            The document evidencing the debt—such as a promissory note—will normally specify, among other
            things, the principal amount borrowed, the interest rate charged by the lender, and the repayment date.
            A loan involves reallocating the subject asset(s) over time between the lender and the borrower.
            The interest provides an incentive for the lender to engage in the loan. In a legal loan, each
            obligation and restriction is enforced by contract, which may also impose additional conditions
            on the borrower, known as loan covenants.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutLoanPortal;
