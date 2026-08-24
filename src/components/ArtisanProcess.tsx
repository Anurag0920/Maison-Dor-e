import React, { useState } from 'react';
import { PROCESS_STEPS } from '../data/mockData';
import { Sparkles, Check, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export const ArtisanProcess: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  return (
    <section id="process" className="py-24 sm:py-32 bg-[#211710] text-[#FAF7F2] relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#D4A373]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#8B5A2B]/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#352317] border border-[#D4A373]/30 text-[#E5D2C0] text-xs uppercase tracking-[0.2em] font-semibold mb-3"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D4A373]" />
            <span>The Four Pillars of Craft</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-serif-luxury font-medium text-[#FAF7F2]"
          >
            Our Artisan Process
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-sm sm:text-base text-[#D4C3B3] font-light mt-3"
          >
            From the fertile soils of highland farms to our stone hearth ovens at dawn—precision, patience, and reverence define every step.
          </motion.p>
        </div>

        {/* 4 Process Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              onClick={() => setActiveStepIndex(idx)}
              className={`p-6 rounded-3xl transition-all duration-300 flex flex-col justify-between cursor-pointer border ${
                activeStepIndex === idx
                  ? 'bg-[#2E2018] border-[#D4A373] shadow-2xl shadow-[#D4A373]/10 scale-[1.02]'
                  : 'bg-[#281C14]/70 border-[#3D2C20] hover:border-[#D4A373]/50 hover:bg-[#2E2018]'
              }`}
            >
              <div>
                {/* Step Number & Subtitle */}
                <div className="flex items-baseline justify-between mb-4">
                  <span className="text-3xl sm:text-4xl font-serif-luxury font-bold text-[#D4A373]">
                    {step.number}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#A69382] font-semibold">
                    Stage {idx + 1}
                  </span>
                </div>

                {/* Step Image */}
                <div className="relative h-40 rounded-2xl overflow-hidden mb-5 bg-[#1C120B]">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3">
                    <span className="text-xs font-serif-luxury italic text-[#FAF7F2]">
                      {step.subtitle}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-serif-luxury font-semibold text-[#FAF7F2] mb-2">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-[#C4B2A3] font-light leading-relaxed mb-4">
                  {step.description}
                </p>
              </div>

              {/* Highlight Badge */}
              <div className="pt-3 border-t border-[#3D2B1E] flex items-center gap-2 text-[11px] text-[#E0C8B3]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4A373] shrink-0" />
                <span className="font-light italic">{step.highlight}</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
