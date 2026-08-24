import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';

// Dedicated Multi-Page Views
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { StoryPage } from './pages/StoryPage';
import { AtmospherePage } from './pages/AtmospherePage';
import { GalleryPage } from './pages/GalleryPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { VisitPage } from './pages/VisitPage';

// Shared Interactive Modals
import { ProductModal } from './components/ProductModal';
import { FullMenuModal } from './components/FullMenuModal';
import { GalleryLightbox } from './components/GalleryLightbox';
import { AmbientAudioPlayer } from './components/AmbientAudioPlayer';

import { Product } from './types';
import { GALLERY_ITEMS } from './data/mockData';
import { ThemeProvider } from './context/ThemeContext';

// Subtle, refined fade-in page transition wrapper
const pageVariants = {
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -6 },
};

const pageTransition = {
  duration: 0.3,
  ease: [0.25, 0.1, 0.25, 1],
};

const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <motion.div
    initial="initial"
    animate="animate"
    exit="exit"
    variants={pageVariants}
    transition={pageTransition}
  >
    {children}
  </motion.div>
);

function AppContent() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isMenuModalOpen, setIsMenuModalOpen] = useState(false);
  const [menuCategory, setMenuCategory] = useState('coffee');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  const handleOpenQuickMenu = (category: string = 'coffee') => {
    setMenuCategory(category);
    setIsMenuModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#241D17] font-sans selection:bg-[#D4A373]/30 selection:text-[#1F1712] flex flex-col justify-between">
      <ScrollToTop />
      
      {/* Universal Luxury Navigation */}
      <Navbar onOpenQuickMenuModal={() => handleOpenQuickMenu('coffee')} />

      {/* Primary Multi-Page Route Outlet with Smooth Fade-in Entrance */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <Routes location={location}>
            <Route
              path="/"
              element={
                <PageWrapper>
                  <HomePage
                    onSelectProduct={(product) => setSelectedProduct(product)}
                    onOpenQuickMenu={() => handleOpenQuickMenu('coffee')}
                  />
                </PageWrapper>
              }
            />
            <Route
              path="/menu"
              element={
                <PageWrapper>
                  <MenuPage
                    onSelectProduct={(product) => setSelectedProduct(product)}
                  />
                </PageWrapper>
              }
            />
            <Route
              path="/story"
              element={
                <PageWrapper>
                  <StoryPage />
                </PageWrapper>
              }
            />
            <Route
              path="/atmosphere"
              element={
                <PageWrapper>
                  <AtmospherePage />
                </PageWrapper>
              }
            />
            <Route
              path="/gallery"
              element={
                <PageWrapper>
                  <GalleryPage
                    onOpenLightbox={(index) => setLightboxIndex(index)}
                  />
                </PageWrapper>
              }
            />
            <Route
              path="/reviews"
              element={
                <PageWrapper>
                  <ReviewsPage />
                </PageWrapper>
              }
            />
            <Route
              path="/visit"
              element={
                <PageWrapper>
                  <VisitPage />
                </PageWrapper>
              }
            />
            {/* Catch-all fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </main>

      {/* Universal Luxury Footer */}
      <Footer onOpenMenu={() => handleOpenQuickMenu('coffee')} />

      {/* Shared Interactive Modals */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onViewMenu={() => {
          setSelectedProduct(null);
          navigate('/menu');
        }}
      />

      <FullMenuModal
        isOpen={isMenuModalOpen}
        onClose={() => setIsMenuModalOpen(false)}
        initialCategory={menuCategory}
      />

      <GalleryLightbox
        items={GALLERY_ITEMS}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={(idx) => setLightboxIndex(idx)}
      />

      {/* Cozy Ambient Sound Generator */}
      <AmbientAudioPlayer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </ThemeProvider>
  );
}
