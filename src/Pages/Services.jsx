import React from 'react';
import { motion } from 'framer-motion';

const loanData = [
    {
        title: 'Personal Loan',
        image: 'https://www.dhani-finance.com/images/loan_icon/a1.png',
        description: `Personal loan that does not require any collateral or security and can be obtained with minimal documentation. Just like most loans, however, it must be repaid in monthly instalments.You can use it to fund any expense including education, a wedding, a trip, home renovation, medical expenses, and even to buy a gadget. You can even use the money to help out with the day-to-day expenses in case of a cash flow crunch. Personal Loan to pre-approved customers in just 10 seconds. For others, it usually takes about 4 hours. You can get a re-payment tenure that suits your needs. And then you have to make the payments in equated monthly instalments or EMI. This instalment amount is calculated using the loan amount, the payment tenure, and the interest rate:`,
    },
    {
        title: 'Business Loan',
        image: 'https://www.dhani-finance.com/images/loan_icon/a2.jpg',
        description: `Many businesses start off in a small way. An individual running a small eatery may open another one in a few years, and over the course of time be the owner of a large chain of restaurants. Of course, there’s a limit to how much you can expand by using your own funds. If you want to grow a business fast, you will have no choice but to look elsewhere for funds. Business Loan is a product created by banks specifically to meet the needs of businesspeople. In the past few years, banks have made it much easier for businesspeople to avail of such loans. So let’s look at Business Loan benefits, and how they can make your life so much easier.`,
    },
    {
        title: 'Education Loan',
        image: 'https://www.dhani-finance.com/images/loan_icon/a3.jpg',
        description: `Quality Education is of prime importance to any individual and students go the extra mile to achieve that. However, the cost of education is on the rise these days and opting for an education loan seems to be the single best solution.Education loan is a loan that students apply for in order to complete their educational requirements.`,
    },
    {
        title: 'Home Loan',
        image: 'https://www.dhani-finance.com/images/loan_icon/a4.jpg',
        description: `A home loan is an amount of money that an individual borrows from a bank or money lending company at a certain rate of interest to be paid with the EMI every month. The property is taken as a security by the money lending company for the Home Loan. You generally take a home loan for either buying a house/flat or a plot of land for construction of a house, or renovation, extension and repairs to your existing house.`,
    },
    {
        title: 'Car Loan',
        image: 'https://www.dhani-finance.com/images/loan_icon/a5.jpg',
        description: `A car loan (also known as an automobile loan, or auto loan) is a sum of money a consumer borrows in order to purchase a car. Generally speaking a loan is an amount of money that is lent to an individual, a business, or another entity. The party that lends the money is known as the lender, while the party borrowing the money is called the borrower. When taking out a loan a borrower agrees to pay back the full loan amount, as well as any interest (a percentage of the loan amount, usually calculated on an annual basis), by a certain date, typically by making monthly payments.`,
    },
    {
        title: 'Agriculture Loan',
        image: 'https://www.dhani-finance.com/images/loan_icon/a6.jpg',
        description: `An agriculture loan is an overdraft facility which could be used to meet the cost of farming, cultivation and working capital activities for agri-business and associated activities. This loan could also be used for buying cattle, purchase of equipment for farming and irrigation and other agricultural requirements. Agriculture loans are generally low interest loans that farmers can avail to run their farming business more efficiently.`,
    },
];

const Services = () => {
    return (
        <div className="bg-white">
            {/* Header */}
            <div
                className="relative flex flex-col items-center justify-center px-4 py-24 text-center text-white"
                style={{
                    backgroundImage:
                        'url("https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?auto=format&fit=crop&w=1650&q=80")',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            >
                <div className="absolute inset-0 bg-black opacity-50"></div>

                <motion.h1
                    variants={{
                        hidden: { opacity: 0, y: -40 },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut', delay: 0.2 } },
                    }}
                    initial="hidden"
                    animate="visible"
                    className="z-10 font-serif text-4xl font-bold text-white drop-shadow-lg md:text-5xl"
                >
                    Our Services
                </motion.h1>

                <motion.p
                    variants={{
                        hidden: { opacity: 0, y: -30 },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut', delay: 0.2 } },
                    }}
                    initial="hidden"
                    animate="visible"
                    className="z-10 mt-3 text-base font-thin text-white drop-shadow-md"
                >
                    Choose flexible loan options designed for your personal, business, and financial needs.
                </motion.p>
            </div>

            {/* Loan Cards */}
            <div className="max-w-6xl px-4 py-10 mx-auto text-gray-800 bg-white">
                <div className="space-y-20">
                    {loanData.map((loan, index) => {
                        const isReversed = index % 2 !== 0;
                        return (
                            <div
                                key={index}
                                className={`flex flex-col md:flex-row ${isReversed ? 'md:flex-row-reverse' : ''
                                    } items-center gap-6`}
                            >
                                {/* Motion Image */}
                                <motion.img
                                    initial={{ opacity: 0, x: isReversed ? 100 : -100 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.6, ease: 'easeOut' }}
                                    viewport={{ once: true }}
                                    src={loan.image}
                                    alt={loan.title}
                                    className="object-cover w-full max-w-xs rounded shadow-md md:w-1/4"
                                />

                                {/* Motion Text */}
                                <motion.div
                                    initial={{ opacity: 0, x: isReversed ? -100 : 100 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.6, ease: 'easeOut' }}
                                    viewport={{ once: true }}
                                    className="space-y-3 md:w-3/4"
                                >
                                    <h2 className="text-2xl font-semibold">{loan.title}</h2>
                                    <p className="text-base text-justify text-gray-500 whitespace-pre-line">
                                        {loan.description}
                                    </p>
                                </motion.div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default Services;
