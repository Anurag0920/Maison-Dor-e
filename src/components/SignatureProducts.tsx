import React from 'react';
import { SIGNATURE_PRODUCTS } from '../data/mockData';
import { Product } from '../types';
import { Sparkles, Eye, ArrowUpRight, Coffee, Croissant, Snowflake, Sun } from 'lucide-react';
import { motion } from 'motion/react';
import { useSeasonTheme } from '../context/ThemeContext';

interface SignatureProductsProps {
  onSelectProduct: (product: Product) => void;
  onExploreMenu: () => void;
}

export const SignatureProducts: React.FC<SignatureProductsProps> = ({
  onSelectProduct,
  onExploreMenu,
}) => {
  const { config, activeSeason } = useSeasonTheme();

  return (
    <section id="signatures" className="py-24 sm:py-32 bg-[#F5EFE6] relative overflow-hidden">
      {/* Background radial highlight */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[140px] pointer-events-none transition-all duration-700"
        style={{
          backgroundColor: `${config.accentColor}1A`,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Active Seasonal Spotlight Box */}
        <motion.div
          key={`spotlight-${activeSeason}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 p-6 sm:p-8 rounded-3xl bg-[#20150E] text-[#FAF7F2] border shadow-2xl relative overflow-hidden"
          style={{ borderColor: `${config.accentColor}4D` }}
        >
          <div
            className="absolute top-0 right-0 w-80 h-80 rounded-full blur-[90px] pointer-events-none transition-colors duration-700"
            style={{ backgroundColor: `${config.accentColor}26` }}
          />

          <div className="relative z-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
              <div className="flex items-center gap-2">
                <div
                  className="p-2 rounded-xl text-black shrink-0 font-bold"
                  style={{ backgroundColor: config.accentColor }}
                >
                  {activeSeason === 'festive' ? (
                    <Snowflake className="w-4 h-4" />
                  ) : activeSeason === 'summer' ? (
                    <Sun className="w-4 h-4" />
                  ) : (
                    <Sparkles className="w-4 h-4" />
                  )}
                </div>
                <div>
                  <span
                    className="text-[10px] uppercase tracking-[0.2em] font-semibold block"
                    style={{ color: config.accentGold }}
                  >
                    Seasonal Atmosphere Spotlight • {config.name}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-serif-luxury font-medium text-[#FAF7F2]">
                    Curated Creations For This Mood
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs text-[#C5B3A2]">
                <span className="hidden sm:inline">Aromas: {config.aromaNotes}</span>
              </div>
            </div>

            {/* 3 Seasonal Spotlight Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
              {config.curatedSpotlights.map((item) => (
                <div
                  key={item.id}
                  onClick={() => onSelectProduct(item as Product)}
                  className="group cursor-pointer p-4 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-white/30 transition-all flex flex-col justify-between"
                >
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden mb-3 bg-black/40">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />
                    <span
                      className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider text-black shadow"
                      style={{ backgroundColor: config.accentColor }}
                    >
                      {item.badge}
                    </span>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between gap-2 mb-1">
                      <h4 className="text-base font-serif-luxury font-semibold text-[#FAF7F2] group-hover:text-[#E8C29D] transition-colors">
                        {item.name}
                      </h4>
                      <span className="text-sm font-serif-luxury font-bold text-[#E8C29D] shrink-0">
                        {item.price}
                      </span>
                    </div>
                    <p className="text-xs text-[#BFAEA0] font-light line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-[#A69382]">
                    <span>✦ {item.notes[0]}</span>
                    <span
                      className="font-semibold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                      style={{ color: config.accentColor }}
                    >
                      Inspect <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E5D7C6] text-[#7A5638] text-xs uppercase tracking-[0.2em] font-semibold mb-3"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#966B43]" />
              <span>Chef's Masterpieces</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-3xl sm:text-5xl font-serif-luxury font-medium text-[#241D17]"
            >
              Our Signature Creations
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-sm sm:text-base text-[#614F42] font-light max-w-xl mt-2"
            >
              Each recipe has been perfected through hundreds of iterations—celebrating pure Normandy butter, single-origin cacao, and unhurried natural proofing.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <button
              id="signatures-view-all-menu-btn"
              onClick={onExploreMenu}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2E2018] text-[#FAF6F0] hover:bg-[#433024] transition-all text-xs font-semibold uppercase tracking-wider shadow-md hover:shadow-lg"
            >
              <span>Explore All 24+ Items</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>

        {/* 8 Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SIGNATURE_PRODUCTS.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              onClick={() => onSelectProduct(product)}
              className="group cursor-pointer rounded-3xl bg-[#FAF7F2] border border-[#E3D3C2] overflow-hidden hover:border-[#D4A373] transition-all duration-500 hover:shadow-2xl hover:shadow-[#2E2018]/10 flex flex-col justify-between"
            >
              {/* Product Image Frame with Zoom & Overlay */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#241A12]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transform group-hover:scale-108 transition-transform duration-700 ease-out"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

                {/* Top Badge */}
                {product.badge && (
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-widest bg-[#211710]/85 text-[#F5E6D3] border border-[#D4A373]/30 backdrop-blur-md">
                    {product.badge}
                  </span>
                )}

                {/* Quick inspect button hover overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="px-4 py-2 rounded-full bg-[#FAF7F2]/95 text-[#241D17] text-xs font-semibold tracking-wider uppercase backdrop-blur-md shadow-xl flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <Eye className="w-3.5 h-3.5 text-[#966B43]" />
                    <span>Inspect Recipe</span>
                  </div>
                </div>

                {/* Bottom Category pill */}
                <div className="absolute bottom-3 left-4">
                  <span className="text-[10px] uppercase tracking-widest text-[#FAF7F2]/90 font-medium bg-black/40 px-2.5 py-1 rounded-md backdrop-blur-sm">
                    {product.category}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-baseline justify-between gap-2 mb-1.5">
                    <h3 className="text-xl sm:text-2xl font-serif-luxury font-semibold text-[#241D17] group-hover:text-[#966B43] transition-colors">
                      {product.name}
                    </h3>
                    <span className="text-lg font-serif-luxury font-bold text-[#241D17] shrink-0">
                      {product.price}
                    </span>
                  </div>

                  {product.frenchName && (
                    <p className="text-xs font-serif-luxury italic text-[#806B5B] mb-3">
                      {product.frenchName}
                    </p>
                  )}

                  <p className="text-xs sm:text-sm text-[#57463A] leading-relaxed font-light line-clamp-2">
                    {product.description}
                  </p>
                </div>

                {/* Tasting notes pills */}
                <div className="mt-5 pt-4 border-t border-[#EBDCCF] flex items-center justify-between">
                  <div className="flex items-center gap-1.5 overflow-hidden">
                    <span className="text-[11px] text-[#8C7A6B] font-light truncate">
                      ✦ {product.notes[0]} • {product.notes[1]}
                    </span>
                  </div>

                  <span className="text-xs font-semibold text-[#966B43] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Details
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
