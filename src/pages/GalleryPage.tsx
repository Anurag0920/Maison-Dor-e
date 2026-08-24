import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/mockData';
import { GalleryItem } from '../types';
import { Sparkles, Maximize2, Camera, Instagram, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Breadcrumbs } from '../components/Breadcrumbs';

interface GalleryPageProps {
  onOpenLightbox: (index: number) => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({ onOpenLightbox }) => {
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
    <div className="pt-28 pb-24 sm:pb-32 bg-[#FAF8F5] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Navigation */}
        <Breadcrumbs />

        {/* Page Hero Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EDE2D5] text-[#7A5638] text-xs uppercase tracking-[0.2em] font-semibold mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#966B43]" />
            <span>Visual Anthology</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-serif-luxury font-medium text-[#241D17] tracking-tight"
          >
            Moments in the Atelier
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-sm sm:text-base text-[#614F42] font-light max-w-2xl mx-auto mt-4 leading-relaxed"
          >
            A photographic anthology capturing daily morning lamination, calibrated single-origin extractions, the warm play of sunlight on travertine, and the quiet ritual of savoring.
          </motion.p>
        </div>

        {/* Filter Navigation Bar */}
        <div className="flex items-center justify-center gap-2 mb-12 overflow-x-auto no-scrollbar py-2">
          {filters.map((filter) => (
            <button
              key={filter}
              id={`gallery-page-filter-${filter.toLowerCase()}`}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                activeFilter === filter
                  ? 'bg-[#2E2018] text-[#FAF6F0] shadow-md shadow-[#2E2018]/15'
                  : 'bg-[#EDE2D5] text-[#614D3E] hover:bg-[#E3D4C4] hover:text-[#2E2018]'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Item Counter */}
        <div className="flex items-center justify-between mb-8 px-2">
          <span className="text-xs font-medium text-[#8C7A6B]">
            Showing <strong className="text-[#241D17]">{filteredItems.length}</strong> photographs
          </span>
          <span className="text-xs text-[#8C7A6B] italic">
            Click any photograph to view high-resolution details
          </span>
        </div>

        {/* Masonry / Bento Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence>
            {filteredItems.map((item) => {
              const originalIndex = GALLERY_ITEMS.findIndex((g) => g.id === item.id);

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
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
                    className="w-full h-full object-cover transform group-hover:scale-106 transition-transform duration-700 ease-out"
                  />
                  
                  {/* Subtle Gradient & Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />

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

        {/* Instagram Community Banner */}
        <div className="mt-20 p-8 sm:p-12 rounded-[2.5rem] bg-[#241A12] text-[#FAF7F2] border border-[#3E2B1E] text-center flex flex-col items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-[#D4A373]/20 text-[#D4A373] flex items-center justify-center mb-4">
            <Instagram className="w-6 h-6" />
          </div>

          <span className="text-xs uppercase tracking-[0.25em] text-[#D4A373] font-semibold mb-2">
            Social Journal
          </span>

          <h3 className="text-2xl sm:text-3xl font-serif-luxury font-medium text-[#FAF7F2]">
            Follow Our Morning Bakes on Instagram
          </h3>

          <p className="text-xs sm:text-sm text-[#C4B2A3] font-light max-w-md mt-2 mb-6">
            Tag <strong className="text-[#FAF7F2]">#MaisonDoreeMoments</strong> to be featured in our monthly community stories and morning photo digests.
          </p>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 rounded-full bg-[#D4A373] text-[#1E130B] hover:bg-[#E2B78C] font-semibold text-xs uppercase tracking-widest transition-colors flex items-center gap-2"
          >
            <span>Follow @maisondoree</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </div>
  );
};
