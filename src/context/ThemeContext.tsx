import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product } from '../types';

export type SeasonTheme = 'classic' | 'festive' | 'summer' | 'auto';
export type ActiveSeason = 'classic' | 'festive' | 'summer';

export interface SeasonalSpecialtyItem {
  id: string;
  name: string;
  frenchName: string;
  category: string;
  price: string;
  description: string;
  notes: string[];
  pairing: string;
  image: string;
  badge: string;
  calories: string;
}

export interface SeasonalConfig {
  id: ActiveSeason;
  name: string;
  badgeLabel: string;
  tagline: string;
  headlineAccent: string;
  subheadline: string;
  heroHeroImage: string;
  accentColor: string; // Hex for 3D canvas / highlights
  accentGold: string;
  accentDeep: string;
  accentClass: string;
  accentBgClass: string;
  accentBorderClass: string;
  glowColor: string;
  heroGradient: string;
  heroBacklightColor: string;
  festiveBanner: string;
  aromaNotes: string;
  acousticVibe: string;
  lightingTone: string;
  toastMessage: string;
  seasonalSpecial: {
    title: string;
    item: string;
    description: string;
    price: string;
  };
  curatedSpotlights: SeasonalSpecialtyItem[];
}

export const SEASONAL_CONFIGS: Record<ActiveSeason, SeasonalConfig> = {
  festive: {
    id: 'festive',
    name: 'Festive & Holiday',
    badgeLabel: '🎄 Winter & Festive Season',
    tagline: 'Spiced Warmth. Golden Celebrations.',
    headlineAccent: 'Warm Holiday Glow.',
    subheadline: 'Celebrate the festive season with spiced winter gingerbread, Kashmiri saffron kahwa, roasted cardamom brioche, and warming single-estate holiday roasts.',
    heroHeroImage: 'https://images.unsplash.com/photo-1513297887119-d46091b24bfa?q=80&w=1200&auto=format&fit=crop',
    accentColor: '#E67E22', // Warm cinnamon amber
    accentGold: '#F39C12',
    accentDeep: '#C0392B', // Rich festive burgundy
    accentClass: 'text-[#E67E22]',
    accentBgClass: 'bg-[#E67E22]',
    accentBorderClass: 'border-[#E67E22]',
    glowColor: 'rgba(230, 126, 34, 0.35)',
    heroGradient: 'radial-gradient(ellipse 85% 85% at 50% -20%, rgba(230, 126, 34, 0.32), rgba(192, 57, 43, 0.15), rgba(24, 15, 10, 0.98))',
    heroBacklightColor: 'rgba(230, 126, 34, 0.25)',
    festiveBanner: '✨ Festive Season Special: Holiday Spiced Viennoiserie, Saffron Kahwa & Winter Estate Kaapi now baking daily at 7 AM',
    aromaNotes: 'Cinnamon Bark, Pampore Saffron & Molten Dark Chocolate',
    acousticVibe: 'Warm Vinyl Jazz, Holiday Acoustic Strings & Brass Warmth',
    lightingTone: '2400K Hearth Candlelight & Deep Amber Glow',
    toastMessage: '✨ Festive & Holiday Mood Activated — Warm spices, saffron glow & holiday notes activated across the atelier.',
    seasonalSpecial: {
      title: 'Festive Holiday Creation',
      item: 'Kashmiri Saffron Almond Kahwa & Spiced Madeleines',
      description: 'Pampore saffron, cinnamon-infused kahwa paired with warm clove honey madeleines.',
      price: '₹380',
    },
    curatedSpotlights: [
      {
        id: 'festive-kahwa-madeleines',
        name: 'Kashmiri Saffron Almond Kahwa & Spiced Madeleines',
        frenchName: 'Kahwa au Safran de Pampore & Madeleines Épicées',
        category: 'Festive Special',
        price: '₹380',
        description: 'Pampore saffron, crushed green cardamom and cinnamon kahwa paired with two warm clover honey & star anise madeleines.',
        notes: ['Pampore Mongra Saffron', 'Crushed Cinnamon Bark', 'Warm Honey Madeleines'],
        pairing: 'Enjoy alongside our Spiced Ginger Brioche',
        image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=1000&auto=format&fit=crop',
        badge: 'Holiday Feature',
        calories: '260 kcal',
      },
      {
        id: 'festive-gingerbread-brioche',
        name: 'Winter Spiced Gingerbread Brioche',
        frenchName: 'Brioche Feuilletée au Pain d’Épices',
        category: 'Festive Viennoiserie',
        price: '₹320',
        description: 'Slow-laminated brioche infused with freshly grated ginger, nutmeg, allspice, and brushed with organic Kerala jaggery caramel.',
        notes: ['Kerala Organic Jaggery', 'Warm Winter Spices', 'Flaky Brioche Swirl'],
        pairing: 'Pairs with Mulled Holiday Espresso Cortado',
        image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1000&auto=format&fit=crop',
        badge: 'Limited Festive Bake',
        calories: '340 kcal',
      },
      {
        id: 'festive-mulled-espresso',
        name: 'Holiday Spiced Espresso Cortado',
        frenchName: 'Cortado aux Épices d’Hiver & Zeste d’Orange',
        category: 'Festive Coffee',
        price: '₹280',
        description: 'Double shot of single-estate Chikmagalur espresso infused with candied orange peel, clove syrup, and silky textured whole milk.',
        notes: ['Candied Valencia Orange', 'Clove Infusion', 'Velvety Microfoam'],
        pairing: 'Valrhona Chocolate Croissant',
        image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1000&auto=format&fit=crop',
        badge: 'Seasonal Brew',
        calories: '160 kcal',
      },
    ],
  },
  summer: {
    id: 'summer',
    name: 'Summer Refresh',
    badgeLabel: '☀️ Sun-Drenched Summer',
    tagline: 'Sunlit Mornings. Chilled Botanicals.',
    headlineAccent: 'Sunlit Botanical Chill.',
    subheadline: 'Crisp cold-drip Kyoto brews, iced elderflower tonics, Ratnagiri Alphonso mango saffron entremets, and breezy courtyard refreshments under the sun.',
    heroHeroImage: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?q=80&w=1200&auto=format&fit=crop',
    accentColor: '#FF7A38', // Vibrant sunburst coral
    accentGold: '#F5B041',
    accentDeep: '#D35400',
    accentClass: 'text-[#FF7A38]',
    accentBgClass: 'bg-[#FF7A38]',
    accentBorderClass: 'border-[#FF7A38]',
    glowColor: 'rgba(255, 122, 56, 0.35)',
    heroGradient: 'radial-gradient(ellipse 85% 85% at 50% -20%, rgba(255, 122, 56, 0.30), rgba(245, 176, 65, 0.15), rgba(20, 16, 12, 0.98))',
    heroBacklightColor: 'rgba(255, 122, 56, 0.22)',
    festiveBanner: '☀️ Summer Refresh: Kyoto 12hr Cold Drip & Ratnagiri Alphonso Mango Entremets now in season at the Courtyard',
    aromaNotes: 'Alphonso Mango Blossom, Jasmine Petals & Crisp Iced Kaapi',
    acousticVibe: 'Sun-dappled Bossa Nova, Mediterranean Acoustic & Upbeat Courtyard Jazz',
    lightingTone: 'Natural Sunlit Skylight & Shaded Linen Diffusion',
    toastMessage: '☀️ Summer Refresh Mood Activated — Sunlit mornings, Kyoto cold drips & botanical vibes activated across the atelier.',
    seasonalSpecial: {
      title: 'Summer Seasonal Feature',
      item: 'Alphonso Mango & Saffron Entremet with Kyoto Cold Drip',
      description: 'Ratnagiri Alphonso compote, velvet white chocolate mousse dome & slow-drip iced coffee.',
      price: '₹460',
    },
    curatedSpotlights: [
      {
        id: 'summer-mango-entremet',
        name: 'Ratnagiri Alphonso Mango & Saffron Dome',
        frenchName: 'Entremet Mangue Alphonso & Mousseline au Safran',
        category: 'Summer Pâtisserie',
        price: '₹420',
        description: 'Sun-ripened Ratnagiri Alphonso mango compote core inside airy white chocolate yogurt mousse on almond dacquoise crunch.',
        notes: ['Ratnagiri Alphonso Pulp', 'Almond Dacquoise', 'Kashmiri Saffron Glaze'],
        pairing: 'Kyoto 12h Cold Drip Tower',
        image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?q=80&w=1000&auto=format&fit=crop',
        badge: 'Seasonal Spotlight',
        calories: '290 kcal',
      },
      {
        id: 'summer-kyoto-drip',
        name: 'Kyoto 12-Hour Cold Drip Reserve',
        frenchName: 'Café Goutte-à-Goutte de Kyoto à Froid',
        category: 'Cold Brews',
        price: '₹310',
        description: 'Single-origin washed Yirgacheffe slow-dripped ice by ice over twelve hours. Ultra-clean body with sparkling jasmine and bergamot finish.',
        notes: ['Jasmine Floral Notes', 'Crisp White Peach', 'Zero Bitterness'],
        pairing: 'Pair with Rasmalai Rose Petal Choux',
        image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?q=80&w=1000&auto=format&fit=crop',
        badge: 'Slow Brewed',
        calories: '10 kcal',
      },
      {
        id: 'summer-kaapi-tonic',
        name: 'Iced Kaapi Botanical Tonic',
        frenchName: 'Tonic Pétillant au Café de Filtre & Fleurs de Sureau',
        category: 'Iced Beverages',
        price: '₹290',
        description: 'Dark-roasted Chikmagalur filter kaapi concentrate layered over chilled Indian tonic water, elderflower essence, and fresh thyme sprig.',
        notes: ['Elderflower Sparkle', 'Chikmagalur Roast', 'Citrus Sprig'],
        pairing: 'Crisp Butter Croissant',
        image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1000&auto=format&fit=crop',
        badge: 'Courtyard Favorite',
        calories: '90 kcal',
      },
    ],
  },
  classic: {
    id: 'classic',
    name: 'Atelier Classic',
    badgeLabel: '⚜️ Artisan Heritage',
    tagline: 'Freshly Baked. Perfectly Brewed.',
    headlineAccent: 'Perfectbly Brewed.',
    subheadline: 'Where slow-fermented French viennoiserie meets exceptional single-origin coffee. Handcrafted with organic grains, pure Normandy butter, and unhurried passion every morning.',
    heroHeroImage: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1200&auto=format&fit=crop',
    accentColor: '#D4A373', // Parisian heritage brass
    accentGold: '#E8C29D',
    accentDeep: '#966B43',
    accentClass: 'text-[#D4A373]',
    accentBgClass: 'bg-[#D4A373]',
    accentBorderClass: 'border-[#D4A373]',
    glowColor: 'rgba(212, 163, 115, 0.30)',
    heroGradient: 'radial-gradient(ellipse 85% 85% at 50% -20%, rgba(212, 163, 115, 0.26), rgba(150, 107, 67, 0.12), rgba(24, 17, 11, 0.98))',
    heroBacklightColor: 'rgba(212, 163, 115, 0.18)',
    festiveBanner: '⚜️ Maison Dorée Heritage: Slow-fermented sourdoughs & Chikmagalur single-estate kaapi served daily',
    aromaNotes: 'Salted Normandy Butter, Stone-Ground Cardamom & Roasted Espresso',
    acousticVibe: 'Gentle Parisian Salon Piano, Quiet Ambient Soundscapes & Light Vinyl',
    lightingTone: '2700K Warm Golden Diffusion & Natural Court Skylight',
    toastMessage: '⚜️ Atelier Classic Mood Activated — Timeless Parisian brass & rich espresso tones activated across the atelier.',
    seasonalSpecial: {
      title: 'Heritage Signature',
      item: 'Shahi Tukda Brioche French Toast',
      description: 'Slow-simmered Kashmiri saffron rabri & silver vark over caramelized brioche.',
      price: '₹390',
    },
    curatedSpotlights: [
      {
        id: 'classic-shahi-tukda',
        name: 'Shahi Tukda Brioche French Toast',
        frenchName: 'Pain Perdu au Safran & Rabri Royale',
        category: 'Heritage Creation',
        price: '₹390',
        description: 'Caramelized thick-cut brioche infused with slow-simmered saffron rabri, roasted almond & pistachio slivers, and edible silver vark.',
        notes: ['Kashmiri Mongra Saffron', 'Slow-Simmered Rabri', 'Crisp Brioche Crust'],
        pairing: 'South Indian Filter Kaapi',
        image: 'https://images.unsplash.com/photo-1584776296944-ab6fb57b0bdd?q=80&w=1000&auto=format&fit=crop',
        badge: 'Chef Masterpiece',
        calories: '380 kcal',
      },
      {
        id: 'classic-croissant',
        name: 'Artisan 27-Layer Butter Croissant',
        frenchName: 'Croissant Pur Beurre AOP d’Isigny',
        category: 'Heritage Viennoiserie',
        price: '₹240',
        description: 'Laminated with 84% Normandy AOP churned butter. 72-hour cold fermentation yields 27 gossamer crisp layers and an airy honeycomb interior.',
        notes: ['Salted Normandy Butter', 'Caramelized Crust', 'Silky Honeycomb Crumb'],
        pairing: 'Single-Origin Ethiopian Pour-over',
        image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=1000&auto=format&fit=crop',
        badge: 'Iconic Heritage',
        calories: '280 kcal',
      },
      {
        id: 'classic-tres-leches',
        name: 'Filter Coffee Tres Leches Cake',
        frenchName: 'Gâteau aux Trois Laits au Café de Filtre',
        category: 'Heritage Pâtisserie',
        price: '₹340',
        description: 'Light cardamom sponge soaked in a rich three-milk reduction infused with Chikmagalur roasted chicory filter kaapi, topped with whipped malai mascarpone.',
        notes: ['Chikmagalur Kaapi Soak', 'Whipped Malai Mascarpone', 'Roasted Cacao Nibs'],
        pairing: 'Single Origin Espresso',
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1000&auto=format&fit=crop',
        badge: 'Guest Favorite',
        calories: '360 kcal',
      },
    ],
  },
};

