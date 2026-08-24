import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/mockData';
import { GalleryItem } from '../types';
import { Sparkles, Maximize2, Camera } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface GalleryProps {
  onOpenLightbox: (index: number) => void;
}

export const Gallery: React.FC<GalleryProps> = ({ onOpenLightbox }) => {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Coffee' | 'Viennoiserie' | 'Pâtisserie' | 'Atmosphere'>('All');

  const filteredItems = activeFilter === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  const filters: ('All' | 'Coffee' | 'Viennoiserie' | 'Pâtisserie' | 'Atmosphere')[] = [
    'All',
    'Coffee',
    'Viennoiserie',
    'Pâtisserie',
    'Atmosphere'
  ];

  return (
    <section id="gallery" className="py-24 sm:py-32 bg-[#F6F0E7] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E8DAC9] text-[#7A5638] text-xs uppercase tracking-[0.2em] font-semibold mb-3"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#966B43]" />
            <span>Visual Anthology</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-serif-luxury font-medium text-[#241D17]"
          >
            Moments in the Atelier
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-sm sm:text-base text-[#614F42] font-light mt-3"
          >
            A visual documentation of daily morning lamination, precision extractions, and the serene play of morning light.
          </motion.p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center justify-center gap-2 mb-10 overflow-x-auto no-scrollbar py-2">
          {filters.map((filter) => (
            <button
              key={filter}
              id={`gallery-filter-${filter.toLowerCase()}`}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                activeFilter === filter
                  ? 'bg-[#2E2018] text-[#FAF6F0] shadow-md shadow-[#2E2018]/15'
                  : 'bg-[#EFE6DA] text-[#614D3E] hover:bg-[#E4D8CA] hover:text-[#2E2018]'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Masonry / Bento Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          <AnimatePresence>
            {filteredItems.map((item, idx) => {
              // Find the original index in GALLERY_ITEMS so lightbox navigates correctly
              const originalIndex = GALLERY_ITEMS.findIndex((g) => g.id === item.id);

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => onOpenLightbox(originalIndex)}
                  className={`group relative rounded-3xl overflow-hidden shadow-md cursor-pointer border border-[#E3D4C4] bg-[#241A12] ${
                    item.aspect === 'wide'
                      ? 'sm:col-span-2 aspect-[16/10]'
                      : item.aspect === 'tall'
                      ? 'aspect-[3/4]'
                      : 'aspect-square'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transform group-hover:scale-108 transition-transform duration-700 ease-out"
                  />
                  
                  {/* Subtle Gradient & Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />

                  {/* Top Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="text-[10px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-black/50 text-[#F5E6D3] border border-[#D4A373]/30 backdrop-blur-md">
                      {item.category}
                    </span>
                  </div>

                  {/* Expand Icon */}
                  <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/40 text-white/80 group-hover:text-white flex items-center justify-center backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <Maximize2 className="w-4 h-4" />
                  </div>

                  {/* Bottom Captions */}
                  <div className="absolute bottom-4 left-4 right-4 text-white transform group-hover:-translate-y-1 transition-transform duration-300">
                    <h3 className="text-base sm:text-lg font-serif-luxury font-medium text-[#FAF7F2]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#D1C2B5] font-light mt-1 line-clamp-2">
                      {item.caption}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};
