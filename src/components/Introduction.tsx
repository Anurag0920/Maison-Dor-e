import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Wheat, Flame, Coffee, HeartHandshake, CheckCircle2 } from 'lucide-react';

export const Introduction: React.FC = () => {
  const pillars = [
    {
      icon: <Wheat className="w-5 h-5 text-[#966B43]" />,
      title: 'Purity of Ingredients',
      desc: 'Certified T55 French Label Rouge flours, unrefined raw sugars, and unpasteurized organic milk from local pasture dairies.'
    },
    {
      icon: <Flame className="w-5 h-5 text-[#966B43]" />,
      title: 'Slow Fermentation',
      desc: 'Our wild sourdough mother culture has matured over a decade, imparting complex terroir and effortless digestibility.'
    },
    {
      icon: <Coffee className="w-5 h-5 text-[#966B43]" />,
      title: 'Single-Origin Terroir',
      desc: 'Transparent direct-trade beans harvested at peak elevation in Ethiopia, Colombia, and Panama, roasted in gentle small batches.'
    },
    {
      icon: <HeartHandshake className="w-5 h-5 text-[#966B43]" />,
      title: 'Mindful Architecture',
      desc: 'A calm space sculpted from travertine stone, warm natural oak, and floor-to-ceiling sunlight designed for unhurried presence.'
    }
  ];

  return (
    <section id="introduction" className="py-24 sm:py-32 bg-[#FAF8F5] relative overflow-hidden">
      {/* Decorative subtle ambient backdrop */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#EBDCCF]/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#D4A373]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Eyebrow & Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EDE3D6] text-[#7A5638] text-xs uppercase tracking-[0.2em] font-semibold mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#966B43]" />
            <span>The Maison Philosophy</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-serif-luxury font-medium text-[#241D17] leading-tight"
          >
            More Than Coffee. <br className="hidden sm:inline" />
            <span className="italic font-light text-[#8A6342]">
              More Than Bakery.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base sm:text-lg text-[#5A493D] font-light mt-4 leading-relaxed"
          >
            Maison Dorée was founded on a simple, uncompromising ethos: to honor the timeless ritual of morning hospitality. Every loaf is shaped by hand, every roast calibrated to the degree, and every table prepared as a sanctuary for conversation.
          </motion.p>
        </div>

        {/* Split Showcase Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Visual Composition with overlapping photo frames */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border border-[#E3D3C2] aspect-[4/3] sm:aspect-[16/11]">
              <img
                src="https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1200&auto=format&fit=crop"
                alt="Artisan baker shaping sourdough loaf with organic flour"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#D4A373] block">
                  Artisanal Heritage
                </span>
                <p className="font-serif-luxury text-lg italic text-[#FDFBF7]">
                  “Baking is listening to time, temperature, and touch.”
                </p>
              </div>
            </div>

            {/* Overlapping secondary photo card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute -bottom-8 -right-4 sm:-right-8 w-44 sm:w-60 rounded-2xl overflow-hidden shadow-2xl border-4 border-[#FAF8F5] z-20 hidden sm:block"
            >
              <img
                src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop"
                alt="Barista pulling rich espresso shot"
                className="w-full h-44 object-cover"
              />
            </motion.div>

            {/* Subtle background frame ornament */}
            <div className="absolute -top-4 -left-4 w-full h-full rounded-3xl border-2 border-[#D4A373]/30 pointer-events-none -z-0" />
          </motion.div>

          {/* Right Column: The 4 Pillars */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {pillars.map((pillar, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="p-6 rounded-2xl bg-[#FCFAF7] border border-[#E8DCCF] hover:border-[#D4A373]/60 transition-all hover:shadow-lg hover:shadow-[#D4A373]/5 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#F4EDE2] group-hover:bg-[#EBDCCF] flex items-center justify-center mb-4 transition-colors">
                    {pillar.icon}
                  </div>
                  <h3 className="text-lg font-serif-luxury font-semibold text-[#2A1E16] mb-1.5 group-hover:text-[#8A6342] transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5C4D41] leading-relaxed font-light">
                    {pillar.desc}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Quotation banner */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="p-5 rounded-2xl bg-[#F3EBE0] border-l-4 border-[#966B43] flex items-center gap-4"
            >
              <p className="text-xs sm:text-sm text-[#4E3A2C] font-light leading-relaxed">
                <span className="font-semibold text-[#2E2018]">Daily Dawn Promise: </span>
                Every pastry and sourdough loaf in our display was baked in our stone hearth this very morning. Nothing is ever held over to the next day.
              </p>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
};
