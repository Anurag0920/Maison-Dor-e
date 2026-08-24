import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Sparkles, MapPin, Clock, ArrowRight, BookOpen, Check, Snowflake, Sun } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ThemeToggle } from './ThemeToggle';
import { useSeasonTheme } from '../context/ThemeContext';

interface NavbarProps {
  onOpenQuickMenuModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuickMenuModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const { config, activeSeason, toastNotification, dismissToast } = useSeasonTheme();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Story & Craft', path: '/story' },
    { name: 'Atmosphere', path: '/atmosphere' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Visit Us', path: '/visit' },
  ];

  // Header background logic: solid on subpages or when scrolled
  const isSolidHeader = !isHomePage || isScrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isSolidHeader
            ? 'bg-[#FAF7F2]/95 backdrop-blur-md shadow-sm border-b border-[#E8DCCF]/80 py-3.5'
            : 'bg-gradient-to-b from-[#1C120B]/80 via-[#1C120B]/35 to-transparent py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center gap-3 group"
            id="brand-logo-link"
          >
            <div
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center group-hover:scale-105 transition-all duration-300 border"
              style={{
                backgroundColor: `${config.accentColor}26`,
                borderColor: `${config.accentColor}80`,
                color: config.accentColor,
              }}
            >
              <span className="font-serif-luxury font-bold text-lg sm:text-xl">M</span>
            </div>
            <div className="flex flex-col">
              <span
                className={`text-xl sm:text-2xl font-serif-luxury tracking-wide font-medium transition-colors ${
                  isSolidHeader ? 'text-[#241D17]' : 'text-[#FAF6F0]'
                }`}
              >
                Maison Dorée
              </span>
              <span
                className="text-[9px] uppercase tracking-[0.25em] font-semibold -mt-0.5 transition-colors"
                style={{
                  color: isSolidHeader ? '#8C6D52' : config.accentColor,
                }}
              >
                Café & Pâtisserie
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `text-xs uppercase tracking-[0.16em] font-medium transition-all relative py-1 ${
                    isActive
                      ? isSolidHeader
                        ? 'text-[#966B43] font-semibold'
                        : 'text-[#FFFFFF] font-semibold'
                      : isSolidHeader
                      ? 'text-[#5C4A3C] hover:text-[#966B43]'
                      : 'text-[#F3EDE2]/85 hover:text-[#FFFFFF]'
                  }`
                }
              >
                {({ isActive }) => (
                  <span className="relative">
                    {link.name}
                    {isActive && (
                      <motion.span
                        layoutId="activeNavIndicator"
                        className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full"
                        style={{ backgroundColor: config.accentColor }}
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right Action CTA & Theme Toggle */}
          <div className="hidden sm:flex items-center gap-3">
            <ThemeToggle variant="navbar" />

            <Link
              to="/menu"
              id="navbar-menu-page-btn"
              style={{
                backgroundColor: isSolidHeader ? '#2E2018' : config.accentColor,
                color: isSolidHeader ? '#FAF6F0' : '#1A1009',
              }}
              className="px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 flex items-center gap-2 hover:brightness-110 shadow-md"
            >
              <span>Explore Menu</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Hamburger Toggle & Theme Icon */}
          <div className="flex items-center gap-2 lg:hidden">
            <div className="sm:hidden">
              <ThemeToggle variant="compact" />
            </div>
            <button
              id="navbar-mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-full transition-colors ${
                isSolidHeader
                  ? 'text-[#2E2018] hover:bg-[#EFE5D8]'
                  : 'text-[#FAF6F0] hover:bg-white/10'
              }`}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Floating Global Season Toast Notification */}
      <AnimatePresence>
        {toastNotification && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-6 right-6 z-50 max-w-md bg-[#20150E]/98 border backdrop-blur-xl text-[#FAF7F2] p-4 rounded-2xl shadow-2xl flex items-start gap-3"
            style={{ borderColor: `${config.accentColor}66` }}
          >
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
            <div className="flex-1 min-w-0">
              <span
                className="text-[10px] uppercase tracking-widest font-semibold block"
                style={{ color: config.accentColor }}
              >
                Seasonal Mood Shift
              </span>
              <p className="text-xs text-[#EAD8C7] font-light leading-relaxed mt-0.5">
                {toastNotification}
              </p>
            </div>
            <button
              onClick={dismissToast}
              className="text-[#968272] hover:text-[#FAF7F2] p-1 rounded"
              aria-label="Dismiss toast"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-30 bg-[#211710]/98 backdrop-blur-2xl lg:hidden flex flex-col justify-between pt-24 pb-8 px-6 text-[#FAF6F0] overflow-y-auto"
          >
            <div className="space-y-4 text-center">
              <span
                className="text-xs uppercase tracking-[0.3em] font-semibold block mb-2"
                style={{ color: config.accentColor }}
              >
                Pages & Explorations
              </span>
              <div className="flex flex-col space-y-2">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.name}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `text-2xl font-serif-luxury py-2 transition-colors ${
                        isActive
                          ? 'font-medium'
                          : 'text-[#F4ECE3] hover:text-[#FAF6F0]'
                      }`
                    }
                    style={({ isActive }) =>
                      isActive ? { color: config.accentColor } : {}
                    }
                  >
                    {link.name}
                  </NavLink>
                ))}
              </div>

              {/* Mobile Seasonal Atmosphere Switcher */}
              <div className="pt-4 text-left">
                <ThemeToggle variant="drawer" />
              </div>
            </div>

            <div className="space-y-4 pt-6 border-t border-[#3D2C20]">
              <Link
                to="/menu"
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  backgroundColor: config.accentColor,
                  color: '#1C120B',
                }}
                className="w-full py-3.5 rounded-full font-semibold uppercase tracking-wider text-xs flex items-center justify-center gap-2 shadow-lg"
              >
                <span>View Full Menu</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <div className="flex items-center justify-center gap-6 text-xs text-[#BFAEA0]">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" style={{ color: config.accentColor }} />
                  <span>Open Daily 7:00 AM</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" style={{ color: config.accentColor }} />
                  <span>12th Main, Indiranagar</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
