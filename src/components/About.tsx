import React from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';

export const About: React.FC = () => {
  const features = [
    {
      mascotSrc: '/ascsports.png',
      title: 'Play More',
      description: 'Weekly games, tournaments, and open sessions across multiple sports.',
    },
    {
      mascotSrc: '/ascfriends.png',
      title: 'Meet Your Crew',
      description: 'Join people who actually enjoy showing up, competing, and hanging out after the game.',
    },
    {
      mascotSrc: '/ascvictory.png',
      title: 'Compete When You Want',
      description: 'Friendly matches, seasonal leagues, MVP challenges, and community events.',
    },
  ];

  const benefits = [
    'Multiple Sports',
    'Beginner Friendly',
    'Community Events',
    'New Friends',
    'Hyderabad Based',
    'Competitive If You Want',
  ];

  // Elegant, ultra-fine paper grain texture overlay (5.5% opacity noise filter)
  const paperGrainStyle: React.CSSProperties = {
    backgroundColor: '#FAF4F0',
  };

  return (
    <section 
      id="about" 
      style={paperGrainStyle}
      className="relative bg-[#FAF4F0] py-14 sm:py-20 md:py-24 lg:py-28 px-4 sm:px-6 md:px-12 lg:px-20 border-b border-[#DDD9D2] overflow-hidden"
    >
      {/* Self-contained CSS for the premium pseudo-element paper grain texture */}
      <style>{`
        #about::before {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          opacity: 0.055; /* 5.5% intensity premium paper grain */
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180' viewBox='0 0 180 180'%3E%3Cfilter id='paperNoise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23paperNoise)'/%3E%3C/svg%3E");
        }
        
        .experience-mascot {
          height: 110px;
          top: -28px;
        }
        .experience-mascot.mascot-friends {
          height: 130px;
          top: -47px;
        }
        @media (min-width: 480px) {
          .experience-mascot {
            height: 135px;
            top: -34px;
          }
          .experience-mascot.mascot-friends {
            height: 158px;
            top: -57px;
          }
        }
      `}</style>

      <div className="max-w-6xl mx-auto space-y-12 sm:space-y-16 md:space-y-20 relative z-10">
        
        {/* ================= HEADER INTRO ================= */}
        <div className="text-center space-y-6 max-w-4xl mx-auto">
          {/* Tag styling matching Sports header exactly */}
          <div className="flex items-center justify-center space-x-2">
            <span className="h-[1.5px] w-6 bg-[#111111]"></span>
            <span className="font-sans text-xs font-bold tracking-widest text-[#111111]">About Ascend</span>
            <span className="h-[1.5px] w-6 bg-[#111111]"></span>
          </div>
          
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-[#111111] font-bold tracking-tight leading-relaxed max-w-3xl mx-auto">
            A Premium Sports Community for People who love to Compete, Improve, and make Friends through Sport.
          </h2>

          <p className="font-sans text-xs sm:text-[13px] md:text-sm text-[#6B6B6B] tracking-wide leading-relaxed max-w-2xl mx-auto font-normal">
            ASCEND.HYD is a community built for people who love playing sports and meeting new people. We bring together players of all skill levels through multiple sports, community events, tournaments, and weekend games across Hyderabad. Whether you're here to compete, stay active, or simply make new friends, there's a place for you at ASCEND.
          </p>
        </div>

        {/* ================= 3 CORE EXPERIENCE CARDS ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-8 pt-6">
          {features.map((feat, idx) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ 
                y: -5,
                borderColor: '#111111',
                zIndex: 20,
                transition: { duration: 0.2, ease: 'easeOut' }
              }}
              className="relative z-10 bg-white border border-[#DDD9D2] rounded-3xl px-8 pb-8 pt-28 md:px-10 md:pb-10 md:pt-32 flex flex-col justify-between group hover:shadow-[0_12px_30px_rgba(17,17,17,0.03)] transition-[box-shadow,border-color] duration-200 ease-out transform-gpu backface-hidden"
            >
              {/* Mascot Layered Illustration - Subtle peek-out effect */}
              <div 
                className={`absolute left-8 md:left-10 w-auto pointer-events-none select-none z-20 experience-mascot ${feat.mascotSrc === '/ascfriends.png' ? 'mascot-friends' : ''}`}
              >
                <div className="relative h-full flex flex-col justify-end items-center transform-gpu">
                  <img
                    src={feat.mascotSrc}
                    alt={feat.title}
                    className="h-full w-auto object-contain relative z-20 transition-transform duration-200 ease-out group-hover:scale-105 filter saturate-[0.98] transform-gpu backface-hidden"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle soft ellipse ground contact shadow directly beneath feet */}
                  <div className="absolute bottom-[1px] left-1/2 -translate-x-1/2 w-[60%] h-[3px] bg-[#111111]/14 rounded-full blur-[1.5px] z-10 transition-transform duration-200 ease-out group-hover:scale-x-105" />
                </div>
              </div>

              <div className="space-y-3">
                {/* Card Title - Matching sports label styles but without aggressive uppercase */}
                <h3 className="font-display text-sm sm:text-base font-bold text-[#111111]">
                  {feat.title}
                </h3>
                {/* Description */}
                <p className="font-sans text-xs sm:text-[13px] text-[#6B6B6B] tracking-wide leading-relaxed group-hover:text-[#111111] transition-colors duration-300">
                  {feat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ================= PREMIUM EDITORIAL QUOTES ================= */}
        <div className="border-y border-[#DDD9D2]/70 py-10 text-center space-y-4 max-w-2xl mx-auto">
          <p className="font-sans text-base sm:text-lg md:text-xl text-[#111111] font-bold italic tracking-wider leading-normal">
            "Show up. Play hard. Leave with new friends."
          </p>
          <div className="flex items-center justify-center space-x-2 pt-1">
            <span className="h-[1.5px] w-4 bg-[#111111]"></span>
            <p className="font-sans text-[11px] tracking-wider text-[#6B6B6B] font-bold leading-none">
              One community. Every sport.
            </p>
            <span className="h-[1.5px] w-4 bg-[#111111]"></span>
          </div>
        </div>

        {/* ================= WHY PEOPLE JOIN GRID ================= */}
        <div className="space-y-8 max-w-4xl mx-auto pt-2">
          <div className="text-center space-y-2">
            <h4 className="font-display text-2xl sm:text-3xl md:text-[34px] font-bold tracking-tight text-[#111111] leading-none">
              Why people join Ascend
            </h4>
            <p className="font-sans text-[15px] sm:text-[16px] font-medium text-[#111111] tracking-wide">
              What makes our experience Unique.
            </p>
          </div>

          {/* Grid of benefit chips (Premium Badges) with matching border style */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {benefits.map((benefit, idx) => (
              <motion.div
                key={benefit}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ 
                  y: -5,
                  borderColor: '#111111',
                  transition: { duration: 0.2, ease: 'easeOut' }
                }}
                style={{ 
                  backgroundImage: 'url("/prcard.png")', 
                  backgroundSize: 'cover', 
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat'
                }}
                className="border border-[#DDD9D2] rounded-2xl overflow-hidden transition-[box-shadow,border-color] duration-200 ease-out cursor-default group hover:shadow-[0_12px_30px_rgba(17,17,17,0.03)] transform-gpu backface-hidden"
              >
                {/* Clean Interior Layout: Restored the simple, premium white background (bg-white/90) inside the cards */}
                <div className="flex items-center space-x-4 bg-white/90 px-6 py-5 w-full h-full transition-colors duration-300 group-hover:bg-white/80">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#111111]/5 flex items-center justify-center group-hover:bg-[#111111]/10 transition-colors duration-300">
                    <Check size={11} className="text-[#111111] stroke-[2.5]" />
                  </div>
                  <span className="font-sans text-[15px] sm:text-[16px] font-medium tracking-wide text-stone-850 group-hover:text-[#111111] transition-colors duration-300">
                    {benefit}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
