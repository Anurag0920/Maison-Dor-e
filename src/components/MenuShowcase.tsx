import React, { useState } from 'react';
import { MENU_CATEGORIES } from '../data/mockData';
import { Coffee, Croissant, Cake, Cookie, UtensilsCrossed, Sparkles, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MenuShowcaseProps {
  onOpenFullMenu: (categoryId?: string) => void;
}

export const MenuShowcase: React.FC<MenuShowcaseProps> = ({ onOpenFullMenu }) => {
  const [activeTab, setActiveTab] = useState('coffee');

  const activeCategory = MENU_CATEGORIES.find((cat) => cat.id === activeTab) || MENU_CATEGORIES[0];

  const getCategoryIcon = (id: string) => {
    switch (id) {
      case 'indian-creations':
        return <Sparkles className="w-4 h-4" />;
      case 'coffee':
        return <Coffee className="w-4 h-4" />;
      case 'pastries':
        return <Croissant className="w-4 h-4" />;
      case 'cakes':
        return <Cake className="w-4 h-4" />;
      case 'desserts':
        return <Cookie className="w-4 h-4" />;
      case 'breakfast':
        return <UtensilsCrossed className="w-4 h-4" />;
      default:
        return <Sparkles className="w-4 h-4" />;
    }
  };

  return (
    <section id="menu" className="py-24 sm:py-32 bg-[#FAF8F5] relative overflow-hidden">
      {/* Subtle organic background lines */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFE5D8] text-[#7A5638] text-xs uppercase tracking-[0.2em] font-semibold mb-3"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#966B43]" />
            <span>Curated Offerings</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-serif-luxury font-medium text-[#241D17]"
          >
            The Maison Menu
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-sm sm:text-base text-[#614F42] font-light mt-3"
          >
            Explore our daily selections—from early morning hearth viennoiserie to afternoon ceremonial matchas and delicate evening entremets.
          </motion.p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 mb-12 overflow-x-auto no-scrollbar py-2">
          {MENU_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              id={`menu-filter-btn-${cat.id}`}
              onClick={() => setActiveTab(cat.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 whitespace-nowrap cursor-pointer ${
                activeTab === cat.id
                  ? 'bg-[#2E2018] text-[#FAF6F0] shadow-lg shadow-[#2E2018]/15 scale-105'
                  : 'bg-[#F2EAE0] text-[#5C4533] hover:bg-[#E8DCCF] hover:text-[#2E2018]'
              }`}
            >
              {getCategoryIcon(cat.id)}
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Category Description Banner */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <p className="text-xs sm:text-sm text-[#735F4F] font-light italic font-serif-luxury text-lg">
            “{activeCategory.description}”
          </p>
        </div>

        {/* Menu Items Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {activeCategory.items.map((item) => (
              <div
                key={item.id}
                className="p-6 rounded-3xl bg-[#FCFAF7] border border-[#E9DDD0] hover:border-[#D4A373]/80 transition-all duration-300 hover:shadow-lg hover:shadow-[#D4A373]/5 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg sm:text-xl font-serif-luxury font-semibold text-[#241D17] group-hover:text-[#966B43] transition-colors">
                        {item.name}
                      </h3>
                      {item.frenchName && (
                        <p className="text-xs font-serif-luxury italic text-[#876F5E]">
                          {item.frenchName}
                        </p>
                      )}
                    </div>
                    <span className="text-lg font-serif-luxury font-bold text-[#241D17] shrink-0">
                      {item.price}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#544336] mt-2.5 font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#F0E5D8] flex items-center justify-between">
                  <span className="text-[11px] text-[#8C7A6B] font-medium">
                    {item.originOrRoast ? `✦ ${item.originOrRoast}` : 'Crafted Daily'}
                  </span>
                  
                  {item.tags && item.tags.length > 0 && (
                    <div className="flex gap-1">
                      {item.tags.map((t, idx) => (
                        <span
                          key={idx}
                          className="text-[9px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#F2E8DC] text-[#78502E] font-semibold"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* View Full Menu CTA */}
        <div className="mt-14 text-center">
          <button
            id="menu-showcase-view-full-btn"
            onClick={() => onOpenFullMenu(activeTab)}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#2E2018] text-[#FAF6F0] hover:bg-[#453123] font-semibold text-xs uppercase tracking-widest transition-all duration-300 shadow-xl shadow-[#2E2018]/10 group"
          >
            <span>View Full Menu Booklet</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
};