interface ThemeContextType {
  selectedTheme: SeasonTheme;
  activeSeason: ActiveSeason;
  config: SeasonalConfig;
  setTheme: (theme: SeasonTheme) => void;
  isAuto: boolean;
  toastNotification: string | null;
  dismissToast: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Helper function to resolve 'auto' theme by month
export function resolveAutoSeason(): ActiveSeason {
  const month = new Date().getMonth(); // 0-indexed (0 = Jan, 11 = Dec)
  // Festive/Holiday: November (10), December (11), January (0), February (1)
  if (month === 10 || month === 11 || month === 0 || month === 1) {
    return 'festive';
  }
  // Summer Refresh: March (2), April (3), May (4), June (5), July (6), August (7)
  if (month >= 2 && month <= 7) {
    return 'summer';
  }
  // Autumn / Classic: September (8), October (9)
  return 'classic';
}

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedTheme, setSelectedTheme] = useState<SeasonTheme>(() => {
    try {
      const saved = localStorage.getItem('maison_season_theme');
      if (saved && ['classic', 'festive', 'summer', 'auto'].includes(saved)) {
        return saved as SeasonTheme;
      }
    } catch {
      // ignore
    }
    return 'auto'; // Default to intelligent calendar auto-detection
  });

  const [toastNotification, setToastNotification] = useState<string | null>(null);

  const activeSeason: ActiveSeason =
    selectedTheme === 'auto' ? resolveAutoSeason() : selectedTheme;

  const config = SEASONAL_CONFIGS[activeSeason];

  const setTheme = (theme: SeasonTheme) => {
    setSelectedTheme(theme);
    try {
      localStorage.setItem('maison_season_theme', theme);
    } catch {
      // ignore
    }

    const resolved: ActiveSeason = theme === 'auto' ? resolveAutoSeason() : theme;
    const targetConfig = SEASONAL_CONFIGS[resolved];
    setToastNotification(
      theme === 'auto'
        ? `📅 Auto Calendar Mode: Synced to ${targetConfig.name}`
        : targetConfig.toastMessage
    );
  };

  const dismissToast = () => {
    setToastNotification(null);
  };

  useEffect(() => {
    if (toastNotification) {
      const timer = setTimeout(() => {
        setToastNotification(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toastNotification]);

  useEffect(() => {
    // Apply data-season attribute and CSS Custom Properties to root document
    const root = document.documentElement;
    root.setAttribute('data-season', activeSeason);
    root.style.setProperty('--color-accent', config.accentColor);
    root.style.setProperty('--color-accent-gold', config.accentGold);
    root.style.setProperty('--color-accent-deep', config.accentDeep);
    root.style.setProperty('--color-glow', config.glowColor);
  }, [activeSeason, config]);

  return (
    <ThemeContext.Provider
      value={{
        selectedTheme,
        activeSeason,
        config,
        setTheme,
        isAuto: selectedTheme === 'auto',
        toastNotification,
        dismissToast,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useSeasonTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useSeasonTheme must be used within a ThemeProvider');
  }
  return context;
};
