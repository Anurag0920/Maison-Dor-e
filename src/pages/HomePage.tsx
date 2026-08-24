import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { Marquee } from '../components/Marquee';
import { Introduction } from '../components/Introduction';
import { SignatureProducts } from '../components/SignatureProducts';
import { SignatureExperience } from '../components/SignatureExperience';
import { ArtisanProcess } from '../components/ArtisanProcess';
import { Atmosphere } from '../components/Atmosphere';
import { Reviews } from '../components/Reviews';
import { VisitUs } from '../components/VisitUs';
import { FinalCTA } from '../components/FinalCTA';
import { Product } from '../types';
import { ArrowRight, Sparkles, BookOpen, Clock, Coffee } from 'lucide-react';
import { motion } from 'motion/react';

interface HomePageProps {
  onSelectProduct: (product: Product) => void;
  onOpenQuickMenu: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onSelectProduct,
  onOpenQuickMenu
}) => {
  const navigate = useNavigate();

  return (
    <div className="animate-fade-in">
      {/* 1. Hero Section with 3D WebGL Canvas */}
      <Hero
        onExploreMenu={() => navigate('/menu')}
        onVisitUs={() => navigate('/visit')}
      />

      {/* 2. Continuous Luxury Marquee */}
      <Marquee />

      {/* 3. Brand Introduction & Philosophy */}
      <Introduction />

      {/* 4. Signature Products Showcase */}
      <SignatureProducts
        onSelectProduct={onSelectProduct}
        onExploreMenu={() => navigate('/menu')}
      />

      {/* 5. Menu Teaser Banner */}
      <section className="py-14 bg-[#231810] text-[#FAF7F2] border-y border-[#3E2B1E] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#D4A373] font-semibold flex items-center justify-center md:justify-start gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Full Atelier Selection</span>
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif-luxury font-medium text-[#FAF7F2]">
              Explore 30+ Single-Origin Coffees & Fresh Pastries
            </h3>
            <p className="text-xs sm:text-sm text-[#C4B2A3] font-light">
              From our 7:00 AM dawn bake schedule to Kyoto-style cold drips and savory brunch tartines.
            </p>
          </div>

          <Link
            to="/menu"
            id="home-explore-full-menu-btn"
            className="px-8 py-3.5 rounded-full bg-[#D4A373] text-[#1E130B] hover:bg-[#E2B78C] font-semibold text-xs uppercase tracking-widest transition-all duration-300 shadow-xl shadow-[#D4A373]/20 flex items-center gap-2 shrink-0 group"
          >
            <span>Open Menu Booklet</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* 6. Signature Sensory Experience (Cinematic Parallax) */}
      <SignatureExperience />

      {/* 7. Artisan Process (Four Pillars) */}
      <ArtisanProcess />

      {/* 8. Café Atmosphere & Architecture */}
      <Atmosphere />

      {/* 9. Guest Testimonials */}
      <Reviews />

      {/* 10. Visit Us & Hours Overview */}
      <VisitUs onOpenMenu={() => navigate('/menu')} />

      {/* 11. Final Cinematic Call-to-Action */}
      <FinalCTA
        onVisitClick={() => navigate('/visit')}
        onExploreMenu={() => navigate('/menu')}
      />
    </div>
  );
};
