import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Mail, MapPin } from 'lucide-react';

export const SponsorsContact: React.FC = () => {
  const contactChannels = [
    {
      label: 'INSTAGRAM',
      value: '@hyd.ascend',
      icon: <Instagram size={14} />,
      link: 'https://www.instagram.com/hyd.ascend?igsh=MXh4YjI2dWdkenluNQ==',
    },
    {
      label: 'EMAIL',
      value: 'hyd.ascend@gmail.com',
      icon: <Mail size={14} />,
      link: 'mailto:hyd.ascend@gmail.com',
    },
    {
      label: 'LOCATION',
      value: 'Sainikpuri, Telangana',
      icon: <MapPin size={14} />,
      link: 'https://maps.google.com/?q=Sainikpuri,Telangana,India',
    },
  ];

  return (
    <section id="contact" className="bg-[#FAF4F0] py-12 border-b border-[#DDD9D2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Section Tag */}
          <div className="flex items-center space-x-2 flex-shrink-0">
            <span className="h-[1.5px] w-4 bg-[#111111]"></span>
            <span className="font-sans text-[11px] font-bold tracking-widest text-[#111111] uppercase">CONTACT US</span>
          </div>

          {/* Horizontal Channels */}
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12">
            {contactChannels.map((chan) => (
              <motion.a
                key={chan.label}
                href={chan.link}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -2 }}
                className="flex items-center space-x-3 text-[#6B6B6B] hover:text-[#111111] transition-colors"
              >
                <div className="text-stone-800">
                  {chan.icon}
                </div>
                <div className="text-left font-sans">
                  <span className="block text-[8px] font-bold tracking-[0.15em] text-[#6B6B6B] uppercase leading-none mb-1">
                    {chan.label}
                  </span>
                  <span className={`text-xs font-bold leading-tight tracking-wider text-[#111111] ${chan.label === 'LOCATION' ? 'uppercase' : 'normal-case'}`}>
                    {chan.value}
                  </span>
                </div>
              </motion.a>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
