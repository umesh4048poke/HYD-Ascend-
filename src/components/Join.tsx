import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { GOOGLE_FORM_URL } from './MidSection';

export const Join: React.FC = () => {
  return (
    <section id="join" className="bg-[#FAF4F0] py-14 sm:py-20 px-4 sm:px-6 md:px-12 lg:px-20 border-b border-[#DDD9D2]">
      <div className="max-w-7xl mx-auto">
        <div className="bg-[#111111] text-[#FAF4F0] rounded-[32px] p-6 sm:p-12 md:p-16 lg:p-20 text-center space-y-8 relative overflow-hidden shadow-sm">
          
          {/* Subtle top decoration ornament */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 h-1 w-24 bg-[#FAF4F0]/20 rounded-b-full"></div>

          <div className="max-w-xl mx-auto space-y-4">
            {/* Card Label */}
            <span className="font-sans text-[10px] font-bold tracking-[0.3em] text-[#FAF4F0]/60 uppercase block">
              MEMBERSHIP ADMISSIONS
            </span>

            {/* Heading */}
            <h3 className="font-sans font-black text-2xl sm:text-3xl md:text-4xl tracking-tight uppercase text-[#FAF4F0]">
              JOIN ASCEND
            </h3>

            {/* Description */}
            <p className="font-sans text-xs sm:text-sm md:text-base text-[#FAF4F0]/70 font-light tracking-wide leading-relaxed">
              Ready to join Hyderabad's fastest growing sports community? Apply to play, compete, meet great people, and be part of the crew.
            </p>
          </div>

          {/* Premium CTA Button */}
          <div className="flex justify-center pt-2">
            <MagneticButton
              href={GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#FAF4F0] text-[#111111] hover:bg-stone-200 px-10 py-4 rounded-full font-sans text-xs font-bold tracking-[0.2em] transition-all uppercase inline-flex items-center space-x-2 shadow-sm cursor-pointer"
            >
              <span>APPLY NOW</span>
              <ArrowUpRight size={14} className="stroke-[2.5]" />
            </MagneticButton>
          </div>

          <span className="block font-sans text-[9px] text-[#FAF4F0]/40 tracking-widest uppercase">
            REVIEWS PROCESSED ON A ROLLING BASIS
          </span>
        </div>
      </div>
    </section>
  );
};
