# Maison Dorée — Artisan Café & Luxury Pâtisserie

An immersive, editorial multi-page web application celebrating the art of slow-fermented French viennoiserie, fine pâtisserie, and single-estate specialty coffee.

🔗 **Live Demo:** [https://masondoree.netlify.app](https://masondoree.netlify.app)

---

## ⚜️ Overview

**Maison Dorée** is designed with high-craft editorial aesthetics, fluid motion animations, interactive 3D visual experiences, and dynamic seasonal atmosphere management. The digital experience mirrors the warmth of an artisan atelier—from early-morning dough lamination at 4:00 AM to unhurried afternoon pour-overs and twilight dessert salons.

---

## ✨ Key Features

### 1. Dynamic Seasonal Atmosphere Engine
- **Four Distinct Modes**:
  - **Festive & Holiday**: Rich cinnamon-amber tones, holiday spiced gingerbread brioche, Kashmiri saffron almond kahwa, and hearth candlelight hues.
  - **Summer Refresh**: Sunburst coral accents, Kyoto 12-hour cold-drips, Ratnagiri Alphonso mango entremets, and courtyard jazz vibes.
  - **Atelier Classic**: Parisian heritage brass, 27-layer butter croissants, and Chikmagalur single-origin kaapi pairings.
  - **Auto (Calendar)**: Automatically adapts color palettes, curated spotlights, and hero lighting according to the current month.
- **Dynamic CSS Variable Theming**: Seamlessly adjusts `--color-accent`, `--color-accent-gold`, and glow backlights across all components and the 3D canvas.

### 2. Interactive 3D Hero Experience
- Built using **Three.js** with procedural geometries, gold leaf dust particles, ambient lighting, and smooth pointer tracking.
- Toggle between the **27-Layer Golden Croissant** and the **Ceramic Kaapi Cup with rising steam particles**.

### 3. Complete Menu Booklet & Filter System
- **Dawn-to-Dusk Baking Schedule**: Live timetable showing batch release times (e.g., 7:00 AM Morning Viennoiserie, 11:30 AM Sourdoughs & Brioche, 3:30 PM Afternoon Teatime Tarts).
- **Search & Filter Engine**: Search across 24+ artisan items by title, French title, coffee origin, tasting notes, and dietary flags (`Organic`, `GF`, `Vegan`, `Seasonal`).
- **Interactive Recipe Inspector**: Modal view featuring ingredient provenance, flavor notes, sommelier pairings, and nutritional details.

### 4. Visual Anthology & Lightbox Gallery
- Filterable gallery categories: *Viennoiserie*, *Espresso Bar*, *Pâtisserie*, *Courtyard Atmosphere*, and *Baking Craft*.
- Full-screen high-resolution lightbox with caption details and metadata.

### 5. Heritage & Terroir Sourcing
- Editorial breakdown of the atelier's foundational pillars: 84% Normandy AOP churned butter, 72-hour wild yeast fermentation, stone-ground organic grains, and micro-lot coffee estates.

### 6. Sensory Atmosphere Explorer & Ambient Audio
- Multi-sensory explorer detailing the lighting temperature (2700K diffusion), roasting aromas, acoustic jazz vinyl, and interior textures.
- Ambient café audio player with subtle soundscape integration.

### 7. Guest Reviews & Atelier Visit Planner
- Guest testimonials categorized by culinary connoisseurs, breakfast regulars, and coffee sommeliers.
- Visit portal featuring operating hours, floor seating breakdown, interactive transit directions, and table reservation inquiries.

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Bundler & Tooling**: [Vite 6](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) with `@tailwindcss/vite`
- **Routing**: [React Router v7](https://reactrouter.com/)
- **3D Graphics**: [Three.js](https://threejs.org/)
- **Motion & Transitions**: [Motion](https://motion.dev/) (`motion/react`)
- **Icons**: [Lucide React](https://lucide.react.dev/)

---

## 📁 Project Structure

```
├── .env.example              # Environment variables template
├── metadata.json             # Applet metadata and permissions
├── package.json              # Dependencies and build scripts
├── tsconfig.json             # TypeScript configuration
├── vite.config.ts            # Vite bundler configuration with Tailwind plugin
├── src/
│   ├── main.tsx              # Application root entry point
│   ├── App.tsx               # Primary layout, routing, and global modals
│   ├── index.css             # Tailwind v4 import & seasonal root CSS variables
│   ├── types.ts              # TypeScript interfaces & domain models
│   ├── context/
│   │   └── ThemeContext.tsx  # Seasonal theme state engine & auto-calendar detection
│   ├── data/
│   │   └── mockData.ts       # Menu catalog, reviews, gallery items & schedule data
│   ├── pages/
│   │   ├── HomePage.tsx      # Comprehensive landing experience
│   │   ├── MenuPage.tsx      # Filterable menu booklet & baking timetable
│   │   ├── StoryPage.tsx     # Atelier heritage & grain terroir
│   │   ├── AtmospherePage.tsx# Multi-sensory guide & seasonal space evolution
│   │   ├── GalleryPage.tsx   # Visual anthology & high-res lightbox
│   │   ├── ReviewsPage.tsx   # Curated reviews & sommelier notes
│   │   └── VisitPage.tsx     # Location, timings, FAQ & reservation portal
│   └── components/
│       ├── Navbar.tsx        # Sticky navigation with seasonal switch & mobile drawer
│       ├── ThemeToggle.tsx   # Dropdown menu for seasonal mood switching
│       ├── Hero.tsx          # Editorial hero section with live mood badge
│       ├── Hero3DCanvas.tsx  # Three.js interactive 3D model canvas
│       ├── SignatureProducts.tsx # Curated highlights & signature cards
│       ├── ProductModal.tsx  # Detailed recipe & tasting note modal
│       ├── FullMenuModal.tsx # Quick-access menu overlay
│       ├── GalleryLightbox.tsx # Fullscreen image lightbox modal
│       ├── AmbientAudioPlayer.tsx # Café soundscape player
│       ├── Breadcrumbs.tsx   # Contextual breadcrumb navigation
│       ├── Footer.tsx        # Atelier footer & newsletter subscription
│       └── ...
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm** or **bun** / **yarn**

### Installation

```bash
# Install dependencies
npm install
```

### Development Server

```bash
# Start the local development server on port 3000
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Type-Checking & Linting

```bash
# Validate TypeScript typings
npm run lint
```

### Production Build

```bash
# Compile and bundle static production assets to dist/
npm run build
```

---

## 🎨 Design System & Aesthetics

- **Typography**:
  - *Headings & Display*: Cormorant Garamond & Playfair Display
  - *Body & UI*: Plus Jakarta Sans
- **Color Architecture**:
  - *Canvas Background*: Warm alabaster cream (`#FAF8F5`)
  - *Dark Panels & Night Salon*: Deep espresso obsidian (`#18110B`, `#20150E`)
  - *Accent Brass*: `#D4A373` / `#E8C29D` (Atelier Classic)
  - *Festive Amber*: `#E67E22` / `#F39C12` (Winter & Holiday)
  - *Summer Coral*: `#FF7A38` / `#F5B041` (Sun-Drenched Summer)
