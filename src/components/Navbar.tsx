import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { GOOGLE_FORM_URL } from './MidSection';

interface NavbarProps {
  onNavClick: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavClick }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'HOME', id: 'home' },
    { label: 'ABOUT', id: 'about' },
    { label: 'SPORTS', id: 'sports' },
    { label: 'EVENTS', id: 'events' },
    { label: 'ANNOUNCEMENTS', id: 'announcements' },
    { label: 'APPLY', id: 'join' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-[#FAF4F0]/95 backdrop-blur-md border-b border-[#DDD9D2] h-[88px] flex items-center px-6 md:px-12 transition-all duration-300">
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
        
        {/* Brand Logo - command presence scale requested */}
        <motion.div
          className="cursor-pointer flex items-center justify-start"
          onClick={() => onNavClick('home')}
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
        >
          <img 
            src="/ascendlogotransparent.png" 
            alt="ASCEND Logo" 
            className="w-[100px] sm:w-[130px] lg:w-[160px] h-auto object-contain" 
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Desktop Nav Items */}
        <div className="hidden lg:flex items-center space-x-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavClick(item.id)}
              className="font-sans text-[13px] sm:text-[14px] font-bold tracking-[0.25em] text-[#6B6B6B] hover:text-[#111111] transition-colors duration-200 cursor-pointer uppercase"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Join Ascend Button (Exact height target 50px) */}
        <div className="hidden lg:block">
          <MagneticButton
            href={GOOGLE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#111111] text-[#FAF4F0] h-[50px] px-8 rounded-full font-sans text-xs font-bold tracking-[0.18em] hover:bg-stone-850 transition-colors duration-200 shadow-sm flex items-center justify-center"
          >
            JOIN ASCEND
          </MagneticButton>
        </div>

        {/* Mobile Toggle Button */}
        <div className="lg:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-[#111111] focus:outline-none p-1 cursor-pointer"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="absolute top-[88px] left-0 w-full overflow-hidden bg-[#FAF4F0] border-b border-[#DDD9D2] z-40"
          >
            <div className="flex flex-col space-y-3 py-6 px-4 sm:px-6">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setIsOpen(false);
                    onNavClick(item.id);
                  }}
                  className="font-sans text-[13px] font-bold tracking-[0.15em] text-[#6B6B6B] hover:text-[#111111] text-left py-3.5 border-b border-[#DDD9D2]/40 transition-colors cursor-pointer uppercase w-full block"
                >
                  {item.label}
                </button>
              ))}
              <MagneticButton
                href={GOOGLE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="w-full text-center bg-[#111111] text-[#FAF4F0] h-[50px] rounded-full font-sans text-xs font-bold tracking-[0.15em] mt-3 flex items-center justify-center"
              >
                JOIN ASCEND
              </MagneticButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
