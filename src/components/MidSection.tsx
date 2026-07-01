import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Clock, Users, Calendar } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { fetchEvents, GSheetEvent } from '../utils/googleSheets';

// Configurable external Google Form URL for Applications as a fallback
export const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSfwnRIL3nwT5nIjMNp-FqtVUB0DIytlkYYwToPe2crdaBLK9A/viewform?usp=sharing&ouid=106722312628905467014';

export const MidSection: React.FC = () => {
  const [events, setEvents] = useState<GSheetEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function loadEvents() {
      try {
        setError(false);
        const data = await fetchEvents();
        setEvents(data);
      } catch (err) {
        console.error('Failed to load events:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    loadEvents();
  }, []);

  return (
    <section id="events" className="bg-[#FAF4F0] py-14 sm:py-20 px-4 sm:px-6 md:px-12 lg:px-20 border-b border-[#DDD9D2]">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Header */}
        <div className="flex items-center space-x-2">
          <span className="h-[1.5px] w-6 bg-[#111111]"></span>
          <span className="font-sans text-[11px] font-bold tracking-[0.25em] text-[#111111] uppercase">UPCOMING EVENTS</span>
        </div>

        {loading ? (
          /* Elegant loading state */
          <div className="flex flex-col items-center justify-center py-16 border border-[#DDD9D2] rounded-3xl bg-[#FAF4F0]/40">
            <div className="h-5 w-5 border-2 border-stone-800 border-t-transparent rounded-full animate-spin mb-3"></div>
            <span className="font-sans text-[10px] tracking-widest text-[#6B6B6B] uppercase font-bold">LOADING EVENTS...</span>
          </div>
        ) : error ? (
          /* Elegant error state */
          <div className="flex flex-col items-center justify-center py-20 border border-[#DDD9D2] rounded-3xl bg-[#FAF4F0]/30 text-center px-4">
            <p className="font-sans text-sm font-medium text-[#111111] tracking-wide uppercase">
              Unable to load content. Please try again later.
            </p>
          </div>
        ) : events.length > 0 ? (
          /* Ticket style event cards loaded dynamically from Google Sheets */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
            {events.map((ev) => (
              <motion.div
                key={ev.id}
                whileHover={{ 
                  y: -5,
                  borderColor: '#111111',
                  transition: { duration: 0.2, ease: 'easeOut' }
                }}
                whileTap={{ scale: 0.98 }}
                className="bg-[#FAF4F0] border border-[#DDD9D2] rounded-3xl p-5 sm:p-6 flex flex-col justify-between hover:shadow-[0_12px_30px_rgba(17,17,17,0.03)] transition-[box-shadow,border-color] duration-200 ease-out min-h-[240px] relative overflow-hidden group transform-gpu backface-hidden"
              >
                {/* Decorative Ticket Side Cutouts */}
                <div className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-3 h-6 bg-[#FAF4F0] border-r border-[#DDD9D2] rounded-r-full"></div>
                <div className="absolute -right-1.5 top-1/2 -translate-y-1/2 w-3 h-6 bg-[#FAF4F0] border-l border-[#DDD9D2] rounded-l-full"></div>

                <div>
                  {/* Category Label */}
                  <span className="text-[9px] font-mono tracking-[0.2em] text-stone-400 block mb-2 uppercase">
                    {ev.category}
                  </span>
                  {/* Event Title */}
                  <h4 className="font-sans font-bold text-sm tracking-tight text-[#111111] uppercase mb-4 line-clamp-2">
                    {ev.title}
                  </h4>
                </div>

                <div className="space-y-4">
                  {/* Metadata details */}
                  <div className="space-y-2 text-[11px] font-sans text-[#6B6B6B] tracking-wide uppercase">
                    {ev.date && (
                      <div className="flex items-center space-x-2">
                        <Calendar size={12} className="text-stone-500" />
                        <span>{ev.date}</span>
                      </div>
                    )}
                    {ev.time && (
                      <div className="flex items-center space-x-2">
                        <Clock size={12} className="text-stone-500" />
                        <span>{ev.time}</span>
                      </div>
                    )}
                    {ev.slotsTotal > 0 && (
                      <div className="flex items-center space-x-2">
                        <Users size={12} className="text-stone-500" />
                        <span>
                          {ev.slotsTotal - ev.slotsRegistered > 0 
                            ? `${ev.slotsTotal - ev.slotsRegistered} / ${ev.slotsTotal} SLOTS REMAINING`
                            : 'EVENT FULL'}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Registration CTA button */}
                  <MagneticButton
                    href={ev.registrationUrl || GOOGLE_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-[#111111] text-[#FAF4F0] py-3 rounded-xl font-sans text-[10px] font-bold tracking-[0.15em] hover:bg-stone-850 transition-colors uppercase cursor-pointer"
                  >
                    {ev.buttonText || 'APPLY NOW'}
                  </MagneticButton>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          /* Requested elegant empty state when no events exist */
          <div className="flex flex-col items-center justify-center py-20 border border-[#DDD9D2] rounded-3xl bg-[#FAF4F0]/30 text-center px-4">
            <Calendar size={24} className="text-stone-400 mb-4 stroke-[1.5]" />
            <p className="font-sans text-sm font-medium text-[#111111] tracking-wide uppercase">
              No upcoming events yet.
            </p>
          </div>
        )}

      </div>
    </section>
  );
};
