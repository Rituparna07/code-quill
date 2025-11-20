import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";


const testimonials = [
  {
    id: 1,
    profilePic: "https://codequill.in/img/testimonial3.jpeg", // Replace with the actual uploaded image URL
    name: "Tito Bhuiyan",
    role: "Profession",
    rating: 5,
    text: (
      <>
        Lorem ipsum dolor sit amet elit. Sed efficitur quis purus ut interdum aliquam dolor eget urna. 
        Nam volutpat libero sit amet leo cursus, ac viverra eros morbi quis quam mi.
      </>
    ),
  },
  {
    id: 2,
    profilePic: "https://codequill.in/img/testimonial4.jpeg", // Replace with the actual URL
    name: "Muharrem Aydem",
    role: "Profession",
    rating: 5,
    text: (
      <>
        Lorem ipsum dolor sit amet elit. Sed efficitur quis purus ut interdum aliquam dolor eget urna. 
        Nam volutpat libero sit amet leo cursus, ac viverra eros morbi quis quam mi.
      </>
    ),
  },
  {
    id: 3,
    profilePic: "https://codequill.in/img/testimonial1.jpeg", // Replace accordingly
    name: "Sonjit Ghosh",
    role: "Profession",
    rating: 5,
    text: (
      <>
        Lorem ipsum dolor sit amet elit. Sed efficitur quis purus ut interdum aliquam dolor eget urna. 
        Nam volutpat libero sit amet leo cursus, ac viverra eros morbi quis quam mi.
      </>
    ),
  },
  {
    id: 4,
    profilePic: "https://codequill.in/img/testimonial2.jpeg", // Replace with real image URL
    name: "Charanjeet Wadhera",
    role: "Profession",
    rating: 5,
    text: (
      <>
        Lorem ipsum dolor sit amet elit. Sed efficitur quis purus ut interdum aliquam dolor eget urna. 
        Nam volutpat libero sit amet leo cursus, ac viverra eros morbi quis quam mi.
      </>
    ),
  },
];


// Star Rating Component
const StarRating = ({ rating, maxStars = 5 }) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating - fullStars >= 0.5;
  const emptyStars = maxStars - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className="flex mt-1 mb-3 space-x-1">
      {[...Array(fullStars)].map((_, i) => (
        <svg key={"full" + i} className="w-4 h-4 text-yellow-400 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.974a1 1 0 00.95.69h4.18c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.974c.3.921-.755 1.688-1.54 1.118l-3.38-2.455a1 1 0 00-1.175 0l-3.38 2.455c-.784.57-1.838-.197-1.539-1.118l1.287-3.974a1 1 0 00-.364-1.118L2.045 9.4c-.783-.57-.38-1.81.588-1.81h4.18a1 1 0 00.95-.69l1.286-3.974z" />
        </svg>
      ))}
      {hasHalfStar && (
        <svg key="half" className="w-4 h-4 text-yellow-400 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
          <defs>
            <linearGradient id="halfGrad">
              <stop offset="50%" stopColor="currentColor" />
              <stop offset="50%" stopColor="transparent" stopOpacity="1" />
            </linearGradient>
          </defs>
          <path
            fill="url(#halfGrad)"
            d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.974a1 1 0 00.95.69h4.18c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.974c.3.921-.755 1.688-1.54 1.118l-3.38-2.455a1 1 0 00-1.175 0l-3.38 2.455c-.784.57-1.838-.197-1.539-1.118l1.287-3.974a1 1 0 00-.364-1.118L2.045 9.4c-.783-.57-.38-1.81.588-1.81h4.18a1 1 0 00.95-.69l1.286-3.974z"
          />
        </svg>
      )}
      {[...Array(emptyStars)].map((_, i) => (
        <svg key={"empty" + i} className="w-4 h-4 text-gray-500 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.974a1 1 0 00.95.69h4.18c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.974c.3.921-.755 1.688-1.54 1.118l-3.38-2.455a1 1 0 00-1.175 0l-3.38 2.455c-.784.57-1.838-.197-1.539-1.118l1.287-3.974a1 1 0 00-.364-1.118L2.045 9.4c-.783-.57-.38-1.81.588-1.81h4.18a1 1 0 00.95-.69l1.286-3.974z" />
        </svg>
      ))}
    </div>
  );
};

const Testimonial = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden bg-gray-50">
      {/* Background */}
      <div
        className="hidden md:block absolute -left-[200px] top-[22%] w-[701px] h-[756px] bg-center bg-no-repeat animate-spin-slow pointer-events-none select-none"
        style={{
          backgroundImage:
            'url("http://t.commonsupport.com/adro/images/icons/ring-circle.png")',
        }}
      ></div>

      <div className="max-w-[1580px] px-4 sm:px-8 mx-auto relative z-10 py-6 sm:py-2">
        {/* Title */}
        <div className="relative mb-6 sm:mb-2">
          <span className="block text-xl font-semibold text-center text-blue-900 sm:text-2xl">
            Testimonial
          </span>
          <h2 className="text-2xl font-extrabold text-center text-gray-900 sm:text-4xl font-niramit">
            Our Client Saying!
          </h2>
        </div>

        {/* One by one animation */}
        <div className="relative h-auto min-h-[300px] sm:h-[500px] overflow-hidden flex items-center justify-center px-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={testimonials[index].id}
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -100, opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="relative w-full max-w-[95%] sm:max-w-[520px]"
            >
              <div className="absolute top-6 left-6 w-16 sm:w-56 h-16 sm:h-56 rounded-full bg-green-400 opacity-30 blur-3xl z-[-1]"></div>
              <div className="absolute w-full h-full top-2 left-2 sm:top-4 sm:left-4 bg-gradient-to-r from-green-500 via-blue-200 to-blue-600 rounded-3xl rotate-2"></div>

              <div className="relative bg-white rounded-3xl shadow-xl p-4 sm:p-8 rotate-[-2deg]">
                <motion.div
                  className="absolute flex flex-col items-center -top-8 -left-4 sm:-top-10 sm:-left-8"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <div className="relative flex flex-col items-center">
                    <img
                      src={testimonials[index].profilePic}
                      alt={testimonials[index].name}
                      className="object-cover border-2 border-white rounded-full shadow-lg w-14 h-14 sm:w-20 sm:h-20"
                    />
                    <div
                      className="w-0 h-0 border-t-6 border-l-6 border-r-6 border-l-transparent border-r-transparent border-t-white"
                      style={{ marginTop: "-2px" }}
                    ></div>
                  </div>
                </motion.div>

                <div className="absolute w-4 h-4 rotate-45 bg-white shadow-md sm:w-8 sm:h-8 -bottom-3 left-8 sm:left-12"></div>

                <h3 className="text-sm font-bold text-gray-800 sm:text-lg">{testimonials[index].name}</h3>
                <StarRating rating={testimonials[index].rating} />
                <p className="mb-2 text-xs text-gray-500 sm:text-sm">{testimonials[index].role}</p>
                <p className="text-xs leading-relaxed text-gray-700 sm:text-base">
                  {testimonials[index].text}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
                <div className="hidden sm:block absolute right-8 top-[120px] pointer-events-none select-none z-[-10]">
          <img
            src="http://t.commonsupport.com/adro/images/resource/user-thumbs.png"
            alt="User thumbs"
            className="h-auto max-w-full"
          />
        </div>
      </div>
    </section>
  );
};

export default Testimonial;