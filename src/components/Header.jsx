// src/components/Navbar.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";
import { FiPhone } from "react-icons/fi";
import "../Style/Header.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const navigate = useNavigate();

  const handleRedirect = (path) => {
    navigate(path);
    setMenuOpen(false);
    setServicesOpen(false);
    setProjectsOpen(false);
  };

  return (
    <>
      <nav className="mainNav">
        {/* Logo */}
        <div className="mainNav__logo">
          <span className="logo-code">Code</span>
          <span className="logo-quill">Quill</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden mainNav__links md:flex">
          <button className="mainNav__link" onClick={() => handleRedirect("/")}>
            HOME
          </button>
          <button
            className="mainNav__link"
            onClick={() => handleRedirect("/aboutus")}
          >
            ABOUT US
          </button>

          {/* SERVICES dropdown */}
          <div
            className="relative mainNav__link dropdown"
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              className="dropdown-toggle"
              onClick={() => setServicesOpen(!servicesOpen)}
            >
              SERVICES {servicesOpen ? "▲" : "▼"}
            </button>
            {servicesOpen && (
              <div className="dropdown-menu">
                <button
                  onClick={() => handleRedirect("/services/website-development")}
                  className="dropdown-item"
                >
                  Web Development
                </button>
                <button
                  onClick={() => handleRedirect("/services/software-development")}
                  className="dropdown-item"
                >
                   Software Development
                </button>
                <button
                  onClick={() => handleRedirect("/services/ui-ux-design")}
                  className="dropdown-item"
                >
                  UI/UX Design
                </button>
                <button
                  onClick={() => handleRedirect("/services/academic-content-writing")}
                  className="dropdown-item"
                >
                  Academic Content Writing
                </button>
                <button
                  onClick={() => handleRedirect("/services/digital-marketing")}
                  className="dropdown-item"
                >
                   Digital Marketing
                </button>
                <button
                  onClick={() => handleRedirect("/services/mobile-app-development")}
                  className="dropdown-item"
                >
                  Mobile App Development
                </button>
                <button
                  onClick={() => handleRedirect("/services/web-content-writing")}
                  className="dropdown-item"
                >
                  Web Content Writing
                </button>
                <button
                  onClick={() => handleRedirect("/services/on-job-training")}
                  className="dropdown-item"
                >
                  On Job Training
                </button>
                <button
                  onClick={() => handleRedirect("/services/ecommerce-website-services")}
                  className="dropdown-item"
                >
                  E-commerce Website Services
                </button>
              </div>
            )}
          </div>

          {/* PROJECT dropdown */}
          <div
            className="relative mainNav__link dropdown"
            onMouseLeave={() => setProjectsOpen(false)}
          >
            <button
              className="dropdown-toggle"
              onClick={() => setProjectsOpen(!projectsOpen)}
            >
              PROJECT {projectsOpen ? "▲" : "▼"}
            </button>
            {projectsOpen && (
              <div className="dropdown-menu">
                <button
                  onClick={() => handleRedirect("/projects/web-development")}
                  className="dropdown-item"
                >
                  Web Analysis
                </button>
                <button
                  onClick={() => handleRedirect("/projects/ui-ux-design")}
                  className="dropdown-item"
                >
                 Creative UI/UX System
                </button>
                <button
                  onClick={() => handleRedirect("/projects/mobile-app")}
                  className="dropdown-item"
                >
                  Fitness Lifestyle App
                </button>
                <button
                  onClick={() => handleRedirect("/projects/cyber-security")}
                  className="dropdown-item"
                >
                  Cyber Security Core
                </button>
                <button
                  onClick={() => handleRedirect("/projects/digital-marketing")}
                  className="dropdown-item"
                >
                  Marketing Analysis
                </button>
                <button
                  onClick={() => handleRedirect("/projects/keyword-research")}
                  className="dropdown-item"
                >
                  Keyword Analysis
                </button>
              </div>
            )}
          </div>

          <button
            className="mainNav__link"
            onClick={() => handleRedirect("/contact")}
          >
            CONTACT US
          </button>
        </div>

        {/* Let's Chat Button (Desktop) */}
        <div className="hidden letsChat__container md:flex">
          <a href="tel:+91 9732710040" className="letsChat__btn">
            <FiPhone className="btn-icon" />
            Let’s Chat
          </a>
        </div>

        {/* Mobile Icon */}
        <div
          className="mainNav__icon md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <HiX size={28} /> : <HiMenu size={28} />}
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="mobileMenu md:hidden">
          <button
            onClick={() => handleRedirect("/")}
            className="mobileMenu__link"
          >
            HOME
          </button>
          <button
            onClick={() => handleRedirect("/aboutus")}
            className="mobileMenu__link"
          >
            ABOUT US
          </button>

          {/* Mobile Services Dropdown */}
          <div
            className="mobileMenu__link"
            onClick={() => setServicesOpen(!servicesOpen)}
          >
            SERVICES {servicesOpen ? "▲" : "▼"}
          </div>
          {servicesOpen && (
            <div className="mobileSubMenu">
              <button
                onClick={() => handleRedirect("/services/website-development")}
                className="mobileMenu__subLink"
              >
                Web Development
              </button>
              <button
                onClick={() => handleRedirect("/services/software-development")}
                className="mobileMenu__subLink"
              >
                Software Development
              </button>
              <button
                onClick={() => handleRedirect("/services/ui-ux-design")}
                className="mobileMenu__subLink"
              >
                UI/UX Design
              </button>
              <button
                onClick={() => handleRedirect("/services/academic-content-writing")}
                className="mobileMenu__subLink"
              >
                Academic Content Writing
              </button>
              <button
                onClick={() => handleRedirect("/services/digital-marketing")}
                className="mobileMenu__subLink"
              >
                Digital Marketing
              </button>
              <button
                onClick={() => handleRedirect("/services/mobile-app-development")}
                className="mobileMenu__subLink"
              >
                Mobile App Development
              </button>
              <button
                onClick={() => handleRedirect("/services/web-content-writing")}
                className="mobileMenu__subLink"
              >
                Web Content Writing
              </button>
              <button
                onClick={() => handleRedirect("/services/on-job-training")}
                className="mobileMenu__subLink"
              >
                On Job Training
              </button>
              <button
                onClick={() => handleRedirect("/services/ecommerce-website-services")}
                className="mobileMenu__subLink"
              >
                E-commerce Website Services
              </button>
            </div>
          )}

          {/* Mobile Project Dropdown */}
          <div
            className="mobileMenu__link"
            onClick={() => setProjectsOpen(!projectsOpen)}
          >
            PROJECT {projectsOpen ? "▲" : "▼"}
          </div>
          {projectsOpen && (
            <div className="mobileSubMenu">
              <button
                onClick={() => handleRedirect("/projects/web-development")}
                className="mobileMenu__subLink"
              >
                Web Analysis
              </button>
              <button
                onClick={() => handleRedirect("/projects/ui-ux-design")}
                className="mobileMenu__subLink"
              >
                Creative UI/UX System
              </button>
              <button
                onClick={() => handleRedirect("/projects/mobile-app")}
                className="mobileMenu__subLink"
              >
                Fitness Lifestyle App
              </button>
              <button
                onClick={() => handleRedirect("/project/others")}
                className="mobileMenu__subLink"
              >
                Other Projects
              </button>
              <button
                onClick={() => handleRedirect("/projects/cyber-security")}
                className="mobileMenu__subLink"
              >
                Cyber Security Core
              </button>
              <button
                onClick={() => handleRedirect("/projects/digital-marketing")}
                className="mobileMenu__subLink"
              >
                Marketing Analysis
              </button>
              <button
                onClick={() => handleRedirect("/projects/keyword-research")}
                className="mobileMenu__subLink"
              >
                Keyword Analysis
              </button>
            </div>
          )}

          <button
            onClick={() => handleRedirect("/contact")}
            className="mobileMenu__link"
          >
            CONTACT US
          </button>

          {/* Floating Chat Button */}
          <a href="tel:+91 9732710040" className="floatingSideBtn">
            Let’s Chat 📞
          </a>
        </div>
      )}
    </>
  );
};

export default Header;
