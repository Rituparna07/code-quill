import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const projects = [
  {
    title: "Web Analysis",
    category: "Web Development",
    slug: "web-development",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&auto=format&fit=crop&q=80",
  },
  {
    title: "Creative UI/UX System",
    category: "UI/UX Design",
    slug: "ui-ux-design",
    image:
      "https://images.unsplash.com/photo-1624996379697-f01d168b1a52?w=1600&auto=format&fit=crop&q=80",
  },
  {
    title: "Fitness Lifestyle App",
    category: "Mobile App",
    slug: "mobile-app",
    image:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bW9iaWxlJTIwYXBwfGVufDB8fDB8fHww&ixlib=rb-4.1.0&q=60&w=3000",
  },
  {
    title: "Cyber Security Core",
    category: "Cyber Security",
    slug: "cyber-security",
    image:
      "https://images.unsplash.com/photo-1605902711622-cfb43c4437b5?w=1600&auto=format&fit=crop&q=80",
  },
  {
    title: "Marketing Analysis",
    category: "Digital Marketing",
    slug: "digital-marketing",
    image:
      "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=1600&auto=format&fit=crop&q=80",
  },
  {
    title: "Keyword Analysis",
    category: "Keyword Research",
    slug: "keyword-research",
    image:
      "https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=1600&auto=format&fit=crop&q=80",
  },
];

const Project = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const navigate = useNavigate();

  const handleClick = (index) => {
    setActiveIndex(index);
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const visibleProjects = showAll ? projects : projects.slice(0, 3);

  return (
    <section className="py-2 bg-white">
      {/* Heading */}
      <div className="px-4 mb-10 text-center">
        <h2 className="text-2xl sm:text-[2.5rem] font-bold font-[Merriweather,serif] text-[#003366]">
          Our Project
        </h2>
        <p className="text-sm sm:text-[0.9rem] font-[Playfair_Display,serif] text-black max-w-[700px] mx-auto mt-2 md:mt-4">
          A showcase of our latest and best creations
        </p>
      </div>

      {/* Image under heading on mobile only */}
      <div className="flex justify-center py-1 md:hidden">
        <div className="relative w-[260px] h-[260px] flex items-center justify-center">
          {/* Glow Background */}
          <div className="absolute w-[240px] h-[240px] rounded-full bg-gradient-to-tr from-green-200 via-gray-100 to-[#001f3f] blur-3xl opacity-80 animate-pulse -z-20"></div>

          {/* Image */}
          <div className="overflow-hidden border-4 border-white rounded-full shadow-2xl w-[220px] h-[220px] relative mb-14">
            <img
              src={projects[activeIndex].image}
              alt={projects[activeIndex].title}
              className="object-cover w-full h-full"
            />
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-green-200 via-gray-100 to-[#001f3f] blur-2xl opacity-40"></div>
          </div>
        </div>
      </div>

      <div className="grid gap-8 px-4 mx-auto sm:gap-12 sm:px-14 max-w-7xl md:grid-cols-2 md:items-start">

        {/* List Section */}
        <div className="flex flex-col justify-center space-y-4 sm:space-y-6">
          {visibleProjects.map((project, index) => (
            <div key={index} className="pb-4 border-b border-green-300">
              <div
                onClick={() => handleClick(index)}
                className={`cursor-pointer transition hover:opacity-80 ${activeIndex === index ? "opacity-100" : "opacity-50"
                  }`}
              >
                <span className="text-xs tracking-widest text-green-600 uppercase sm:text-sm">
                  {project.category}
                </span>
                <h3 className="text-lg sm:text-2xl font-semibold text-[#001f3f]">
                  {project.title}
                </h3>
              </div>

              {expandedIndex === index && (
                <div className="mt-3">
                  <button
                    onClick={() => navigate(`/projects/${project.slug}`)}
                    className="px-4 sm:px-6 py-2 font-semibold text-white transition rounded-full bg-[#001f3f] hover:bg-green-600 text-sm sm:text-base"
                  >
                    More Info
                  </button>
                </div>
              )}
            </div>
          ))}

          <div className="flex justify-center mt-4">
            <button
              onClick={() => setShowAll(!showAll)}
              className="flex items-center justify-center w-8 h-8 text-green-600 transition border border-green-500 rounded-full sm:w-10 sm:h-10 hover:bg-green-500 hover:text-white"
            >
              {showAll ? <FaChevronUp /> : <FaChevronDown />}
            </button>
          </div>
        </div>

        {/* Desktop Image */}
        <div className="hidden md:flex md:sticky justify-center py-8 sm:py-12 md:translate-y-[40px] md:top-24">
          <div className="relative w-[430px] h-[430px] flex items-center justify-center">
            {/* Decorative Lines */}
            <div className="absolute inset-0 -z-10">
              <div className="absolute w-[125%] h-[11px] bg-green-500 rotate-45 top-[20%] left-[-12%] shadow-md"></div>
              <div className="absolute w-[125%] h-[11px] bg-[#001f3f] rotate-45 top-[40%] left-[-12%] shadow-md"></div>
              <div className="absolute w-[125%] h-[11px] bg-green-400 rotate-45 top-[60%] left-[-12%] shadow-md"></div>
              <div className="absolute w-[125%] h-[11px] bg-[#003366] rotate-45 top-[80%] left-[-12%] shadow-md"></div>
            </div>

            {/* Glow Background */}
            <div className="absolute w-[420px] h-[420px] rounded-full bg-gradient-to-tr from-green-200 via-gray-100 to-[#001f3f] blur-3xl opacity-80 animate-pulse -z-20"></div>

            {/* Image */}
            <div className="overflow-hidden border-4 border-white rounded-full shadow-2xl w-[350px] h-[350px] relative">
              <img
                src={projects[activeIndex].image}
                alt={projects[activeIndex].title}
                className="object-cover w-full h-full"
              />
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-green-200 via-gray-100 to-[#001f3f] blur-2xl opacity-40"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Project;
