import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Bell, Image as ImageIcon, ChevronRight } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { fetchAnnouncements, GSheetAnnouncement } from '../utils/googleSheets';

// ============================================================================
// REUSABLE COMPONENTS (Preserved in the codebase for future updates, not active on page)
// ============================================================================

export const Gallery: React.FC = () => {
  const galleryImages = [
    {
      url: 'https://images.unsplash.com/photo-1544698310-74ea9d1c8258?q=80&w=250&auto=format&fit=crop',
      alt: 'Basketball shoot',
    },
    {
      url: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=250&auto=format&fit=crop',
      alt: 'Soccer dribble',
    },
    {
      url: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=250&auto=format&fit=crop',
      alt: 'Cricket shot',
    },
    {
      url: 'https://images.unsplash.com/photo-1593787406536-3676a152d9cb?q=80&w=250&auto=format&fit=crop',
      alt: 'Volleyball set',
    },
    {
      url: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=250&auto=format&fit=crop',
      alt: 'Badminton smash',
    },
    {
      url: 'https://images.unsplash.com/photo-1534067783941-51c9c23ecefd?q=80&w=250&auto=format&fit=crop',
      alt: 'Running track',
    },
  ];

  return (
    <div id="gallery" className="space-y-4">
      <div className="flex items-center space-x-2 mb-4">
        <span className="h-[1.5px] w-6 bg-[#111111]"></span>
        <span className="font-sans text-xs font-bold tracking-widest text-[#111111] uppercase">GALLERY</span>
      </div>
      <div className="grid grid-cols-2 gap-3 mb-6">
        {galleryImages.map((img, idx) => (
          <div
            key={idx}
            className="h-28 rounded-2xl overflow-hidden border border-[#DDD9D2] relative cursor-pointer grayscale hover:grayscale-0 transition-all duration-300"
          >
            <img
              src={img.url}
              alt={img.alt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
      <motion.button
        whileTap={{ scale: 0.98 }}
        className="w-full bg-[#FAF4F0] border border-[#DDD9D2] text-[#111111] font-sans text-[10px] font-bold tracking-widest py-3 rounded-full transition-all flex items-center justify-center space-x-1.5 cursor-pointer uppercase"
      >
        <span>VIEW ALL GALLERY</span>
        <ChevronRight size={12} />
      </motion.button>
    </div>
  );
};

export const Sponsors: React.FC = () => {
  const sponsors = [
    { name: 'YOUR LOGO', subtitle: 'PARTNERSHIP' },
    { name: 'SPORTS FUEL', subtitle: 'NUTRITION' },
    { name: 'VICTORY', subtitle: 'ATHLETICS' },
    { name: 'PLAYERS GRID', subtitle: 'RECRUITS' },
    { name: 'FITNESS HUB', subtitle: 'STRENGTH' },
  ];

  return (
    <div className="bg-[#FAF4F0] border border-[#DDD9D2] rounded-3xl p-6 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center space-x-2 mb-6 pb-2 border-b border-[#DDD9D2]/40">
          <span className="font-display font-bold text-xs tracking-widest text-[#111111] uppercase">
            PARTNERS & SPONSORS
          </span>
        </div>
        <div className="grid grid-cols-1 gap-2.5">
          {sponsors.map((sp) => (
            <div
              key={sp.name}
              className="flex items-center justify-between border border-[#DDD9D2]/60 rounded-xl px-4 py-2.5 bg-[#FAF4F0]/50"
            >
              <span className="font-display font-extrabold text-[11px] text-[#111111] tracking-widest uppercase">
                {sp.name}
              </span>
              <span className="text-[7px] font-mono tracking-widest text-stone-400 uppercase">
                {sp.subtitle}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-[#DDD9D2]/40 pt-4 mt-4">
        <MagneticButton className="w-full bg-[#111111] text-[#FAF4F0] font-sans text-[10px] font-bold tracking-widest py-3 rounded-full hover:bg-stone-800 transition-colors uppercase">
          BECOME A PARTNER
        </MagneticButton>
      </div>
    </div>
  );
};

// ============================================================================
// ACTIVE VIEW (Renders only Announcements in Launch Version)
// ============================================================================

export const GalleryAnnouncements: React.FC = () => {
  const [announcements, setAnnouncements] = useState<GSheetAnnouncement[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function loadAnnouncements() {
      try {
        setError(false);
        const data = await fetchAnnouncements();
        setAnnouncements(data);
      } catch (err) {
        console.error('Failed to load announcements:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    loadAnnouncements();
  }, []);

  return (
    <section id="announcements" className="bg-[#FAF4F0] py-14 sm:py-20 px-4 sm:px-6 md:px-12 lg:px-20 border-b border-[#DDD9D2]">
      <div className="max-w-3xl mx-auto space-y-10">
        
        {/* Header */}
        <div className="flex items-center space-x-2">
          <span className="h-[1.5px] w-6 bg-[#111111]"></span>
          <span className="font-sans text-[11px] font-bold tracking-[0.25em] text-[#111111] uppercase">ANNOUNCEMENTS</span>
        </div>

        {loading ? (
          /* Dynamic loading indicator */
          <div className="flex flex-col items-center justify-center py-16 border border-[#DDD9D2] rounded-3xl bg-[#FAF4F0]/40 text-center">
            <div className="h-5 w-5 border-2 border-stone-800 border-t-transparent rounded-full animate-spin mb-3"></div>
            <span className="font-sans text-[10px] tracking-widest text-[#6B6B6B] uppercase font-bold">LOADING ANNOUNCEMENTS...</span>
          </div>
        ) : error ? (
          /* Elegant error state */
          <div className="flex flex-col items-center justify-center py-16 border border-[#DDD9D2] rounded-3xl bg-[#FAF4F0]/30 text-center px-4">
            <p className="font-sans text-xs font-medium text-[#111111] tracking-wide uppercase">
              Unable to load content. Please try again later.
            </p>
          </div>
        ) : announcements.length > 0 ? (
          /* Editorial aesthetic announcements feed loaded dynamically from Google Sheet */
          <div className="space-y-4">
            {announcements.map((ann) => (
              <motion.div
                key={ann.id}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.99 }}
                className="bg-[#FAF4F0] border border-[#DDD9D2] hover:border-stone-400 rounded-2xl p-4 sm:p-5 md:p-6 transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-[8px] font-mono font-bold px-2 py-0.5 rounded bg-stone-200/60 text-[#111111] border border-[#DDD9D2]/40 uppercase tracking-widest">
                      {ann.tag}
                    </span>
                    <span className="text-[10px] font-sans tracking-wide text-stone-400 font-medium">
                      {ann.date}
                    </span>
                  </div>
                  <h5 className="font-sans text-xs sm:text-sm font-bold text-[#111111] leading-relaxed uppercase tracking-wide">
                    {ann.title}
                  </h5>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          /* Beautiful placeholder empty state */
          <div className="flex flex-col items-center justify-center py-16 border border-[#DDD9D2] rounded-3xl bg-[#FAF4F0]/30 text-center px-4">
            <Bell size={24} className="text-stone-400 mb-4 stroke-[1.5]" />
            <p className="font-sans text-xs font-medium text-[#111111] tracking-wide uppercase">
              No announcements yet.
            </p>
          </div>
        )}

      </div>
    </section>
  );
};
