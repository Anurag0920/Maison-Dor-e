import React, { useState } from 'react';
import { MapPin, Clock, Phone, Instagram, Navigation, ArrowUpRight, Compass, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

interface VisitUsProps {
  onOpenMenu: () => void;
}

export const VisitUs: React.FC<VisitUsProps> = ({ onOpenMenu }) => {
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyPhone = () => {
    navigator.clipboard?.writeText('+91 (080) 4123-8900');
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const handleGetDirections = () => {
    window.open('https://maps.google.com/?q=12th+Main+Road+Indiranagar+Bengaluru+560038', '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="visit" className="py-24 sm:py-32 bg-[#F6EFE6] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E5D7C6] text-[#7A5638] text-xs uppercase tracking-[0.2em] font-semibold mb-3"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#966B43]" />
            <span>Hospitality & Location</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-serif-luxury font-medium text-[#241D17]"
          >
            Come Find Your Favorite Corner.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-sm sm:text-base text-[#614F42] font-light mt-3"
          >
            Whether settling in with morning espresso and a book, or gathering for an afternoon pastry tasting, we warmly invite you to make yourself at home.
          </motion.p>
        </div>

        {/* 2-Column Info & Interactive Visual Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* Left Column: Business Details */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 bg-[#FCFAF7] rounded-3xl p-8 sm:p-10 border border-[#E3D3C2] shadow-xl flex flex-col justify-between"
          >
            <div className="space-y-8">
              
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#F2E7D9] text-[#966B43] flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-widest text-[#8C7A6B] font-semibold block mb-1">
                    Atelier Location
                  </span>
                  <h3 className="text-xl font-serif-luxury font-semibold text-[#241D17]">
                    42/1, 12th Main Road
                  </h3>
                  <p className="text-sm text-[#614F42] font-light mt-0.5">
                    HAL 2nd Stage, Indiranagar • Bengaluru, Karnataka 560038
                  </p>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#F2E7D9] text-[#966B43] flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-widest text-[#8C7A6B] font-semibold block mb-1">
                    Opening Hours
                  </span>
                  <div className="space-y-1 text-sm text-[#4A3B30]">
                    <div className="flex items-baseline justify-between gap-6">
                      <span className="font-medium text-[#241D17]">Monday – Friday</span>
                      <span className="font-serif-luxury font-semibold text-base">7:00 AM – 9:00 PM</span>
                    </div>
                    <div className="flex items-baseline justify-between gap-6">
                      <span className="font-medium text-[#241D17]">Saturday – Sunday</span>
                      <span className="font-serif-luxury font-semibold text-base">8:00 AM – 10:00 PM</span>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#966B43] font-medium mt-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    First oven bakes emerge fresh at 7:00 AM daily
                  </span>
                </div>
              </div>

              {/* Phone & Instagram Contact */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#EBDCCF]">
                <div
                  onClick={handleCopyPhone}
                  className="p-4 rounded-2xl bg-[#F5EDE3] hover:bg-[#EFE5D8] transition-colors cursor-pointer border border-[#E3D4C3] group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] uppercase tracking-widest text-[#8C7A6B] font-semibold">
                      Telephone
                    </span>
                    <Phone className="w-3.5 h-3.5 text-[#966B43]" />
                  </div>
                  <span className="text-sm font-serif-luxury font-semibold text-[#241D17] block">
                    +91 (080) 4123-8900
                  </span>
                  <span className="text-[10px] text-[#966B43] font-medium mt-1 block">
                    {copiedPhone ? 'Copied to clipboard!' : 'Click to copy number'}
                  </span>
                </div>

                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-2xl bg-[#F5EDE3] hover:bg-[#EFE5D8] transition-colors border border-[#E3D4C3] group block"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] uppercase tracking-widest text-[#8C7A6B] font-semibold">
                      Instagram
                    </span>
                    <Instagram className="w-3.5 h-3.5 text-[#966B43]" />
                  </div>
                  <span className="text-sm font-serif-luxury font-semibold text-[#241D17] block">
                    @maisondoree
                  </span>
                  <span className="text-[10px] text-[#966B43] font-medium mt-1 flex items-center gap-0.5">
                    Follow morning bakes <ArrowUpRight className="w-3 h-3" />
                  </span>
                </a>
              </div>

            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-8 mt-4 border-t border-[#EBDCCF]">
              <button
                id="visit-get-directions-btn"
                onClick={handleGetDirections}
                className="flex-1 py-4 px-6 rounded-full bg-[#2E2018] text-[#FAF6F0] hover:bg-[#433024] font-semibold text-xs uppercase tracking-widest transition-all duration-300 shadow-lg shadow-[#2E2018]/15 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Navigation className="w-4 h-4 text-[#D4A373]" />
                <span>Get Directions</span>
              </button>

              <button
                id="visit-view-menu-btn"
                onClick={onOpenMenu}
                className="py-4 px-8 rounded-full bg-transparent hover:bg-[#EFE5D8] text-[#2E2018] border border-[#2E2018]/40 hover:border-[#2E2018] font-semibold text-xs uppercase tracking-widest transition-all duration-300 text-center cursor-pointer"
              >
                View Menu
              </button>
            </div>
          </motion.div>

          {/* Right Column: Architectural Map & Atmosphere Card */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 rounded-3xl overflow-hidden shadow-xl border border-[#E3D3C2] relative min-h-[400px] flex flex-col justify-between p-8 bg-[#241A12] text-white"
          >
            {/* Background Image of Cafe Exterior/Interior */}
            <img
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200&auto=format&fit=crop"
              alt="Maison Dorée front terrace and sunlit courtyard"
              className="absolute inset-0 w-full h-full object-cover filter brightness-[0.6] contrast-[1.05]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/40" />

            {/* Top Tag */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="px-3.5 py-1.5 rounded-full text-xs uppercase tracking-widest font-semibold bg-[#2E2018]/80 text-[#D4A373] border border-[#D4A373]/40 backdrop-blur-md">
                Walk-Ins Always Welcomed
              </span>
              <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white">
                <Compass className="w-5 h-5" />
              </div>
            </div>

            {/* Bottom Card Content */}
            <div className="relative z-10 space-y-4">
              <h3 className="text-2xl sm:text-3xl font-serif-luxury font-medium text-[#FAF7F2]">
                Architectural Sanctuary & Sunlit Courtyard
              </h3>
              <p className="text-xs sm:text-sm text-[#D9C9BC] font-light leading-relaxed">
                Step off the bustling boulevard into a serene, light-filled sanctuary. Enjoy outdoor heated courtyard seating or settle into our linen banquettes with a warm beverage.
              </p>

              <div className="pt-2 flex flex-wrap gap-2 text-[11px] text-[#E0D2C4]">
                <span className="px-2.5 py-1 rounded-lg bg-black/40 border border-white/10">
                  ✦ Outdoor Heated Terrace
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-black/40 border border-white/10">
                  ✦ High-Speed Guest Fiber Wi-Fi
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-black/40 border border-white/10">
                  ✦ Dog Friendly Patio
                </span>
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
