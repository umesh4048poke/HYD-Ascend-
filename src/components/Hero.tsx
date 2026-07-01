import React from 'react';
import { motion } from 'motion/react';
import { MagneticButton } from './MagneticButton';
import { GOOGLE_FORM_URL } from './MidSection';

interface HeroProps {
  onLearnMoreClick: () => void;
  onApplyClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onLearnMoreClick, onApplyClick }) => {
  return (
    <section 
      id="home" 
      className="relative h-auto lg:h-[calc(100vh-88px)] min-h-0 lg:min-h-[500px] flex items-center bg-[#FAF4F0] py-12 sm:py-16 lg:py-0 px-4 sm:px-6 md:px-12 lg:px-20 border-b border-[#DDD9D2] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full h-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10 py-4">
        
        {/* Left Column - Content (approx 45% width: 5-6 cols out of 12) */}
        <div className="lg:col-span-6 flex flex-col justify-center text-left h-full max-h-full py-2">
          
          {/* Tagline - reduced top margin by 50% and brought it close to top */}
          <div className="space-y-0.5 mb-5 md:mb-6 mt-2">
            <style>{`
              .hero-tagline {
                letter-spacing: 4px;
              }
              @media (min-width: 375px) {
                .hero-tagline {
                  letter-spacing: 5.5px;
                }
              }
              @media (min-width: 414px) {
                .hero-tagline {
                  letter-spacing: 7px;
                }
              }
              @media (min-width: 640px) {
                .hero-tagline {
                  letter-spacing: 9px;
                }
              }
              @media (min-width: 768px) {
                .hero-tagline {
                  letter-spacing: 11px;
                }
              }
              
              .hero-subtitle {
                letter-spacing: 3px;
              }
              @media (min-width: 375px) {
                .hero-subtitle {
                  letter-spacing: 4.5px;
                }
              }
              @media (min-width: 414px) {
                .hero-subtitle {
                  letter-spacing: 6px;
                }
              }
              @media (min-width: 768px) {
                .hero-subtitle {
                  letter-spacing: 8px;
                }
              }
            `}</style>
            <p className="font-sans font-medium text-[8px] sm:text-[11px] text-[#6B6B6B] uppercase leading-none hero-tagline">
              BUILT IN SILENCE.
            </p>
            <p className="font-sans font-medium text-[8px] sm:text-[11px] text-[#6B6B6B] uppercase leading-none mt-1 hero-tagline">
              UNSTOPPABLE IN ACTION.
            </p>
          </div>

          {/* Main Logo Image (Visual Hero) - directly below tagline, compressed spacing */}
          <div className="mb-5 md:mb-6">
            <img 
              src="/ascendlogotransparent.png" 
              alt="ASCEND" 
              className="w-full max-w-[240px] sm:max-w-[320px] md:max-w-[390px] h-auto object-contain select-none" 
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Subtitle - compressed margin */}
          <div className="mb-6 md:mb-8">
            <p className="font-sans font-medium text-[9px] sm:text-[12px] text-[#111111] uppercase hero-subtitle">
              ALL SPORTS. ONE CREW.
            </p>
          </div>

          {/* Buttons - compressed margin, height preserved perfectly */}
          <div className="flex flex-row items-center gap-3 sm:gap-6 w-full sm:w-auto">
            <MagneticButton
              href={GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#111111] hover:bg-stone-850 text-[#FAF4F0] h-[48px] sm:h-[52px] px-4 sm:px-10 rounded-full font-sans text-[11px] sm:text-xs font-bold tracking-[0.15em] sm:tracking-[0.2em] shadow-sm uppercase flex-1 sm:flex-none min-w-0 sm:min-w-[160px] text-center flex items-center justify-center"
            >
              APPLY NOW
            </MagneticButton>
            <MagneticButton
              onClick={onLearnMoreClick}
              className="border border-[#111111] bg-white text-[#111111] hover:bg-[#FAF4F0] h-[48px] sm:h-[52px] px-4 sm:px-10 rounded-full font-sans text-[11px] sm:text-xs font-bold tracking-[0.15em] sm:tracking-[0.2em] shadow-sm uppercase flex-1 sm:flex-none min-w-0 sm:min-w-[160px] text-center flex items-center justify-center"
            >
              LEARN MORE
            </MagneticButton>
          </div>

        </div>

        {/* Right Column - Sketch Artwork (occupies 45-50% width, starts slightly above center to bottom) */}
        <div className="lg:col-span-6 relative h-[160px] min-[375px]:h-[200px] min-[414px]:h-[220px] sm:h-[320px] lg:h-[85%] flex items-end justify-end self-end lg:mb-[-40px]">
          <img 
            src="/ascendherbacktransparent.png" 
            alt="Ascend sports sketch illustration" 
            className="absolute right-[-7%] md:right-[-9%] lg:right-[-14%] bottom-0 h-full max-h-[110%] w-auto max-w-none object-contain select-none pointer-events-none" 
            style={{ opacity: 0.35 }}
            referrerPolicy="no-referrer"
          />
        </div>

      </div>

      {/* Minimal Scroll Indicator centered near the bottom of the hero section */}
      <div 
        onClick={onLearnMoreClick}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center cursor-pointer z-20"
      >
        <div className="w-[22px] h-[36px] rounded-full border border-[#111111] flex justify-center p-1 opacity-60 hover:opacity-100 transition-opacity">
          <motion.div 
            className="w-1 h-1.5 bg-[#111111] rounded-full"
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          />
        </div>
      </div>
    </section>
  );
};
