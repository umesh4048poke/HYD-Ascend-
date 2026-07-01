import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Sports } from './components/Sports';
import { MidSection } from './components/MidSection';
import { GalleryAnnouncements } from './components/GalleryAnnouncements';
import { Join } from './components/Join';
import { SponsorsContact } from './components/SponsorsContact';
import { Footer } from './components/Footer';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronUp } from 'lucide-react';

export default function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Fade in after scrolling past 400px (past the hero section)
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#FAF4F0] min-h-screen flex flex-col selection:bg-[#111111] selection:text-[#FAF4F0] overflow-x-hidden">
      {/* Premium Navigation Header */}
      <Navbar onNavClick={scrollToSection} />

      {/* Main Frame Sections */}
      <main className="flex-grow">
        {/* 1. Home Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <Hero
            onLearnMoreClick={() => scrollToSection('about')}
            onApplyClick={() => scrollToSection('join')}
          />
        </motion.div>

        {/* 2. About Us */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <About />
        </motion.div>

        {/* 3. Sports We Offer Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <Sports />
        </motion.div>

        {/* 4. Upcoming Events */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <MidSection />
        </motion.div>

        {/* 5. Announcements Feed */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <GalleryAnnouncements />
        </motion.div>

        {/* 6. Join ASCEND CTA Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <Join />
        </motion.div>

        {/* 7. Horizontal Contact Channels bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <SponsorsContact />
        </motion.div>
      </main>

      {/* Footer Section */}
      <Footer onNavClick={scrollToSection} />

      {/* Back to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            key="back-to-top"
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            whileHover={{ 
              scale: 1.05, 
              borderColor: '#111111',
              boxShadow: '0 8px 24px rgba(17, 17, 17, 0.08)'
            }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-50 w-11 h-11 sm:w-12 sm:h-12 bg-white text-[#111111] border border-[#DDD9D2] rounded-full flex items-center justify-center shadow-[0_4px_12px_rgba(17,17,17,0.03)] cursor-pointer transition-colors duration-200 outline-none hover:bg-[#FAF4F0]"
            aria-label="Back to Top"
          >
            <ChevronUp size={18} className="text-[#111111] stroke-[2.5]" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
