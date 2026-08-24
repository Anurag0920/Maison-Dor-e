import React, { useState } from 'react';
import { PROCESS_STEPS, FARM_PARTNERS, TEAM_MEMBERS } from '../data/mockData';
import { Sparkles, Check, Heart, Award, ShieldCheck, MapPin, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';

export const StoryPage: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  const timeline = [
    {
      year: '2014',
      title: 'The Parisian Apprenticeship',
      description: 'Founders Laurent Mercier and Maya Lindqvist begin their craft in a small 6th-arrondissement stone cellar, capturing a wild sourdough culture that remains alive in every loaf today.'
    },
    {
      year: '2018',
      title: '72-Hour Cold Fermentation Method',
      description: 'Pioneered our signature multi-stage temperature drop protocol, creating the distinctive 27-layer honeycomb lamination that became our hallmark.'
    },
    {
      year: '2022',
      title: 'Indiranagar Flagship Atelier',
      description: 'Opened our flagship architectural café on 12th Main in Bengaluru, featuring custom French stone hearth decks, travertine stone bars, lush courtyard trees, and an unhurried morning space.'
    },
    {
      year: '2026',
      title: '100% Direct Terroir Sourcing',
      description: 'Formalized direct-trade partnerships with regenerative single-origin coffee farms and organic heritage flour millers in France and Ethiopia.'
    }
  ];

  const qualityCharter = [
    {
      title: 'Zero Artificial Additives',
      description: 'We use no dough conditioners, artificial leaveners, or synthetic flavorings. Only stone-ground flour, sea salt, mountain water, and wild levain.'
    },
    {
      title: '72-Hour Minimum Cold Rest',
      description: 'Every laminated pastry dough rests under precise humidity control for three full days, allowing starch breakdown for effortless digestion and golden caramel crust.'
    },
    {
      title: 'Direct-Trade Terroir Coffees',
      description: 'Our beans are purchased at double fair-trade minimums directly from generational growers who champion regenerative agroforestry.'
    },
    {
      title: 'Freshly Baked Every Morning at Dawn',
      description: 'We fire our stone deck ovens at 4:00 AM. Nothing is ever reheated or held overnight—excess morning loaves are donated to local food pantries.'
    }
  ];

  return (
    <div className="pt-28 pb-24 sm:pb-32 bg-[#FAF8F5] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Navigation */}
        <Breadcrumbs />

        {/* Page Hero Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EDE2D5] text-[#7A5638] text-xs uppercase tracking-[0.2em] font-semibold mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#966B43]" />
            <span>Heritage & Philosophy</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-serif-luxury font-medium text-[#241D17] tracking-tight"
          >
            The Art of Slowness & Terroir
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-sm sm:text-base text-[#614F42] font-light max-w-2xl mx-auto mt-4 leading-relaxed"
          >
            In a fast-paced world, we choose the deliberate path. We believe genuine culinary beauty requires unhurried patience, reverent sourcing, and deep respect for traditional handcraft.
          </motion.p>
        </div>

        {/* Cinematic Dual-Image Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-6"
          >
            <span className="text-xs uppercase tracking-[0.25em] text-[#966B43] font-semibold block">
              Our Founding Belief
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif-luxury font-medium text-[#241D17]">
              “Flour, water, time, and heat—when elevated by care, become poetry.”
            </h2>
            <p className="text-sm sm:text-base text-[#614F42] font-light leading-relaxed">
              Maison Dorée began with a simple yet uncompromising realization: modern industrial baking had sacrificed aroma, digestion, and soul in the name of speed. We set out to build an atelier where time is honored as the primary ingredient.
            </p>
            <p className="text-sm sm:text-base text-[#614F42] font-light leading-relaxed">
              Every morning when our team opens the doors at dawn, the aromas of roasted Ethiopian coffees and stone-baked butter pastries fill the air. It is our love letter to the neighborhood.
            </p>

            <div className="pt-4 flex items-center gap-8">
              <div>
                <span className="text-3xl font-serif-luxury font-bold text-[#966B43] block">12+</span>
                <span className="text-xs text-[#8C7A6B]">Years perfecting wild starters</span>
              </div>
              <div className="w-px h-10 bg-[#E2D2C0]" />
              <div>
                <span className="text-3xl font-serif-luxury font-bold text-[#966B43] block">72 hrs</span>
                <span className="text-xs text-[#8C7A6B]">Cold fermentation cycle</span>
              </div>
              <div className="w-px h-10 bg-[#E2D2C0]" />
              <div>
                <span className="text-3xl font-serif-luxury font-bold text-[#966B43] block">100%</span>
                <span className="text-xs text-[#8C7A6B]">Single-origin direct trade</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border border-[#E3D3C2] aspect-[4/3] bg-[#241A12]">
              <img
                src="https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1200&auto=format&fit=crop"
                alt="Artisan baker hand-scoring raw sourdough loaves"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-xs uppercase tracking-widest text-[#D4A373] font-semibold block mb-1">
                  Daily Morning Handcraft
                </span>
                <p className="text-sm font-serif-luxury italic text-[#FAF7F2]">
                  Hand-shaping each loaf and viennoiserie on seasoned French oak benches.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* The 10-Year Journey Timeline */}
        <div className="mb-28 p-8 sm:p-12 rounded-[2.5rem] bg-[#FCFAF7] border border-[#E8DCCF] shadow-sm">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-[0.2em] text-[#966B43] font-semibold block mb-2">
              Our Journey
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif-luxury font-medium text-[#241D17]">
              A Decade of Relentless Refinement
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {timeline.map((step, idx) => (
              <div
                key={step.year}
                className="p-6 rounded-2xl bg-[#F8F1E7] border border-[#E5D7C7] relative flex flex-col justify-between"
              >
                <div>
                  <span className="text-3xl font-serif-luxury font-bold text-[#966B43] block mb-2">
                    {step.year}
                  </span>
                  <h3 className="text-base font-serif-luxury font-semibold text-[#241D17] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[#614F42] font-light leading-relaxed">
                    {step.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#DECFC0] text-[10px] text-[#8C7A6B] uppercase tracking-wider font-semibold">
                  Milestone #{idx + 1}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* The 4-Pillar Craft Deep Dive */}
        <div className="mb-28">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-[0.2em] text-[#966B43] font-semibold block mb-2">
              Our Methodology
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif-luxury font-medium text-[#241D17]">
              The Four Pillars of Our Craft
            </h2>
            <p className="text-xs sm:text-sm text-[#614F42] font-light mt-2">
              Click through the four stages to understand the meticulous detail behind every cup and crumb.
            </p>
          </div>

          {/* Interactive Step Switcher */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
            {PROCESS_STEPS.map((s, idx) => (
              <button
                key={s.number}
                onClick={() => setActiveStep(idx)}
                className={`py-3.5 px-4 rounded-2xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer border ${
                  activeStep === idx
                    ? 'bg-[#2E2018] text-[#FAF6F0] border-[#2E2018] shadow-md'
                    : 'bg-[#FCFAF7] text-[#614D3E] border-[#E8DCCF] hover:bg-[#F2E8DC]'
                }`}
              >
                <span>{s.number}. {s.title}</span>
              </button>
            ))}
          </div>

          {/* Active Step Showcase Card */}
          <div className="bg-[#211710] rounded-[2.5rem] overflow-hidden text-[#FAF7F2] border border-[#3D2C20] shadow-2xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs uppercase tracking-[0.25em] text-[#D4A373] font-semibold">
                Stage {PROCESS_STEPS[activeStep].number} — {PROCESS_STEPS[activeStep].subtitle}
              </span>
              <h3 className="text-3xl sm:text-4xl font-serif-luxury font-medium text-[#FAF7F2]">
                {PROCESS_STEPS[activeStep].title}
              </h3>
              <p className="text-sm sm:text-base text-[#D4C3B3] font-light leading-relaxed">
                {PROCESS_STEPS[activeStep].description}
              </p>
              <div className="pt-4 flex items-center gap-2 text-xs text-[#E5D2C0]">
                <ShieldCheck className="w-4 h-4 text-[#D4A373]" />
                <span className="italic">{PROCESS_STEPS[activeStep].highlight}</span>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-2xl overflow-hidden aspect-[16/10] bg-[#160E08] border border-[#3E2B1E]">
              <img
                src={PROCESS_STEPS[activeStep].image}
                alt={PROCESS_STEPS[activeStep].title}
                className="w-full h-full object-cover animate-fade-in"
              />
            </div>
          </div>
        </div>

        {/* Direct Terroir Farm Partners */}
        <div className="mb-28">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-[0.2em] text-[#966B43] font-semibold block mb-2">
              Terroir & Sourcing
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif-luxury font-medium text-[#241D17]">
              Our Generational Farm Partners
            </h2>
            <p className="text-xs sm:text-sm text-[#614F42] font-light mt-2">
              Exceptional pastries and specialty coffee begin hundreds of miles away in regenerative soils.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FARM_PARTNERS.map((fp) => (
              <div
                key={fp.id}
                className="rounded-3xl overflow-hidden bg-[#FCFAF7] border border-[#E8DCCF] shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="h-44 overflow-hidden bg-[#241A12] relative">
                    <img
                      src={fp.image}
                      alt={fp.ingredient}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] uppercase font-semibold text-[#D4A373] border border-[#D4A373]/30">
                      {fp.badge}
                    </div>
                  </div>

                  <div className="p-6">
                    <span className="text-[10px] uppercase tracking-wider text-[#8C7A6B] font-semibold block mb-1">
                      {fp.region} • {fp.country}
                    </span>
                    <h3 className="text-lg font-serif-luxury font-semibold text-[#241D17] mb-1">
                      {fp.ingredient}
                    </h3>
                    <p className="text-xs text-[#966B43] font-medium mb-3">
                      {fp.partnerName}
                    </p>
                    <p className="text-xs text-[#614F42] font-light leading-relaxed">
                      {fp.story}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <div className="pt-3 border-t border-[#EBDCCF] text-[10px] text-[#8C7A6B] flex items-center gap-1">
                    <Check className="w-3 h-3 text-[#966B43]" />
                    <span>Verified Ethical Traceability</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Master Team Profiles */}
        <div className="mb-28">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-[0.2em] text-[#966B43] font-semibold block mb-2">
              The Artisans
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif-luxury font-medium text-[#241D17]">
              Meet Our Head Pâtissiers & Roasters
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="p-6 rounded-3xl bg-[#FCFAF7] border border-[#E8DCCF] text-center flex flex-col justify-between"
              >
                <div>
                  <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-5 border-4 border-[#EDE2D5] shadow-md bg-[#241A12]">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-serif-luxury font-semibold text-[#241D17]">
                    {member.name}
                  </h3>
                  <span className="text-xs font-serif-luxury italic text-[#966B43] block mt-0.5 mb-3">
                    {member.frenchTitle}
                  </span>
                  <p className="text-xs text-[#614F42] font-light leading-relaxed mb-4">
                    {member.bio}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#EBDCCF]">
                  <span className="text-[10px] uppercase tracking-wider text-[#8C7A6B] block">
                    Signature Focus
                  </span>
                  <span className="text-xs font-medium text-[#241D17]">
                    {member.signatureSpecialty}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quality Charter Pledge Box */}
        <div className="p-8 sm:p-12 rounded-[2.5rem] bg-[#2E2018] text-[#FAF7F2] border border-[#433024] shadow-2xl">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs uppercase tracking-[0.25em] text-[#D4A373] font-semibold block mb-2">
              Our Unwavering Promise
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif-luxury font-medium text-[#FAF7F2]">
              The Maison Dorée Quality Charter
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {qualityCharter.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#3D2C20]/80 border border-[#523C2C] flex items-start gap-4"
              >
                <div className="w-8 h-8 rounded-full bg-[#D4A373]/20 text-[#D4A373] flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-base font-serif-luxury font-semibold text-[#FAF7F2] mb-1">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#D1C1B3] font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 pt-6 border-t border-[#4A3728] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <span className="text-xs text-[#BFAEA0] font-light">
              Experience the difference in every fresh morning bake and extracted brew.
            </span>
            <Link
              to="/menu"
              className="px-6 py-3 rounded-full bg-[#D4A373] text-[#1A1009] hover:bg-[#E2B78C] text-xs font-semibold uppercase tracking-wider transition-colors shrink-0"
            >
              Explore Our Offerings
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};
