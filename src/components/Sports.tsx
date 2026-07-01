import React from 'react';
import { motion } from 'motion/react';
import { ChibiMascot, SportType } from './ChibiMascot';

interface SportItem {
  type: SportType;
  title: string;
}

export const Sports: React.FC = () => {
  const [windowWidth, setWindowWidth] = React.useState(1200);
  const [isMounted, setIsMounted] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
    setWindowWidth(window.innerWidth);
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const mascotSize = !isMounted ? 102 : (windowWidth < 360 ? 76 : windowWidth < 485 ? 84 : 102);

  const sportsList: SportItem[] = [
    { type: 'basketball', title: 'BASKETBALL' },
    { type: 'football', title: 'FOOTBALL' },
    { type: 'cricket', title: 'CRICKET' },
    { type: 'badminton', title: 'BADMINTON' },
    { type: 'volleyball', title: 'VOLLEYBALL' },
    { type: 'table_tennis', title: 'TABLE TENNIS' },
  ];

  return (
    <section id="sports" className="bg-[#FAF4F0] py-16 md:py-20 px-6 md:px-12 border-b border-[#DDD9D2]">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="h-[1.5px] w-6 bg-[#111111]"></span>
            <span className="font-sans text-xs font-bold tracking-widest text-[#111111] uppercase">SPORTS WE OFFER</span>
          </div>
          <button className="px-5 py-2.5 rounded-full border border-[#DDD9D2] hover:bg-[#FAF4F0] text-[#111111] font-sans text-[10px] font-bold tracking-widest transition-all cursor-pointer uppercase">
            VIEW ALL
          </button>
        </div>

        {/* 6 Columns Grid - Horizontal arrangement */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 lg:gap-8">
          {sportsList.map((sport, index) => (
            <motion.div
              key={sport.type}
              whileHover={{ y: -5 }}
              className="bg-[#FAF4F0] border border-[#DDD9D2] rounded-3xl p-3.5 sm:p-5 flex flex-col items-center text-center justify-between hover:shadow-sm transition-all duration-300 min-h-[140px] sm:min-h-[170px]"
            >
              {/* Mascot container with custom hover tooltip and staggered float animation */}
              <div className="flex-grow flex items-center justify-center py-2 select-none relative group w-full">
                <ChibiMascot 
                  type={sport.type} 
                  size={mascotSize} 
                  className="animate-float"
                  style={{ animationDelay: `${index * 0.35}s` }}
                />
                
                {/* Elegant hover tooltip */}
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-[#111111] text-[#FAF8F4] text-[9px] font-sans font-bold tracking-widest uppercase px-2.5 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-200 pointer-events-none whitespace-nowrap shadow-md z-20 border border-[#FAF8F4]/10">
                  {sport.title}
                  {/* Tooltip Arrow */}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-[#111111]"></div>
                </div>
              </div>
              
              {/* Title */}
              <span className="font-display text-[10px] font-bold tracking-widest text-[#111111] uppercase mt-2">
                {sport.title}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Footer info strip */}
        <div className="pt-6 border-t border-[#DDD9D2]/40 text-center flex flex-col sm:flex-row items-center justify-center gap-2 text-stone-400">
          <span className="font-sans text-[11px] uppercase tracking-wider">
            More sports coming soon!
          </span>
          <span className="hidden sm:inline">•</span>
          <span className="text-[11px] font-mono">
            [ SWIMMING • ATHLETICS • TENNIS ]
          </span>
        </div>

      </div>
    </section>
  );
};
