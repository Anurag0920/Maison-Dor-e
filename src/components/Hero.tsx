import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Hero3DCanvas } from './Hero3DCanvas';
import { ArrowDown, Sparkles, Coffee, Clock, Award, Snowflake, Sun } from 'lucide-react';
import { useSeasonTheme } from '../context/ThemeContext';

interface HeroProps {
  onExploreMenu: () => void;
  onVisitUs: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreMenu, onVisitUs }) => {
  const { config, activeSeason } = useSeasonTheme();

  return (
    <section
      id="home"
      className="relative min-h-screen w-full bg-[#18110B] text-[#FAF7F2] flex flex-col justify-center overflow-hidden pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 transition-colors duration-700"
    >
      {/* Background cinematic gradient and subtle organic glow tailored to season */}
      <div
        className="absolute inset-0 transition-all duration-1000"
        style={{
          background: config.heroGradient,
        }}
      />

      {/* Atmospheric warm seasonal backlights */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[130px] pointer-events-none transition-all duration-1000"
        style={{
          backgroundColor: config.heroBacklightColor,
        }}
      />
      <div
        className="absolute bottom-10 right-10 w-96 h-96 rounded-full blur-[100px] pointer-events-none transition-all duration-1000"
        style={{
          backgroundColor: `${config.accentDeep}33`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          
          {/* Left Column: Editorial Headline & Actions */}
          <div className="lg:col-span-6 flex flex-col justify-center text-left space-y-5 sm:space-y-7">
            
            {/* Unified Seasonal Badge & Announcement Pill */}
            <motion.div
              key={`badge-${activeSeason}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#2A1D15]/90 border backdrop-blur-md self-start text-[#FAF6F0] shadow-lg shadow-black/20"
              style={{
                borderColor: `${config.accentColor}4D`,
              }}
            >
              <div className="flex items-center gap-1.5">
                {activeSeason === 'festive' ? (
                  <Snowflake className="w-3.5 h-3.5 text-[#E67E22]" />
                ) : activeSeason === 'summer' ? (
                  <Sun className="w-3.5 h-3.5 text-[#FF7A38]" />
                ) : (
                  <Sparkles className="w-3.5 h-3.5 text-[#D4A373]" />
                )}
                <span
                  className="text-[10px] uppercase tracking-[0.25em] font-semibold"
                  style={{ color: config.accentGold }}
                >
                  {config.badgeLabel}
                </span>
              </div>
              {config.festiveBanner && (
                <>
                  <span className="hidden sm:inline text-white/30 text-xs">•</span>
                  <span className="hidden sm:inline text-xs text-[#FAF6F0]/90 font-light truncate max-w-xs xl:max-w-md">
                    {config.festiveBanner.replace(/^[^\s]+\s+/, '')}
                  </span>
                </>
              )}
            </motion.div>

            {/* Main Headline */}
            <motion.div
              key={`h1-${activeSeason}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-2"
            >
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-serif-luxury font-medium tracking-tight text-[#FAF7F2] leading-[1.08]">
                Freshly Baked. <br />
                <span
                  className="italic font-light transition-colors duration-700"
                  style={{
                    color: config.accentGold,
                  }}
                >
                  {config.headlineAccent}
                </span>
              </h1>
            </motion.div>

            {/* Supporting Description */}
            <motion.p
              key={`sub-${activeSeason}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="text-base sm:text-lg text-[#D1C0B0] font-light max-w-xl leading-relaxed"
            >
              {config.subheadline}
            </motion.p>

            {/* Seasonal Feature Highlight Pill */}
            <motion.div
              key={`special-${activeSeason}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="p-3.5 rounded-2xl bg-white/[0.04] border backdrop-blur-md max-w-lg flex items-center justify-between gap-3 shadow-lg"
              style={{
                borderColor: `${config.accentColor}33`,
              }}
            >
              <div className="flex-1 min-w-0">
                <span
                  className="text-[10px] uppercase tracking-widest font-semibold block"
                  style={{ color: config.accentColor }}
                >
                  {config.seasonalSpecial.title}
                </span>
                <span className="text-xs sm:text-sm font-serif-luxury font-medium text-[#FAF7F2] block truncate">
                  {config.seasonalSpecial.item}
                </span>
                <p className="text-[11px] text-[#A69382] truncate font-light mt-0.5">
                  {config.seasonalSpecial.description}
                </p>
              </div>
              <span
                className="text-xs sm:text-sm font-serif-luxury font-bold px-2.5 py-1 rounded-lg bg-black/40 border shrink-0"
                style={{
                  color: config.accentGold,
                  borderColor: `${config.accentColor}40`,
                }}
              >
                {config.seasonalSpecial.price}
              </span>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1"
            >
              <button
                id="hero-explore-menu-btn"
                onClick={onExploreMenu}
                style={{
                  backgroundColor: config.accentColor,
                }}
                className="px-8 py-4 rounded-full text-[#1A1009] hover:brightness-110 font-semibold text-xs uppercase tracking-widest shadow-xl shadow-black/30 transition-all duration-300 transform hover:-translate-y-0.5 text-center"
              >
                Explore Menu
              </button>

              <button
                id="hero-visit-cafe-btn"
                onClick={onVisitUs}
                className="px-8 py-4 rounded-full bg-transparent hover:bg-white/5 text-[#FAF7F2] border border-[#FAF7F2]/30 hover:border-[#D4A373] font-medium text-xs uppercase tracking-widest transition-all duration-300 text-center"
              >
                Visit Our Atelier
              </button>
            </motion.div>

            {/* Key Micro Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="grid grid-cols-3 gap-4 pt-4 border-t border-[#38261A] max-w-lg"
            >
              <div>
                <span className="text-xl sm:text-2xl font-serif-luxury font-medium text-[#FAF7F2] block">
                  4:00 AM
                </span>
                <span className="text-[11px] text-[#A69382] uppercase tracking-wider block">
                  Daily Hearth Bake
                </span>
              </div>
              <div>
                <span className="text-xl sm:text-2xl font-serif-luxury font-medium text-[#FAF7F2] block">
                  72 Hours
                </span>
                <span className="text-[11px] text-[#A69382] uppercase tracking-wider block">
                  Cold Fermentation
                </span>
              </div>
              <div>
                <span className="text-xl sm:text-2xl font-serif-luxury font-medium text-[#FAF7F2] block">
                  100%
                </span>
                <span className="text-[11px] text-[#A69382] uppercase tracking-wider block">
                  Single Origin Lots
                </span>
              </div>
            </motion.div>

          </div>

          {/* Right Column: 3D Interactive Canvas & Visual Artwork */}
          <div className="lg:col-span-6 relative h-[380px] sm:h-[460px] lg:h-[580px] w-full flex items-center justify-center">
            
            {/* Ambient Background Circle Ring with dynamic seasonal hue */}
            <div
              className="absolute w-72 sm:w-96 h-72 sm:h-96 rounded-full border animate-pulse pointer-events-none transition-colors duration-700"
              style={{
                borderColor: `${config.accentColor}33`,
              }}
            />
            <div
              className="absolute w-[320px] sm:w-[440px] h-[320px] sm:h-[440px] rounded-full border pointer-events-none transition-colors duration-700"
              style={{
                borderColor: `${config.accentColor}1A`,
              }}
            />

            {/* 3D Interactive Three.js Experience */}
            <Hero3DCanvas />

            {/* Floating Editorial Badges */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.7 }}
              className="absolute top-6 left-2 sm:left-6 px-4 py-2.5 rounded-2xl bg-[#241912]/85 border backdrop-blur-md shadow-xl flex items-center gap-3 pointer-events-none"
              style={{
                borderColor: `${config.accentColor}40`,
              }}
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{
                  backgroundColor: `${config.accentColor}26`,
                  color: config.accentColor,
                }}
              >
                <Award className="w-4 h-4" />
              </div>
              <div>
                <span
                  className="text-[10px] uppercase tracking-widest font-semibold block"
                  style={{ color: config.accentColor }}
                >
                  {activeSeason === 'festive'
                    ? 'Festive Spiced Dough'
                    : activeSeason === 'summer'
                    ? 'Summer Sun Bakes'
                    : 'Normandy AOP Butter'}
                </span>
                <span className="text-xs font-serif-luxury text-[#FAF7F2]">
                  {activeSeason === 'festive'
                    ? 'Cardamom & Saffron'
                    : activeSeason === 'summer'
                    ? 'Ratnagiri Mango & Rose'
                    : '27 Crisp Layers'}
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.85 }}
              className="absolute bottom-6 right-2 sm:right-6 px-4 py-2.5 rounded-2xl bg-[#241912]/85 border backdrop-blur-md shadow-xl flex items-center gap-3 pointer-events-none"
              style={{
                borderColor: `${config.accentColor}40`,
              }}
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{
                  backgroundColor: `${config.accentColor}26`,
                  color: config.accentColor,
                }}
              >
                <Coffee className="w-4 h-4" />
              </div>
              <div>
                <span
                  className="text-[10px] uppercase tracking-widest font-semibold block"
                  style={{ color: config.accentColor }}
                >
                  {activeSeason === 'festive'
                    ? 'Winter Holiday Lot'
                    : activeSeason === 'summer'
                    ? 'Kyoto 12h Cold Drip'
                    : 'Direct Farm Lots'}
                </span>
                <span className="text-xs font-serif-luxury text-[#FAF7F2]">
                  {activeSeason === 'festive'
                    ? 'Kashmiri Kahwa & Chicory'
                    : activeSeason === 'summer'
                    ? 'Chilled Kaapi Tonic'
                    : 'Ethiopia & Chikmagalur'}
                </span>
              </div>
            </motion.div>

          </div>

        </div>
      </div>

      {/* Subtle Scroll Down Indicator */}
      <a
        href="#introduction"
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-[#A69382] hover:text-[#D4A373] transition-colors group cursor-pointer"
        aria-label="Scroll to introduction"
      >
        <span className="text-[9px] uppercase tracking-[0.25em] font-semibold">
          Discover
        </span>
        <ArrowDown className="w-3.5 h-3.5 animate-bounce group-hover:translate-y-0.5 transition-transform" />
      </a>
    </section>
  );
};
