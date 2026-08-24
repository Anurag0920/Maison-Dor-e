import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Clock, Compass, ShieldCheck } from 'lucide-react';

export const SignatureExperience: React.FC = () => {
  return (
    <section className="relative min-h-[640px] sm:min-h-[720px] w-full flex items-center justify-center overflow-hidden bg-[#18110B] text-[#FAF7F2] py-24 sm:py-32">
      {/* Cinematic High-Res Parallax Visual Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=1800&auto=format&fit=crop"
          alt="Artisan Barista carefully brewing pour-over coffee in warm ambient sunlight"
          className="w-full h-full object-cover object-center filter brightness-[0.45] contrast-[1.1] scale-105"
        />
        {/* Warm vignette overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#18110B] via-transparent to-[#18110B]/90" />
        <div className="absolute inset-0 bg-radial from-transparent via-[#18110B]/40 to-[#18110B]/90" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2C1D13]/85 border border-[#D4A373]/30 backdrop-blur-md mb-6"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#D4A373]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#E8D4C3]">
            The Sensory Ritual
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-serif-luxury font-medium text-[#FAF7F2] tracking-tight leading-[1.1]"
        >
          Crafted Slowly. <br />
          <span className="italic font-light text-[#E5BF9A]">
            Enjoyed Completely.
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-base sm:text-xl text-[#D9C8B8] font-light max-w-2xl mx-auto mt-6 leading-relaxed"
        >
          We deliberately chose to reject rush culture. From our calibrated 92°C brew temperature to the 72-hour cold rest of our viennoiserie, every single detail exists to give you a moment of pure, unhurried presence.
        </motion.p>

        {/* 3 Sensory Markers */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-14 max-w-3xl mx-auto"
        >
          <div className="p-6 rounded-2xl bg-[#241810]/70 border border-[#D4A373]/20 backdrop-blur-md text-left">
            <Clock className="w-6 h-6 text-[#D4A373] mb-3" />
            <h3 className="text-lg font-serif-luxury font-medium text-[#FAF7F2] mb-1">
              Unhurried Pacing
            </h3>
            <p className="text-xs text-[#BFAEA0] font-light leading-relaxed">
              No hurried takeaway lines. Sit down, breathe the roasted aromas, and savor your cup.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#241810]/70 border border-[#D4A373]/20 backdrop-blur-md text-left">
            <Compass className="w-6 h-6 text-[#D4A373] mb-3" />
            <h3 className="text-lg font-serif-luxury font-medium text-[#FAF7F2] mb-1">
              Geographic Terroir
            </h3>
            <p className="text-xs text-[#BFAEA0] font-light leading-relaxed">
              Single-lot micro estates harvested by generational growers across the coffee belt.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#241810]/70 border border-[#D4A373]/20 backdrop-blur-md text-left">
            <ShieldCheck className="w-6 h-6 text-[#D4A373] mb-3" />
            <h3 className="text-lg font-serif-luxury font-medium text-[#FAF7F2] mb-1">
              Pure Provenance
            </h3>
            <p className="text-xs text-[#BFAEA0] font-light leading-relaxed">
              Stone-milled flours, unrefined raw cane, and Normandy AOP churned sweet cream butter.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
