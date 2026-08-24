import React from 'react';
import { Product } from '../types';
import { X, Sparkles, Coffee, Flame, HeartHandshake, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onViewMenu: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose, onViewMenu }) => {
  if (!product) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#160E09]/70 backdrop-blur-md transition-opacity"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-2xl bg-[#FCFAF7] rounded-3xl overflow-hidden shadow-2xl border border-[#E6D8C8] z-10 my-8"
        >
          {/* Close button */}
          <button
            id="close-product-modal-btn"
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#1F1712]/50 hover:bg-[#1F1712]/80 text-[#FAF7F2] backdrop-blur-md flex items-center justify-center transition-all duration-200"
            aria-label="Close details"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Media Header */}
          <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-[#241A12]">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#FCFAF7] via-transparent to-black/30" />
            
            {product.badge && (
              <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full text-xs uppercase tracking-widest font-semibold bg-[#2E2018]/90 text-[#F5E6D3] border border-[#D4A373]/40 backdrop-blur-md">
                {product.badge}
              </span>
            )}

            <div className="absolute bottom-4 left-6 right-6">
              <span className="text-xs uppercase tracking-widest text-[#966B43] font-semibold">
                {product.category}
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif-luxury font-medium text-[#2E2018] mt-0.5">
                {product.name}
              </h3>
              {product.frenchName && (
                <p className="text-sm font-serif-luxury italic text-[#785E4B]">
                  {product.frenchName}
                </p>
              )}
            </div>
          </div>

          {/* Content Body */}
          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex items-baseline justify-between border-b border-[#EBDCCF] pb-4">
              <div>
                <span className="text-xs text-[#8C7A6B] uppercase tracking-wider block">Price in Café</span>
                <span className="text-2xl font-serif-luxury font-semibold text-[#2E2018]">{product.price}</span>
              </div>
              {product.calories && (
                <span className="text-xs text-[#8C7A6B] bg-[#F2EAE0] px-3 py-1 rounded-full">
                  {product.calories}
                </span>
              )}
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-[#8C7A6B] mb-2">
                Artisan Preparation & Heritage
              </h4>
              <p className="text-[#4A3B30] leading-relaxed text-sm sm:text-base font-light">
                {product.description}
              </p>
            </div>

            {/* Tasting Notes */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-[#8C7A6B] mb-2.5">
                Tasting Notes & Palate
              </h4>
              <div className="flex flex-wrap gap-2">
                {product.notes.map((note, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#F5EFE6] text-[#5C422E] border border-[#E3D4C3]"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#C98A4B]" />
                    {note}
                  </span>
                ))}
              </div>
            </div>

            {/* Sommelier Pairing */}
            <div className="p-4 rounded-2xl bg-[#F6EFE6] border border-[#DFCEBD] flex items-start gap-3">
              <Coffee className="w-5 h-5 text-[#966B43] shrink-0 mt-0.5" />
              <div>
                <h5 className="text-xs font-semibold uppercase tracking-wider text-[#704C2D]">
                  Recommended Pairing
                </h5>
                <p className="text-xs sm:text-sm text-[#4E3A2C] mt-0.5">
                  {product.pairing}
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                id="modal-view-full-menu-btn"
                onClick={() => {
                  onClose();
                  onViewMenu();
                }}
                className="flex-1 py-3 px-5 rounded-full bg-[#2E2018] text-[#FAF6F0] hover:bg-[#3D2C22] transition-colors text-sm font-medium text-center tracking-wide"
              >
                Browse Full Menu Selection
              </button>
              <button
                id="modal-close-dismiss-btn"
                onClick={onClose}
                className="py-3 px-6 rounded-full bg-[#EFE7DC] text-[#4A3B30] hover:bg-[#E4DACD] transition-colors text-sm font-medium text-center"
              >
                Close
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
