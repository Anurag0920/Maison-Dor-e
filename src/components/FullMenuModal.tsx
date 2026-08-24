import React, { useState } from 'react';
import { MENU_CATEGORIES } from '../data/mockData';
import { X, Sparkles, Coffee, Croissant, Cake, UtensilsCrossed, Cookie, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FullMenuModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCategory?: string;
}

export const FullMenuModal: React.FC<FullMenuModalProps> = ({ isOpen, onClose, initialCategory = 'coffee' }) => {
  const [activeTab, setActiveTab] = useState(initialCategory);

  if (!isOpen) return null;

  const currentCategory = MENU_CATEGORIES.find((cat) => cat.id === activeTab) || MENU_CATEGORIES[0];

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
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#160E09]/75 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 25 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 25 }}
          className="relative w-full max-w-4xl h-[90vh] max-h-[850px] bg-[#FAF7F2] rounded-3xl overflow-hidden shadow-2xl border border-[#E6D9CB] z-10 flex flex-col"
        >
          {/* Header */}
          <div className="p-6 sm:p-8 bg-[#2A1D16] text-[#FAF6F0] relative shrink-0 border-b border-[#3D2C22]">
            <button
              id="close-full-menu-modal-btn"
              onClick={onClose}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-[#FAF7F2]/10 hover:bg-[#FAF7F2]/20 text-[#FAF7F2] flex items-center justify-center transition-colors"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center max-w-lg mx-auto">
              <span className="text-xs uppercase tracking-[0.25em] text-[#D4A373] font-semibold block mb-1">
                La Carte Des Délices
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif-luxury font-medium text-[#FAF6F0]">
                Maison Dorée Daily Menu
              </h2>
              <p className="text-xs sm:text-sm text-[#D4C3B3] font-light mt-1">
                Baked fresh every morning at 4:00 AM • Organic Normandy Dairy • Single-Origin Roasts
              </p>
            </div>

            {/* Category Tabs */}
            <div className="flex items-center justify-center gap-1.5 sm:gap-2 mt-6 overflow-x-auto no-scrollbar pb-1">
              {MENU_CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  id={`tab-menu-${category.id}`}
                  onClick={() => setActiveTab(category.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium tracking-wider uppercase transition-all whitespace-nowrap ${
                    activeTab === category.id
                      ? 'bg-[#D4A373] text-[#1E130B] shadow-md shadow-[#D4A373]/20 font-semibold'
                      : 'bg-[#38271E] text-[#D1BEAF] hover:bg-[#473327] hover:text-[#FAF6F0]'
                  }`}
                >
                  {getCategoryIcon(category.id)}
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          {/* Menu Items List - Scrollable */}
          <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
            <div className="border-b border-[#E6D9CB] pb-4 mb-6">
              <h3 className="text-2xl font-serif-luxury font-medium text-[#2A1D16]">
                {currentCategory.name}
              </h3>
              <p className="text-xs sm:text-sm text-[#7D6B5D] mt-1 font-light">
                {currentCategory.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              {currentCategory.items.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl bg-[#FCFAF7] border border-[#EDE3D6] hover:border-[#D4A373]/60 transition-all group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="text-base sm:text-lg font-serif-luxury font-semibold text-[#2E2018] group-hover:text-[#966B43] transition-colors">
                        {item.name}
                      </h4>
                      {item.frenchName && (
                        <span className="text-xs font-serif-luxury italic text-[#8C7A6B] block">
                          {item.frenchName}
                        </span>
                      )}
                    </div>
                    <span className="text-base sm:text-lg font-serif-luxury font-semibold text-[#2E2018] shrink-0">
                      {item.price}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#5C4D40] mt-2 leading-relaxed font-light">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-1.5 mt-3 pt-2 border-t border-[#F0E6DA]">
                    {item.originOrRoast && (
                      <span className="text-[11px] text-[#8C7A6B] font-medium">
                        ✦ {item.originOrRoast}
                      </span>
                    )}
                    {item.tags?.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#F2E8DC] text-[#704C2D] font-semibold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Note & Dietary Legend */}
            <div className="mt-8 p-4 rounded-2xl bg-[#F4EDE2] border border-[#DFD1C0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#6B5747]">
              <div className="flex items-center gap-2">
                <Info className="w-4 h-4 text-[#966B43] shrink-0" />
                <span>
                  Please inform our barista of any specific dietary sensitivities or milk preferences (Oat, Almond, Whole Milk available).
                </span>
              </div>
              <span className="font-serif-luxury italic text-sm text-[#4E3929] shrink-0">
                Maison Dorée Pâtisserie
              </span>
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 sm:p-5 bg-[#FAF7F2] border-t border-[#E6D9CB] flex items-center justify-between">
            <span className="text-xs text-[#8C7A6B]">
              Served daily 7:00 AM – 9:00 PM • Weekend until 10:00 PM
            </span>
            <button
              id="full-menu-close-bottom-btn"
              onClick={onClose}
              className="px-5 py-2 rounded-full bg-[#2E2018] text-[#FAF6F0] hover:bg-[#422F23] text-xs font-medium tracking-wide uppercase transition-colors"
            >
              Close Menu
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
