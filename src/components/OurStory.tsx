import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Heart, Award, Users, Utensils } from 'lucide-react';

export const OurStory: React.FC = () => {
  const stats = [
    { value: '10+', label: 'Years of Craft', detail: 'Since our first hearth bake in 2016' },
    { value: '50+', label: 'Signature Recipes', detail: 'Patented artisan formulations' },
    { value: '25k+', label: 'Happy Guests', detail: 'Gathered around our morning tables' },
    { value: '100%', label: 'Fresh Every Morning', detail: 'Zero day-old preservation' },
  ];

  return (
    <section id="story" className="py-24 sm:py-32 bg-[#FAF8F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Asymmetrical 2-Column Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Visual Composition with Story Overlays */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            {/* Main Arch Photography Frame */}
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border border-[#E8DCCF] aspect-[4/5] bg-[#241912]">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop"
                alt="Maison Dorée founders and artisan pastry chefs at work"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4A373] font-semibold block mb-1">
                  Atelier Saint-Honoré • Est. 2016
                </span>
                <p className="font-serif-luxury text-xl sm:text-2xl font-light italic">
                  “We built Maison Dorée as a love letter to slow mornings, buttery layers, and real human connection.”
                </p>
              </div>
            </div>

            {/* Overlapping Detail Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute -top-6 -right-4 sm:-right-8 w-40 sm:w-52 rounded-2xl overflow-hidden shadow-xl border-4 border-[#FAF8F5] hidden sm:block"
            >
              <img
                src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=600&auto=format&fit=crop"
                alt="Fresh butter croissants cooling on rack"
                className="w-full h-36 sm:h-44 object-cover"
              />
            </motion.div>

            {/* Founder Monogram Seal Badge */}
            <div className="absolute -bottom-6 -left-4 sm:-left-6 w-24 h-24 rounded-full bg-[#2E2018] text-[#FAF6F0] border-4 border-[#FAF8F5] shadow-xl flex flex-col items-center justify-center text-center p-2">
              <span className="font-serif-luxury text-xs text-[#D4A373] tracking-widest font-bold">EST</span>
              <span className="font-serif-luxury text-xl font-bold -my-1 text-[#FAF6F0]">2016</span>
              <span className="text-[8px] uppercase tracking-wider text-[#A8978A]">PARIS & SF</span>
            </div>
          </motion.div>

          {/* Right Column: Editorial Narrative & Animated Statistics */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EDE2D5] text-[#7A5638] text-xs uppercase tracking-[0.2em] font-semibold mb-3"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#966B43]" />
                <span>Our Heritage</span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="text-3xl sm:text-5xl font-serif-luxury font-medium text-[#241D17] leading-tight"
              >
                A Love for the Craft
              </motion.h2>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="space-y-4 text-sm sm:text-base text-[#574639] font-light mt-6 leading-relaxed"
              >
                <p>
                  Maison Dorée began not as a commercial venture, but as an obsession. Trained in traditional Parisian boulangeries and third-wave Scandinavian coffee roasteries, our founders recognized a growing absence in modern cities: spaces where craftsmanship and slowness are cherished rather than rushed.
                </p>
                <p>
                  We spent three years testing over forty varieties of organic heirloom flours, refining our 72-hour cold-proofing chambers, and forging direct relationships with smallholder coffee producers in the volcanic highlands of Yirgacheffe and Huila.
                </p>
                <p>
                  Today, every single pastry is laminated before daybreak. We do not use industrial improvers, artificial emulsifiers, or shortcuts. When you break through the golden crust of our croissant, you are tasting honest, unhurried time.
                </p>
              </motion.div>
            </div>

            {/* 4 Animated Statistics Blocks */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="grid grid-cols-2 gap-4 sm:gap-6 pt-4 border-t border-[#E8DCCF]"
            >
              {stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-[#FCFAF7] border border-[#EDE3D6] hover:border-[#D4A373]/60 transition-colors"
                >
                  <span className="text-2xl sm:text-4xl font-serif-luxury font-bold text-[#241D17] block">
                    {stat.value}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#966B43] mt-1 block">
                    {stat.label}
                  </span>
                  <span className="text-[11px] text-[#7A6A5E] font-light mt-0.5 block">
                    {stat.detail}
                  </span>
                </div>
              ))}
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
};
