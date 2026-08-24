import React, { useState } from 'react';
import { ATMOSPHERE_GALLERY } from '../data/mockData';
import { Sparkles, Sun, Moon, Volume2, Wifi, Coffee, Compass, Check, ArrowRight, Snowflake, Trees } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useSeasonTheme } from '../context/ThemeContext';
import { ThemeToggle } from '../components/ThemeToggle';

export const AtmospherePage: React.FC = () => {
  const [activeSpaceIdx, setActiveSpaceIdx] = useState(0);
  const { config, activeSeason, selectedTheme } = useSeasonTheme();

  const SPACES = [
    ...ATMOSPHERE_GALLERY,
    {
      title: 'The Heated Outdoor Courtyard',
      description: 'Lush olive trees, heated limestone flooring, and open-air seating for crisp morning coffee with your pet.',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop',
      tag: 'Open-Air Living'
    }
  ];

  const materialStudies = [
    {
      name: 'Honed Italian Travertine',
      origin: 'Tuscany, Italy',
      role: 'Main Espresso Bar & Tabletops',
      detail: 'Warm, porous natural limestone with tactile matte texture that softens acoustic reverberation.'
    },
    {
      name: 'French Solid White Oak',
      origin: 'Burgundy Forests',
      role: 'Bespoke Millwork & Shelving',
      detail: 'Sustainably harvested oak finished with organic beeswax to release a gentle woody fragrance.'
    },
    {
      name: 'Loomed Natural Linen',
      origin: 'Normandy Weavers',
      role: 'Banquettes & Window Drapes',
      detail: 'Heavy unbleached flax linen offering comfortable softness for unhurried conversations and reading.'
    },
    {
      name: 'Acoustic Sound Sculpting',
      origin: 'Bespoke Engineering',
      role: 'Atmospheric Serenity',
      detail: 'Hidden micro-perforated ceiling panels calibrated to maintain a serene, intimate conversational volume.'
    }
  ];

  const dayMoods = [
    {
      time: '07:00 AM – 11:30 AM',
      title: 'Morning Golden Hour',
      atmosphere: 'Abundant natural morning light flooding through the glass atrium. Soft acoustic piano and the gentle hiss of morning steam wands.',
      icon: Sun
    },
    {
      time: '12:00 PM – 04:30 PM',
      title: 'Afternoon Sunlight & Leisure',
      atmosphere: 'Warm ambient glow, subtle bossa nova and cool jazz, ideal for reading, quiet remote laptops, and pastry tastings.',
      icon: Compass
    },
    {
      time: '05:00 PM – 09:00 PM',
      title: 'Evening Amber Glow',
      atmosphere: 'Dimmed amber sconces, low-tempo vinyl records on turntable, accompanied by hot artisan chocolates and warm madeleines.',
      icon: Moon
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
            <span>Architecture & Atmosphere</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-serif-luxury font-medium text-[#241D17] tracking-tight"
          >
            A Sanctuary Built for Stillness
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-sm sm:text-base text-[#614F42] font-light max-w-2xl mx-auto mt-4 leading-relaxed"
          >
            We designed Maison Dorée not merely as a bakery, but as an architectural refuge from the city's noise—where tactile materials, gentle acoustics, and natural light invite presence.
          </motion.p>
        </div>

        {/* Featured Space Tour Component */}
        <div className="mb-24">
          
          {/* Space Selector Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-6">
            {SPACES.map((space, idx) => (
              <button
                key={space.title}
                onClick={() => setActiveSpaceIdx(idx)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer border ${
                  activeSpaceIdx === idx
                    ? 'bg-[#2E2018] text-[#FAF6F0] border-[#2E2018] shadow-md'
                    : 'bg-[#FCFAF7] text-[#614D3E] border-[#E8DCCF] hover:bg-[#F2E8DC]'
                }`}
              >
                {space.title}
              </button>
            ))}
          </div>

          {/* Active Space Hero Card */}
          <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border border-[#E2D2C0] bg-[#241912] aspect-[16/9] max-h-[580px]">
            <img
              key={SPACES[activeSpaceIdx].image}
              src={SPACES[activeSpaceIdx].image}
              alt={SPACES[activeSpaceIdx].title}
              className="w-full h-full object-cover animate-fade-in"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

            <div className="absolute bottom-6 sm:bottom-12 left-6 sm:left-12 right-6 sm:right-12 text-white">
              <span className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-[#2E2018]/90 text-[#D4A373] border border-[#D4A373]/40 backdrop-blur-md inline-block mb-2">
                {SPACES[activeSpaceIdx].tag}
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif-luxury font-medium text-[#FAF7F2]">
                {SPACES[activeSpaceIdx].title}
              </h2>
              <p className="text-xs sm:text-base text-[#D4C3B3] font-light max-w-xl mt-2 leading-relaxed">
                {SPACES[activeSpaceIdx].description}
              </p>
            </div>
          </div>

          {/* Mini-Thumbnails Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mt-6">
            {SPACES.map((item, idx) => (
              <div
                key={idx}
                onClick={() => setActiveSpaceIdx(idx)}
                className={`p-3 rounded-2xl cursor-pointer transition-all border ${
                  activeSpaceIdx === idx
                    ? 'bg-[#F2E8DC] border-[#966B43] shadow-md'
                    : 'bg-[#FCFAF7] border-[#E8DCCF] hover:bg-[#F8F1E7]'
                }`}
              >
                <div className="h-20 rounded-xl overflow-hidden mb-2 bg-[#211710]">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <h4 className="text-xs font-serif-luxury font-semibold text-[#2E2018] truncate">
                  {item.title}
                </h4>
                <span className="text-[10px] text-[#8C7A6B] uppercase tracking-wider block mt-0.5">
                  {item.tag}
                </span>
              </div>
            ))}
          </div>

        </div>

        {/* Tactile Materials Palette Section */}
        <div className="mb-24 p-8 sm:p-12 rounded-[2.5rem] bg-[#FCFAF7] border border-[#E8DCCF] shadow-sm">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-[0.2em] text-[#966B43] font-semibold block mb-2">
              Material Palette
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif-luxury font-medium text-[#241D17]">
              The Language of Natural Elements
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {materialStudies.map((mat, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#F8F1E7] border border-[#E5D7C7] flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#966B43] font-semibold block mb-1">
                    {mat.origin}
                  </span>
                  <h3 className="text-base font-serif-luxury font-semibold text-[#241D17] mb-1">
                    {mat.name}
                  </h3>
                  <span className="text-xs font-serif-luxury italic text-[#8C7A6B] block mb-3">
                    {mat.role}
                  </span>
                  <p className="text-xs text-[#614F42] font-light leading-relaxed">
                    {mat.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Daylight & Music Moods Breakdown */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-[0.2em] text-[#966B43] font-semibold block mb-2">
              The Daily Arc
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif-luxury font-medium text-[#241D17]">
              Shifting Daylight & Sonic Moods
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {dayMoods.map((mood, idx) => {
              const Icon = mood.icon;
              return (
                <div
                  key={idx}
                  className="p-8 rounded-3xl bg-[#241A12] text-[#FAF7F2] border border-[#3D2B1E] shadow-xl flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-2xl bg-[#D4A373]/20 text-[#D4A373] flex items-center justify-center mb-5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#D4A373] font-semibold block mb-1">
                      {mood.time}
                    </span>
                    <h3 className="text-xl font-serif-luxury font-medium text-[#FAF7F2] mb-3">
                      {mood.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#C4B2A3] font-light leading-relaxed">
                      {mood.atmosphere}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Seasonal Atmosphere & Lighting Transition */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24 p-8 sm:p-10 rounded-3xl bg-[#20150E] text-[#FAF7F2] border border-[#3E2A1C] shadow-2xl relative overflow-hidden"
        >
          <div
            className="absolute top-0 right-0 w-96 h-96 rounded-full blur-[100px] pointer-events-none transition-colors duration-700"
            style={{
              backgroundColor: `${config.accentColor}26`,
            }}
          />

          <div className="relative z-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#3D2C20]">
              <div>
                <span
                  className="text-xs uppercase tracking-[0.2em] font-semibold flex items-center gap-2 mb-2"
                  style={{ color: config.accentColor }}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Seasonal Curation • {config.name}</span>
                </span>
                <h2 className="text-2xl sm:text-4xl font-serif-luxury font-medium text-[#FAF7F2]">
                  How Our Space Evolves Through the Year
                </h2>
              </div>

              {/* In-page Season Selector */}
              <div className="flex items-center gap-2">
                <ThemeToggle />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
              <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
                <span className="text-[10px] uppercase tracking-widest text-[#D4A373] font-semibold block mb-1">
                  Lighting & Tone
                </span>
                <h3 className="text-base font-serif-luxury font-semibold text-[#FAF7F2] mb-2">
                  {activeSeason === 'festive'
                    ? '2400K Candlelight & Amber Hearth'
                    : activeSeason === 'summer'
                    ? 'Natural Skylight & Shaded Linen'
                    : '2700K Warm Golden Diffusion'}
                </h3>
                <p className="text-xs text-[#C4B2A3] font-light leading-relaxed">
                  {activeSeason === 'festive'
                    ? 'Soft flickering table lanterns and deep brass glow create cozy corners during crisp winter evenings in Indiranagar.'
                    : activeSeason === 'summer'
                    ? 'Airy open sunrooms with chilled botanical misting on the terrace and breezy shaded pergolas.'
                    : 'Balanced warm illumination tuned to harmonize with natural sunlight filtering through our courtyard atrium.'}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
                <span className="text-[10px] uppercase tracking-widest text-[#D4A373] font-semibold block mb-1">
                  Botanicals & Scents
                </span>
                <h3 className="text-base font-serif-luxury font-semibold text-[#FAF7F2] mb-2">
                  {activeSeason === 'festive'
                    ? 'Cinnamon, Dried Citrus & Pine'
                    : activeSeason === 'summer'
                    ? 'Jasmine, Lemongrass & Fresh Fig'
                    : 'Roasted Single-Origin Coffee & Beeswax'}
                </h3>
                <p className="text-xs text-[#C4B2A3] font-light leading-relaxed">
                  {activeSeason === 'festive'
                    ? 'Handmade holiday wreaths and simmering spices welcoming every guest at the grand oak threshold.'
                    : activeSeason === 'summer'
                    ? 'Potted jasmine, blooming bougainvillea, and chilled botanical waters for a refreshing retreat.'
                    : 'Natural notes of slow-baking brioche and freshly extracted single-origin espresso.'}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
                <span className="text-[10px] uppercase tracking-widest text-[#D4A373] font-semibold block mb-1">
                  Acoustic Atmosphere
                </span>
                <h3 className="text-base font-serif-luxury font-semibold text-[#FAF7F2] mb-2">
                  {activeSeason === 'festive'
                    ? 'Warm Vinyl Jazz & Classical Strings'
                    : activeSeason === 'summer'
                    ? 'Upbeat Bossa Nova & Acoustic Grooves'
                    : 'Gentle Piano & Ambient Soundscapes'}
                </h3>
                <p className="text-xs text-[#C4B2A3] font-light leading-relaxed">
                  {activeSeason === 'festive'
                    ? 'Holiday acoustic selections spinning softly on analog turntables by the reading fireplace.'
                    : activeSeason === 'summer'
                    ? 'Breezy rhythms curated for relaxed afternoon conversations and refreshing iced kaapi sessions.'
                    : 'Micro-calibrated acoustics ensuring your conversation remains effortless and private.'}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Guest Amenities Bar */}
        <div className="p-8 rounded-3xl bg-[#EDE2D5] border border-[#DFCFC0] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-xs uppercase tracking-widest text-[#7A5638] font-semibold">
              Patron Comforts
            </span>
            <h4 className="text-lg font-serif-luxury font-semibold text-[#241D17]">
              High-Speed Fiber Wi-Fi • Dog-Friendly Terrace • Filtered Water Stations
            </h4>
          </div>

          <Link
            to="/visit"
            className="px-6 py-3 rounded-full bg-[#2E2018] text-[#FAF6F0] hover:bg-[#433024] text-xs font-semibold uppercase tracking-wider transition-colors shrink-0"
          >
            Find Our Location
          </Link>
        </div>

      </div>
    </div>
  );
};
