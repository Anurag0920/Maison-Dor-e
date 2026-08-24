import React, { useState, useRef, useEffect } from 'react';
import { useSeasonTheme, SeasonTheme } from '../context/ThemeContext';
import { Sparkles, Sun, Snowflake, Compass, Check, ChevronDown, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ThemeToggle: React.FC<{ variant?: 'navbar' | 'compact' | 'drawer' }> = ({
  variant = 'navbar',
}) => {
  const { selectedTheme, activeSeason, setTheme, config, isAuto } = useSeasonTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const themeOptions: {
    id: SeasonTheme;
    label: string;
    description: string;
    colorHex: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'auto',
      label: 'Auto (Calendar)',
      description: `Synced with date: currently ${config.name}`,
      colorHex: config.accentColor,
      icon: <Compass className="w-3.5 h-3.5 text-[#E8C29D]" />,
    },
    {
      id: 'festive',
      label: 'Festive & Holiday',
      description: 'Warm spices, saffron glow & holiday notes',
      colorHex: '#E67E22',
      icon: <Snowflake className="w-3.5 h-3.5 text-[#E67E22]" />,
    },
    {
      id: 'summer',
      label: 'Summer Refresh',
      description: 'Sunlit mornings, Kyoto cold drips & botanical vibes',
      colorHex: '#FF7A38',
      icon: <Sun className="w-3.5 h-3.5 text-[#FF7A38]" />,
    },
    {
      id: 'classic',
      label: 'Atelier Classic',
      description: 'Timeless Parisian brass & rich espresso tones',
      colorHex: '#D4A373',
      icon: <Sparkles className="w-3.5 h-3.5 text-[#D4A373]" />,
    },
  ];

  const getCurrentIcon = () => {
    if (activeSeason === 'festive') return <Snowflake className="w-3.5 h-3.5 text-[#E67E22]" />;
    if (activeSeason === 'summer') return <Sun className="w-3.5 h-3.5 text-[#FF7A38]" />;
    return <Sparkles className="w-3.5 h-3.5 text-[#D4A373]" />;
  };

  if (variant === 'drawer') {
    return (
      <div className="w-full bg-[#2A1D15] rounded-2xl p-4 border border-[#3E2C20]">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase tracking-widest text-[#D4A373] font-semibold">
              Seasonal Atmosphere
            </span>
            {isAuto && (
              <span className="text-[9px] uppercase px-2 py-0.5 rounded-full bg-[#D4A373]/20 text-[#E8C29D]">
                Auto
              </span>
            )}
          </div>
          <span
            className="text-xs font-semibold px-2 py-0.5 rounded-full text-black"
            style={{ backgroundColor: config.accentColor }}
          >
            {config.name}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {themeOptions.map((opt) => {
            const isSelected = selectedTheme === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => setTheme(opt.id)}
                className={`px-3 py-2 rounded-xl text-left text-xs font-medium flex items-center gap-2 transition-all ${
                  isSelected
                    ? 'text-[#1A1009] font-bold shadow-md'
                    : 'bg-[#1C120B]/60 text-[#D1C0B0] hover:bg-[#1C120B] hover:text-[#FAF6F0]'
                }`}
                style={isSelected ? { backgroundColor: opt.colorHex } : {}}
              >
                {opt.icon}
                <span className="truncate">{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="relative inline-block" ref={dropdownRef}>
      <button
        id="season-theme-toggle-btn"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/15 dark:bg-black/20 border border-white/20 backdrop-blur-md text-xs text-inherit transition-all duration-300 shadow-sm"
        aria-label="Change seasonal atmosphere"
        title={`Seasonal Atmosphere: ${config.name} (${selectedTheme})`}
      >
        <span className="flex items-center justify-center">{getCurrentIcon()}</span>
        <span className="hidden sm:inline font-medium text-xs tracking-wide">
          {config.name}
        </span>
        {isAuto && (
          <span className="hidden md:inline-block text-[9px] uppercase tracking-wider px-1.5 py-0.2 rounded bg-white/15 text-[#FAF6F0]">
            Auto
          </span>
        )}
        <ChevronDown
          className={`w-3 h-3 transition-transform duration-300 opacity-70 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 mt-2 w-72 sm:w-80 rounded-2xl bg-[#211710]/98 backdrop-blur-xl border border-white/15 p-2 shadow-2xl z-50 text-[#FAF6F0]"
          >
            <div className="px-3 py-2 border-b border-[#3D2C20] mb-1">
              <div className="flex items-center justify-between">
                <span
                  className="text-[10px] uppercase tracking-[0.2em] font-semibold block"
                  style={{ color: config.accentColor }}
                >
                  Atelier Seasonal Mood
                </span>
                <span className="text-[10px] text-[#C4B2A3]">Active: {config.name}</span>
              </div>
              <p className="text-[11px] text-[#A69382] font-light mt-0.5">
                Shifts palettes, hero vibes, and featured culinary creations
              </p>
            </div>

            <div className="space-y-1.5">
              {themeOptions.map((option) => {
                const isSelected = selectedTheme === option.id;
                return (
                  <button
                    key={option.id}
                    onClick={() => {
                      setTheme(option.id);
                      setIsOpen(false);
                    }}
                    className={`w-full px-3 py-2.5 rounded-xl flex items-start gap-3 text-left transition-all ${
                      isSelected
                        ? 'bg-white/10 border text-[#FAF6F0] shadow-md'
                        : 'hover:bg-white/5 text-[#D1C0B0] hover:text-[#FAF6F0] border border-transparent'
                    }`}
                    style={
                      isSelected
                        ? { borderColor: option.colorHex }
                        : {}
                    }
                  >
                    <div
                      className="mt-0.5 p-1.5 rounded-lg bg-black/40 border border-white/10 shrink-0"
                    >
                      {option.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-serif-luxury font-semibold text-[#FAF6F0]">
                          {option.label}
                        </span>
                        {isSelected && (
                          <span
                            className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded"
                            style={{ backgroundColor: option.colorHex, color: '#1A1009' }}
                          >
                            Active
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-[#A69382] font-light truncate mt-0.5">
                        {option.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
