import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Instagram, Facebook, Sparkles, MapPin, Phone, Clock, ArrowRight } from 'lucide-react';

interface FooterProps {
  onOpenQuickMenu?: () => void;
}

export const Footer: React.FC<FooterProps> = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navPages = [
    { name: 'Home', path: '/' },
    { name: 'Menu Booklet', path: '/menu' },
    { name: 'Heritage & Story', path: '/story' },
    { name: 'Atmosphere & Design', path: '/atmosphere' },
    { name: 'Visual Gallery', path: '/gallery' },
    { name: 'Guest Reviews & Press', path: '/reviews' },
    { name: 'Visit & Hours', path: '/visit' },
  ];

  return (
    <footer className="bg-[#18110B] text-[#FAF7F2] border-t border-[#2C1D13] pt-16 sm:pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-[#2C1D13]">
          
          {/* Brand Info & Monogram */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="flex items-center gap-3 group inline-flex">
              <div className="w-10 h-10 rounded-full bg-[#D4A373]/20 border border-[#D4A373]/60 flex items-center justify-center text-[#D4A373] group-hover:scale-105 transition-transform duration-300">
                <span className="font-serif-luxury font-bold text-xl">M</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-serif-luxury tracking-wide font-medium text-[#FAF7F2]">
                  Maison Dorée
                </span>
                <span className="text-[9px] uppercase tracking-[0.25em] text-[#D4A373] font-semibold -mt-0.5">
                  Artisan Café & Pâtisserie
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-[#BFAEA0] font-light leading-relaxed max-w-sm">
              An architectural coffee atelier and French viennoiserie bakery celebrating 72-hour slow cold fermentation, single-origin roasts, and unhurried morning hospitality.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#261A12] hover:bg-[#D4A373] text-[#D4C3B3] hover:text-[#18110B] flex items-center justify-center transition-colors border border-[#3E2B1E]"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#261A12] hover:bg-[#D4A373] text-[#D4C3B3] hover:text-[#18110B] flex items-center justify-center transition-colors border border-[#3E2B1E]"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#261A12] hover:bg-[#D4A373] text-[#D4C3B3] hover:text-[#18110B] flex items-center justify-center transition-colors border border-[#3E2B1E]"
                aria-label="TikTok"
              >
                <span className="text-xs font-bold font-serif-luxury">TK</span>
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#D4A373]">
              Atelier Pages
            </h4>
            <ul className="space-y-2.5">
              {navPages.map((page) => (
                <li key={page.name}>
                  <Link
                    to={page.path}
                    className="text-xs sm:text-sm text-[#C4B2A3] hover:text-[#D4A373] transition-colors font-light flex items-center gap-1.5"
                  >
                    <span>{page.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Information & Hours */}
          <div className="lg:col-span-5 space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#D4A373]">
              Location & Hospitality
            </h4>
            
            <div className="space-y-3 text-xs sm:text-sm text-[#C4B2A3] font-light">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4A373] shrink-0 mt-0.5" />
                <span>42/1, 12th Main Road, HAL 2nd Stage, Indiranagar, Bengaluru 560038</span>
              </div>
              
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#D4A373] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[#FAF7F2]">Mon – Fri: 7:00 AM – 9:00 PM</span>
                  <span className="block text-[#FAF7F2]">Sat – Sun: 8:00 AM – 10:00 PM</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#D4A373] shrink-0 mt-0.5" />
                <span>+91 (080) 4123-8900</span>
              </div>
            </div>

            {/* Daily Hearth Note */}
            <div className="p-4 rounded-2xl bg-[#241710] border border-[#3A271B] mt-4 flex items-center justify-between gap-3">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-[#D4A373] font-semibold block">
                  Daily Fresh Promise
                </span>
                <p className="text-xs text-[#A69484] font-light mt-0.5">
                  All items baked fresh from scratch every morning at dawn.
                </p>
              </div>
              <Link
                to="/visit"
                className="px-3 py-1.5 rounded-full bg-[#D4A373]/15 text-[#D4A373] hover:bg-[#D4A373] hover:text-[#18110B] text-[10px] font-semibold uppercase tracking-wider transition-colors shrink-0"
              >
                Plan Visit
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8C7A6B]">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <p>© 2026 Maison Dorée Atelier. All Rights Reserved.</p>
            <span className="hidden sm:inline text-[#3E2B1E]">•</span>
            <p className="text-[#A69484] font-medium">
              Designed by Failed4 with 💛
            </p>
          </div>

          <div className="flex items-center gap-6">
            <Link to="/story" className="hover:text-[#D4A373] transition-colors">Our Craft</Link>
            <Link to="/visit" className="hover:text-[#D4A373] transition-colors">Find Us</Link>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 text-[#D4A373] hover:text-[#FAF7F2] transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
