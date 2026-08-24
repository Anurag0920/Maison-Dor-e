import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Heart } from 'lucide-react';

interface FinalCTAProps {
  onVisitClick: () => void;
  onExploreMenu: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onVisitClick, onExploreMenu }) => {
  return (
    <section className="relative py-28 sm:py-36 bg-[#160E08] text-[#FAF7F2] overflow-hidden flex items-center justify-center">
      {/* Background Visual with Warm Lighting */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1509365465985-25d11c17e812?q=80&w=1800&auto=format&fit=crop"
          alt="Warm golden brioche buns and morning coffee"
          className="w-full h-full object-cover object-center filter brightness-[0.32] contrast-[1.1] scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#160E08] via-[#160E08]/60 to-[#160E08]" />
      </div>

      {/* Atmospheric Steam / Floating Glow Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#D4A373]/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2B1B11]/90 border border-[#D4A373]/30 backdrop-blur-md mb-6"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#D4A373]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#E8D4C3]">
            Every Morning at Dawn
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-serif-luxury font-medium text-[#FAF7F2] tracking-tight leading-[1.12]"
        >
          Good Coffee. Great Pastries. <br />
          <span className="italic font-light text-[#E5BF9A]">
            Beautiful Moments.
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-base sm:text-xl text-[#D9C8B8] font-light max-w-xl mx-auto mt-6 leading-relaxed"
        >
          Come by, stay awhile, and make yourself at home. Our ovens are hot and our espresso is dialed in.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
        >
          <button
            id="final-cta-visit-btn"
            onClick={onVisitClick}
            className="w-full sm:w-auto px-9 py-4 rounded-full bg-[#D4A373] text-[#1A1009] hover:bg-[#E2B78C] font-semibold text-xs uppercase tracking-widest transition-all duration-300 shadow-2xl shadow-[#D4A373]/25 transform hover:-translate-y-0.5 cursor-pointer"
          >
            Visit Our Atelier
          </button>

          <button
            id="final-cta-menu-btn"
            onClick={onExploreMenu}
            className="w-full sm:w-auto px-9 py-4 rounded-full bg-transparent hover:bg-white/10 text-[#FAF7F2] border border-[#FAF7F2]/30 hover:border-[#D4A373] font-medium text-xs uppercase tracking-widest transition-all duration-300 cursor-pointer"
          >
            Explore Menu Booklet
          </button>
        </motion.div>

        {/* Gentle Closing Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-xs text-[#A69382] font-light mt-12 flex items-center justify-center gap-1.5"
        >
          <span>Crafted with reverence in Bengaluru & Paris</span>
          <Heart className="w-3 h-3 text-[#D4A373] fill-current" />
        </motion.p>

      </div>
    </section>
  );
};
