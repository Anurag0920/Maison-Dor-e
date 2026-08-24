import React from 'react';
import { Sparkles } from 'lucide-react';

export const Marquee: React.FC = () => {
  const marqueeItems = [
    'ARTISAN BAKERY',
    'SPECIALTY COFFEE',
    'FRESH EVERY MORNING',
    'HANDCRAFTED DESSERTS',
    'MADE WITH LOVE',
    '72-HOUR COLD FERMENTATION',
    'SINGLE ORIGIN ESPRESSO',
    'ORGANIC FRENCH FLOUR',
  ];

  return (
    <div className="relative w-full bg-[#241912] text-[#F3E7DA] py-4 sm:py-5 overflow-hidden border-y border-[#3E2B20] select-none">
      {/* Subtle edge fades */}
      <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[#241912] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-[#241912] to-transparent z-10 pointer-events-none" />

      <div className="animate-marquee flex items-center whitespace-nowrap">
        {/* First repetition */}
        <div className="flex items-center gap-8 sm:gap-12 shrink-0 pr-8 sm:pr-12">
          {marqueeItems.map((item, idx) => (
            <div key={`m1-${idx}`} className="flex items-center gap-8 sm:gap-12">
              <span className="text-xs sm:text-sm font-serif-luxury tracking-[0.25em] font-medium text-[#FAF5ED] uppercase hover:text-[#D4A373] transition-colors">
                {item}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4A373]/70" />
            </div>
          ))}
        </div>

        {/* Duplicate repetition for infinite loop */}
        <div className="flex items-center gap-8 sm:gap-12 shrink-0 pr-8 sm:pr-12">
          {marqueeItems.map((item, idx) => (
            <div key={`m2-${idx}`} className="flex items-center gap-8 sm:gap-12">
              <span className="text-xs sm:text-sm font-serif-luxury tracking-[0.25em] font-medium text-[#FAF5ED] uppercase hover:text-[#D4A373] transition-colors">
                {item}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4A373]/70" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
