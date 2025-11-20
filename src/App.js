// src/App.js
import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

import Header from './components/Header';
import Footer from './components/Footer';

import Hero from './Pages/Hero';
import Contact from './Pages/Contact';
import Services from './Pages/Services';
import Testimonial from './Pages/Testimonial';
import ServicesPage from './Pages/ServicesPage';
import Project from './Pages/Project';
import AboutPage from './Pages/AboutPage';
import ProjectPage from './Pages/ProjectPage';
import AboutUs from './Pages/AboutUs';
import LogoSection from './Pages/LogoSection';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Scroll fade animation wrapper
const ScrollFadeUp = ({ children, delay = 0 }) => {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.2,
  });

  useEffect(() => {
    if (inView) {
      controls.start({
        opacity: 1,
        y: 0,
        transition: { duration: 1.2, delay, ease: 'easeOut' },
      });
    } else {
      controls.start({
        opacity: 0,
        y: 50,
        transition: { duration: 0.6, ease: 'easeIn' },
      });
    }
  }, [inView, controls, delay]);

  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 50 }} animate={controls}>
      {children}
    </motion.div>
  );
};

// Home wrapper with scroll-to-section logic
function HomeWrapper() {
  const location = useLocation();
  const section = location.state?.section;

  useEffect(() => {
    if (section) {
      const el = document.getElementById(section);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 500);
      }
    }
  }, [section]);

  return (
    <>
      <ScrollFadeUp delay={0}>
        <section id="home"><Hero /></section>
      </ScrollFadeUp>
      <ScrollFadeUp delay={0}>
        <section id="about"><AboutUs /></section>
      </ScrollFadeUp>

      <ScrollFadeUp delay={0.2}>
        <section id="services"><Services /></section>
      </ScrollFadeUp>
      <ScrollFadeUp delay={0.2}>
        <section id="project"><Project /></section>
      </ScrollFadeUp>

      <ScrollFadeUp delay={0.2}>
        <section id="testimonial"><Testimonial /></section>
      </ScrollFadeUp>
      
      <ScrollFadeUp delay={0.2}>
        <section id="logosection"><LogoSection /></section>
      </ScrollFadeUp>

      {/* <ScrollFadeUp delay={0.4}>
        <section id="contact"><Contact /></section>
      </ScrollFadeUp> */}
    </>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<HomeWrapper />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services/:slug" element={<ServicesPage />} />
        <Route path="/services" element={<Services />} />
        <Route path="/aboutus" element={<AboutPage />} />
        <Route path="/projects/:slug" element={<ProjectPage />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
