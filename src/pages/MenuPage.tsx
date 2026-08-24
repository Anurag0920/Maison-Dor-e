import React, { useState, useMemo } from 'react';
import { MENU_CATEGORIES, BAKING_SCHEDULE, SIGNATURE_PRODUCTS } from '../data/mockData';
import { MenuItem, Product } from '../types';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Sparkles, Search, Clock, Coffee, Flame, Check, Info, ArrowRight, Heart, Snowflake, Sun } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useSeasonTheme } from '../context/ThemeContext';

interface MenuPageProps {
  onSelectProduct: (product: Product) => void;
}

export const MenuPage: React.FC<MenuPageProps> = ({ onSelectProduct }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeScheduleTab, setActiveScheduleTab] = useState<number>(0);
  const { config, activeSeason } = useSeasonTheme();

  // Flatten all items with category name for unified filtering
  const allItems = useMemo(() => {
    return MENU_CATEGORIES.flatMap((cat) =>
      cat.items.map((item) => ({
        ...item,
        categoryName: cat.name,
        categoryId: cat.id
      }))
    );
  }, []);

  const filteredItems = useMemo(() => {
    return allItems.filter((item) => {
      // Category filter
      const matchesCategory =
        selectedCategory === 'all' || item.categoryId === selectedCategory;

      // Tag filter
      const matchesTag =
        selectedTag === 'all' ||
        (item.tags && item.tags.includes(selectedTag as any));

      // Search filter
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        (item.frenchName && item.frenchName.toLowerCase().includes(q)) ||
        item.description.toLowerCase().includes(q) ||
        (item.originOrRoast && item.originOrRoast.toLowerCase().includes(q));

      return matchesCategory && matchesTag && matchesSearch;
    });
  }, [allItems, selectedCategory, selectedTag, searchQuery]);

  // Convert a MenuItem to Product format for modal display if clicked
  const handleItemClick = (item: (typeof allItems)[0]) => {
    // Find if this exists in SIGNATURE_PRODUCTS or construct a product view
    const matchingProduct = SIGNATURE_PRODUCTS.find(
      (p) => p.name.toLowerCase() === item.name.toLowerCase()
    );

    if (matchingProduct) {
      onSelectProduct(matchingProduct);
    } else {
      // Create a full product instance
      const generatedProduct: Product = {
        id: item.id,
        name: item.name,
        frenchName: item.frenchName,
        category:
          item.categoryId === 'coffee'
            ? 'Specialty Coffee'
            : item.categoryId === 'pastries'
            ? 'Viennoiserie'
            : item.categoryId === 'cakes'
            ? 'Pâtisserie'
            : 'Viennoiserie',
        price: item.price,
        description: item.description,
        notes: item.tags || ['Artisan Preparation', 'Terroir Sourced'],
        pairing:
          item.categoryId === 'coffee'
            ? 'Pairs exquisitely with our morning Butter Croissant'
            : 'Pairs beautifully with our Single-Origin Ethiopian Pour-over',
        image:
          item.image ||
          'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=1000&auto=format&fit=crop',
        badge: item.tags?.[0] || 'Atelier Special'
      };
      onSelectProduct(generatedProduct);
    }
  };

  const categories = [
    { id: 'all', name: 'All Offerings' },
    { id: 'coffee', name: 'Specialty Coffee' },
    { id: 'pastries', name: 'Artisan Pastries' },
    { id: 'cakes', name: 'Fine Cakes & Tarts' },
    { id: 'desserts', name: 'Confections & Sweets' },
    { id: 'breakfast', name: 'Morning Table & Brunch' }
  ];

  const tags = ['all', 'Signature', 'Organic', 'GF', 'Vegan', 'Seasonal'];

  return (
    <div className="pt-28 pb-24 sm:pb-32 bg-[#FAF8F5] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Navigation */}
        <Breadcrumbs />

        {/* Page Hero Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EDE2D5] text-[#7A5638] text-xs uppercase tracking-[0.2em] font-semibold mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#966B43]" />
            <span>Curated Atelier Menu</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-serif-luxury font-medium text-[#241D17] tracking-tight"
          >
            Our Complete Menu Booklet
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-sm sm:text-base text-[#614F42] font-light max-w-2xl mx-auto mt-4"
          >
            Prepared daily from raw terroir ingredients. All sourdoughs and viennoiseries undergo 72-hour cold fermentation. Single-origin coffees roasted in micro-lots.
          </motion.p>
        </div>

        {/* Active Season Highlight Banner */}
        <motion.div
          key={`seasonal-banner-${activeSeason}`}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10 p-5 rounded-2xl bg-[#20150E] text-[#FAF7F2] border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg"
          style={{ borderColor: `${config.accentColor}4D` }}
        >
          <div className="flex items-center gap-3">
            <div
              className="p-2 rounded-xl text-black font-bold shrink-0"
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
                className="text-[10px] uppercase tracking-widest font-semibold block"
                style={{ color: config.accentGold }}
              >
                Active Atmosphere Mood • {config.name}
              </span>
              <p className="text-xs sm:text-sm text-[#E2D2C2] font-light mt-0.5">
                {config.festiveBanner}
              </p>
            </div>
          </div>

          <span
            className="text-xs font-semibold px-3 py-1.5 rounded-full text-black whitespace-nowrap self-end sm:self-auto shrink-0 shadow"
            style={{ backgroundColor: config.accentColor }}
          >
            {config.tagline}
          </span>
        </motion.div>

        {/* Dawn-to-Dusk Baking Schedule Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mb-14 p-6 sm:p-8 rounded-3xl bg-[#241A12] text-[#FAF7F2] border border-[#3E2C20] shadow-xl"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#3D2C20]">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4A373] font-semibold flex items-center gap-2">
                <Clock className="w-3.5 h-3.5" />
                <span>Daily Oven Schedule</span>
              </span>
              <h2 className="text-xl sm:text-2xl font-serif-luxury font-medium text-[#FAF7F2] mt-1">
                Fresh From the Hearth Timetable
              </h2>
            </div>
            <span className="text-xs text-[#C4B2A3] font-light italic">
              Arrive within 30 minutes of bake times for peak crispness & warmth
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            {BAKING_SCHEDULE.map((batch, idx) => (
              <div
                key={batch.time}
                onClick={() => setActiveScheduleTab(idx)}
                className={`p-4 rounded-2xl transition-all cursor-pointer border ${
                  activeScheduleTab === idx
                    ? 'bg-[#35251B] border-[#D4A373] shadow-md'
                    : 'bg-[#2B1E16] border-[#3E2C20] hover:bg-[#35251B]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-bold text-[#D4A373] font-serif-luxury">
                    {batch.time}
                  </span>
                  <span className="text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#1C120B] text-[#D4C3B3] border border-[#3D2B1E]">
                    {batch.status}
                  </span>
                </div>
                <h3 className="text-sm font-serif-luxury font-semibold text-[#FAF7F2] mb-1">
                  {batch.name}
                </h3>
                <p className="text-[11px] text-[#A69382] font-light line-clamp-2">
                  {batch.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Interactive Search & Filters Bar */}
        <div className="bg-[#FCFAF7] rounded-3xl p-6 sm:p-8 border border-[#E8DCCF] shadow-sm mb-12 space-y-6">
          
          {/* Top Row: Search Input */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8C7A6B]" />
            <input
              type="text"
              id="menu-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by item name, French title, flavor note, or coffee origin..."
              className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-[#F6EFE6] border border-[#E2D2C0] text-sm text-[#2E2018] placeholder-[#9C8A7B] focus:outline-none focus:border-[#966B43] transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#8C7A6B] hover:text-[#2E2018]"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {categories.map((cat) => (
              <button
                key={cat.id}
                id={`menu-cat-${cat.id}`}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#2E2018] text-[#FAF6F0] shadow-md shadow-[#2E2018]/15'
                    : 'bg-[#F2E8DC] text-[#614D3E] hover:bg-[#E9DDCF]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Dietary & Characteristic Tags Filter */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#EBDCCF]">
            <span className="text-xs font-semibold text-[#8C7A6B] mr-2">
              Dietary / Preference:
            </span>
            {tags.map((tag) => (
              <button
                key={tag}
                id={`menu-tag-${tag.toLowerCase()}`}
                onClick={() => setSelectedTag(tag)}
                className={`px-3 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                  selectedTag === tag
                    ? 'bg-[#D4A373] text-[#1E130B] font-semibold shadow-xs'
                    : 'bg-[#F4ECE2] text-[#6D5A4C] hover:bg-[#ECE0D3]'
                }`}
              >
                {tag === 'all' ? 'All Attributes' : tag}
              </button>
            ))}
          </div>

        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between mb-8 px-2">
          <span className="text-xs font-medium text-[#8C7A6B]">
            Showing <strong className="text-[#241D17]">{filteredItems.length}</strong> creations
          </span>
          {(selectedCategory !== 'all' || selectedTag !== 'all' || searchQuery) && (
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSelectedTag('all');
                setSearchQuery('');
              }}
              className="text-xs text-[#966B43] hover:underline cursor-pointer font-medium"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Menu Items Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => handleItemClick(item)}
                  className="p-6 rounded-3xl bg-[#FCFAF7] border border-[#E8DCCF] hover:border-[#D4A373] transition-all duration-300 hover:shadow-xl hover:shadow-[#D4A373]/5 flex flex-col justify-between cursor-pointer group"
                >
                  <div>
                    {/* Header Row: Title & Price */}
                    <div className="flex items-baseline justify-between gap-4 mb-1">
                      <h3 className="text-lg font-serif-luxury font-semibold text-[#241D17] group-hover:text-[#966B43] transition-colors">
                        {item.name}
                      </h3>
                      <span className="text-base font-serif-luxury font-bold text-[#966B43] shrink-0">
                        {item.price}
                      </span>
                    </div>

                    {/* French Title */}
                    {item.frenchName && (
                      <span className="text-xs font-serif-luxury italic text-[#8C7A6B] block mb-2">
                        {item.frenchName}
                      </span>
                    )}

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-[#614F42] font-light leading-relaxed mb-4">
                      {item.description}
                    </p>
                  </div>

                  {/* Footer Row: Origin / Roast & Tags */}
                  <div className="pt-3 border-t border-[#EBDCCF] flex items-center justify-between gap-2">
                    <span className="text-[11px] text-[#8C7A6B] font-light truncate">
                      {item.originOrRoast || item.categoryName}
                    </span>

                    <div className="flex items-center gap-1 shrink-0">
                      {item.tags?.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded-full text-[9px] font-semibold uppercase tracking-wider bg-[#F2E8DC] text-[#7A5638]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="text-center py-20 bg-[#FCFAF7] rounded-3xl border border-[#E8DCCF] p-8">
            <Coffee className="w-12 h-12 text-[#C4B2A3] mx-auto mb-3" />
            <h3 className="text-xl font-serif-luxury font-semibold text-[#241D17]">
              No items match your selected filters
            </h3>
            <p className="text-xs sm:text-sm text-[#8C7A6B] font-light mt-1 max-w-md mx-auto">
              Try adjusting your search query, or clear selected dietary tags to explore our full selection.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSelectedTag('all');
                setSearchQuery('');
              }}
              className="mt-6 px-6 py-2.5 rounded-full bg-[#2E2018] text-[#FAF6F0] text-xs font-semibold uppercase tracking-wider cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        )}

        {/* Sommelier & Quality Notes Footer Callout */}
        <div className="mt-16 p-8 rounded-3xl bg-[#F2E9DE] border border-[#DFD0BE] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#E6D7C5] text-[#966B43] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-serif-luxury font-semibold text-[#241D17]">
                Whole Cake Pre-Orders & Catering
              </h4>
              <p className="text-xs sm:text-sm text-[#614F42] font-light mt-0.5 max-w-xl">
                Looking to reserve whole 9-inch Basque Cheesecakes, Paris-Brest rings, or breakfast viennoiserie boxes for morning office gatherings? We request 48 hours notice.
              </p>
            </div>
          </div>

          <a
            href="tel:+14158902341"
            className="px-6 py-3 rounded-full bg-[#2E2018] text-[#FAF6F0] text-xs font-semibold uppercase tracking-widest hover:bg-[#433024] transition-colors shrink-0"
          >
            Call to Inquire
          </a>
        </div>

      </div>
    </div>
  );
};
