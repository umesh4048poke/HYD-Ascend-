import React from 'react';
import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

interface FooterProps {
  onNavClick: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavClick }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#FAF4F0] border-t border-[#DDD9D2] py-12 px-4 sm:px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col items-center space-y-8">
        
        {/* Top footer row: Logo, Tagline & Navigation */}
        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-6 border-b border-[#DDD9D2]/40 pb-8">
          
          {/* Logo & Slogan */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <motion.div
              onClick={() => onNavClick('home')}
              className="cursor-pointer"
              whileHover={{ scale: 1.02 }}
            >
              <img 
                src="/ascendlogotransparent.png" 
                alt="ASCEND Logo" 
                className="h-4 sm:h-5 w-auto object-contain" 
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <p className="font-sans text-[11px] text-[#6B6B6B] tracking-wider uppercase mt-1">
              One Community. Every Sport. All Sports. One Crew.
            </p>
          </div>

          {/* Quick Footer Navigation */}
          <div className="flex flex-wrap justify-center gap-6">
            <button
              onClick={() => onNavClick('about')}
              className="font-sans text-[10px] font-bold tracking-widest text-[#6B6B6B] hover:text-[#111111] transition-colors cursor-pointer"
            >
              ABOUT
            </button>
            <button
              onClick={() => onNavClick('sports')}
              className="font-sans text-[10px] font-bold tracking-widest text-[#6B6B6B] hover:text-[#111111] transition-colors cursor-pointer"
            >
              SPORTS
            </button>
            <button
              onClick={() => onNavClick('events')}
              className="font-sans text-[10px] font-bold tracking-widest text-[#6B6B6B] hover:text-[#111111] transition-colors cursor-pointer"
            >
              EVENTS
            </button>
            <button
              onClick={() => onNavClick('join')}
              className="font-sans text-[10px] font-bold tracking-widest text-[#6B6B6B] hover:text-[#111111] transition-colors cursor-pointer"
            >
              JOIN US
            </button>
          </div>

        </div>

        {/* Bottom footer row: Social handles, location, and copyright */}
        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] font-sans text-[#6B6B6B]">
          
          {/* Copyright details */}
          <div className="text-center md:text-left">
            <span>© {currentYear} ASCEND.HYD. All rights reserved.</span>
          </div>

          {/* Location / Meta details */}
          <div className="flex items-center space-x-1">
            <span>Made with</span>
            <Heart size={10} className="text-rose-600 fill-rose-600" />
            <span>by Umesh</span>
          </div>

        </div>

      </div>
    </footer>
  );
};
