// src/components/HeroSection.js
import React, { useEffect, useState } from "react";
import "../Style/Hero.css";

// Direct icon imports
import { FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";

const slides = [
{
  image:
    "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1534&q=80",
  preTitle: "Smart Tech Services",
  title: "A Smart Solutions Hub",
  description:
    "We specialize in delivering cutting-edge technology solutions that streamline operations, enhance user experience, and drive business growth. From custom software to smart automation, we turn ideas into scalable digital success.",
},
  {
    image:
      "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1470&q=80",
    preTitle: "Impact Through Content",
    title: "Next-Level Content Services!",
    description:
      "We create high-quality, SEO-optimized content that amplifies your brand voice and engages audiences. From blogs to web copy, our content drives results and lasting impact.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1470&q=80",
    preTitle: "Reliable Digital Specialists",
    title: "Impactful Digital Solutions",
    description:
      "We deliver data-driven marketing strategies focused on real results—boosting traffic, generating quality leads, and maximizing ROI. Our customized campaigns blend SEO, PPC, social media, and analytics to drive your brand’s digital growth.",
  },
];

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
      setResetKey((prev) => prev + 1);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const slide = slides[currentSlide];

  return (
    <div className="heroSection__main">
      <div key={resetKey} className="heroSection__content">
        <figure className="heroSection__image">
          <img src={slide.image} alt={slide.title} />
        </figure>
        <article className="heroSection__text">
          <p className="heroSection__preTitle">{slide.preTitle}</p>
          <h2 className="heroSection__title">{slide.title}</h2>
          <p className="heroSection__description">{slide.description}</p>
          <button className="heroSection__cta">Know More</button>
        </article>
      </div>

      {/* Social Icons */}
      <div className="heroSection__socialIcons">
        <a href="https://www.facebook.com/profile.php?id=61578061761030" target="_blank" rel="noreferrer" className="icon facebook">
          <FaFacebookF />
        </a>
        {/* <a href="https://twitter.com" target="_blank" rel="noreferrer" className="icon twitter">
          <FaTwitter />
        </a> */}
        <a href="https://www.linkedin.com/company/codequill-solutions/" target="_blank" rel="noreferrer" className="icon linkedin">
          <FaLinkedinIn />
        </a>
        <a href="https://www.instagram.com/codequill_/profilecard/?igsh=aWsxNWIyaGR6b3Qx" target="_blank" rel="noreferrer" className="icon instagram">
          <FaInstagram />
        </a>
      </div>
    </div>
  );
};

export default HeroSection;
