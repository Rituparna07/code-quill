// src/Pages/Hero.jsx
import React from 'react';
import { motion } from 'framer-motion';
 // ✅ Now actually used below

const Hero = () => {
    return (
        <div className="min-h-screen bg-white">
            <div className="relative px-4 py-16 overflow-hidden text-center text-white bg-white">
                {/* Background Image */}
                <img
                    src="https://images.pexels.com/photos/2606383/pexels-photo-2606383.jpeg"
                    alt="Background"
                    className="absolute inset-0 object-cover w-full h-full opacity-50"
                />
                <div className="absolute inset-0 bg-blue-900 bg-opacity-80"></div>

                {/* Text */}
                <div className="relative z-10 max-w-3xl mx-auto h-[200px]">
                    <motion.p
                        className="font-serif text-sm leading-normal tracking-normal text-right md:text-base"
                        initial={{ x: 200, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 2, delay: 1.5 }}
                    >
                        At Dhani, we're dedicated to making a meaningful impact. Our business lines span capital markets, financial services, real estate, and more, aiming to create positive change in every community we reach.
                    </motion.p>

                    <motion.h2
                        className="max-w-2xl mx-auto mt-20 font-serif text-xl font-semibold text-center uppercase md:text-3xl"
                        initial={{ y: 50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 1.8, delay: 1.8 }}
                    >
                        Our Upcoming Real Estate Projects
                    </motion.h2>
                </div>
            </div>

            {/* Card Section */}
            <div className="px-1 mt-18">
                <div className="flex flex-col items-center md:flex-row md:justify-center gap-x-16">
                    {/* Gurugram Card */}
                    <motion.div
                        className="relative w-full md:w-[36%] -mt-10"
                        initial={{ x: -100, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 1.5, delay: 2.2 }}
                    >
                        {/* Bubble Tail on RIGHT of image box */}
                        <div className="absolute z-30 w-5 h-5 transform rotate-45 bg-white rounded-sm shadow -top-2 right-4"></div>

                        <div className="relative overflow-hidden bg-white shadow-lg rounded-xl">
                            <img
                                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
                                alt="Gurugram"
                                className="object-cover w-full h-48 rounded-t-xl"
                            />
                            <div className="absolute inset-0 z-10 bg-white bg-opacity-30 rounded-xl"></div>
                            <div className="absolute inset-0 z-20 flex items-center justify-center">
                                <div className="px-6 py-3 text-xl font-semibold bg-white shadow rounded-xl">
                                    • Gurugram
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Mumbai Card */}
                    <motion.div
                        className="relative w-full md:w-[36%] -mt-10"
                        initial={{ x: 100, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 1.5, delay: 2.4 }}
                    >
                        {/* Bubble Tail on LEFT of image box */}
                        <div className="absolute z-30 w-5 h-5 transform rotate-45 bg-white rounded-sm shadow -top-2 left-4"></div>

                        <div className="relative overflow-hidden bg-white shadow-lg rounded-xl">
                            <img
                                src="https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80"
                                alt="Mumbai"
                                className="object-cover w-full h-48 rounded-t-xl"
                            />
                            <div className="absolute inset-0 z-10 bg-white bg-opacity-30 rounded-xl"></div>
                            <div className="absolute inset-0 z-20 flex items-center justify-center">
                                <div className="px-6 py-3 text-xl font-semibold bg-white shadow rounded-xl">
                                    • Mumbai
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
