// src/App.js
import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './Pages/Hero';
import OurservicesPage from './Pages/OurservicesPage';
import AboutusPage from './Pages/AboutusPage';
import LoanProcess from './Pages/LoanProcess';
import LoanApplyForm from './Pages/LoanApplyForm';
import ContactPage from './Pages/ContactPage';
import Aboutus from './Pages/Aboutus';
import PrivacyPolicyCard from './Pages/PrivacyPolicyCard';
import Services from './Pages/Services';
import CheckStatus from './Pages/CheckStatus';


const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};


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
        transition: { duration: 1.2, delay, ease: 'easeOut' }, // ✅ slower & smooth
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


function Home() {
  return (
    <>
      <ScrollFadeUp delay={0}>
        <Hero />
      </ScrollFadeUp>

      <ScrollFadeUp delay={0.2}>
        <AboutusPage />
      </ScrollFadeUp>

      <ScrollFadeUp delay={0.4}>
        <OurservicesPage />
      </ScrollFadeUp>

      <ScrollFadeUp delay={0.6}>
        <LoanApplyForm />
      </ScrollFadeUp>

      <ScrollFadeUp delay={0.8}>
        <LoanProcess />
      </ScrollFadeUp>
    </>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/aboutus" element={<Aboutus />} />
        <Route path="/privacy" element={<PrivacyPolicyCard />} />
        <Route path="/services" element={<Services />} />
        <Route path="/status" element={<CheckStatus />} />
        <Route path="/apply" element={<LoanApplyForm />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
