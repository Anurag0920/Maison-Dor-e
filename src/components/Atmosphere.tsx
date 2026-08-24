import React, { useState } from 'react';
import { ATMOSPHERE_GALLERY } from '../data/mockData';
import { Sparkles, ArrowLeft, ArrowRight, Eye, Sun, Coffee, BookOpen, Moon } from 'lucide-react';
import { motion } from 'motion/react';

export const Atmosphere: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? ATMOSPHERE_GALLERY.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === ATMOSPHERE_GALLERY.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="atmosphere" className="py-24 sm:py-32 bg-[#FAF8F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header with Carousel Navigation */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EDE2D5] text-[#7A5638] text-xs uppercase tracking-[0.2em] font-semibold mb-3"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#966B43]" />
              <span>Architectural Sanctuary</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-3xl sm:text-5xl font-serif-luxury font-medium text-[#241D17]"
            >
              A Place to Slow Down.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-sm sm:text-base text-[#614F42] font-light max-w-xl mt-3"
            >
              Designed with raw travertine stone, French oak, natural morning daylight, and acoustic soundproofing to nurture focus, leisure, and genuine human presence.
            </motion.p>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-3">
            <button
              id="atmosphere-prev-btn"
              onClick={prevSlide}
              className="w-12 h-12 rounded-full bg-[#FCFAF7] border border-[#E0D2C2] hover:bg-[#2E2018] hover:text-[#FAF6F0] hover:border-[#2E2018] text-[#3D2D22] flex items-center justify-center transition-all shadow-sm cursor-pointer"
              aria-label="Previous space photo"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              id="atmosphere-next-btn"
              onClick={nextSlide}
              className="w-12 h-12 rounded-full bg-[#2E2018] text-[#FAF6F0] hover:bg-[#433024] flex items-center justify-center transition-all shadow-md cursor-pointer"
              aria-label="Next space photo"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Featured Atmospheric Slider / Card */}
        <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border border-[#E2D2C0] bg-[#241912] aspect-[16/10] sm:aspect-[21/10] max-h-[560px]">
          <img
            key={ATMOSPHERE_GALLERY[currentSlide].image}
            src={ATMOSPHERE_GALLERY[currentSlide].image}
            alt={ATMOSPHERE_GALLERY[currentSlide].title}
            className="w-full h-full object-cover animate-fade-in transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

          {/* Slide Metadata & Info Overlay */}
          <div className="absolute bottom-6 sm:bottom-10 left-6 sm:left-12 right-6 sm:right-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
            <div>
              <span className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-[#2E2018]/90 text-[#D4A373] border border-[#D4A373]/40 backdrop-blur-md inline-block mb-2">
                {ATMOSPHERE_GALLERY[currentSlide].tag}
              </span>
              <h3 className="text-2xl sm:text-4xl font-serif-luxury font-medium text-[#FAF7F2]">
                {ATMOSPHERE_GALLERY[currentSlide].title}
              </h3>
              <p className="text-xs sm:text-base text-[#D4C3B3] font-light max-w-xl mt-1">
                {ATMOSPHERE_GALLERY[currentSlide].description}
              </p>
            </div>

            <div className="flex items-center gap-2">
              {ATMOSPHERE_GALLERY.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    currentSlide === idx ? 'w-8 bg-[#D4A373]' : 'w-2 bg-white/40 hover:bg-white/70'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* 4 Small thumbnails preview */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
          {ATMOSPHERE_GALLERY.map((item, idx) => (
            <div
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`p-3 rounded-2xl cursor-pointer transition-all border ${
                currentSlide === idx
                  ? 'bg-[#F2E8DC] border-[#966B43] shadow-md'
                  : 'bg-[#FCFAF7] border-[#E8DCCF] hover:bg-[#F8F1E7]'
              }`}
            >
              <div className="h-20 rounded-xl overflow-hidden mb-2 bg-[#211710]">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
              </div>
              <h4 className="text-xs font-serif-luxury font-semibold text-[#2E2018] truncate">
                {item.title}
              </h4>
              <span className="text-[10px] text-[#8C7A6B] uppercase tracking-wider block mt-0.5">
                {item.tag}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
