import React, { useState } from 'react';
import { REVIEWS } from '../data/mockData';
import { Sparkles, Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export const Reviews: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevReview = () => {
    setCurrentIndex((prev) => (prev === 0 ? REVIEWS.length - 1 : prev - 1));
  };

  const nextReview = () => {
    setCurrentIndex((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="reviews" className="py-24 sm:py-32 bg-[#FAF8F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EDE2D5] text-[#7A5638] text-xs uppercase tracking-[0.2em] font-semibold mb-3"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#966B43]" />
            <span>Kind Words</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-serif-luxury font-medium text-[#241D17]"
          >
            Loved by Our Guests
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-sm sm:text-base text-[#614F42] font-light mt-3"
          >
            From Michelin contributors and specialty coffee purists to our daily neighborhood regulars.
          </motion.p>
        </div>

        {/* Testimonials Grid / Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {REVIEWS.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="p-8 rounded-3xl bg-[#FCFAF7] border border-[#E8DCCF] hover:border-[#D4A373]/80 transition-all duration-300 hover:shadow-xl hover:shadow-[#D4A373]/5 flex flex-col justify-between"
            >
              <div>
                {/* 5-Star Rating & Quote Monogram */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1 text-[#D4A373]">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-[#E2D2C2]" />
                </div>

                {/* Review Body */}
                <p className="font-serif-luxury text-lg sm:text-xl text-[#2E2018] font-light leading-relaxed italic mb-6">
                  “{review.quote}”
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-4 pt-4 border-t border-[#EBDCCF]">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#D4A373]/40"
                />
                <div>
                  <h3 className="text-base font-serif-luxury font-semibold text-[#241D17]">
                    {review.name}
                  </h3>
                  <p className="text-xs text-[#876F5E] font-light">
                    {review.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Rating Trust Bar */}
        <div className="mt-12 p-6 rounded-3xl bg-[#F4EDE2] border border-[#DFD1C0] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {REVIEWS.map((r, i) => (
                <img
                  key={i}
                  src={r.avatar}
                  alt={r.name}
                  className="w-8 h-8 rounded-full border-2 border-[#FAF8F5] object-cover"
                />
              ))}
            </div>
            <span className="text-xs font-semibold text-[#3D2D22]">
              4.9 / 5.0 Rating Across 1,200+ Verified Patron Reviews
            </span>
          </div>

          <span className="text-xs font-serif-luxury italic text-[#876F5E]">
            Maison Dorée Culinary Atelier
          </span>
        </div>

      </div>
    </section>
  );
};
