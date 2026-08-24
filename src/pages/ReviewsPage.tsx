import React, { useState } from 'react';
import { REVIEWS, PRESS_FEATURES } from '../data/mockData';
import { Review } from '../types';
import { Sparkles, Star, Quote, CheckCircle2, MessageSquare, Newspaper, Award, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { Breadcrumbs } from '../components/Breadcrumbs';

export const ReviewsPage: React.FC = () => {
  const [reviewsList, setReviewsList] = useState<Review[]>(REVIEWS);
  const [userName, setUserName] = useState('');
  const [userRole, setUserRole] = useState('');
  const [userQuote, setUserQuote] = useState('');
  const [userRating, setUserRating] = useState(5);
  const [submittedMessage, setSubmittedMessage] = useState(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !userQuote.trim()) return;

    const newReview: Review = {
      id: `r-${Date.now()}`,
      name: userName,
      role: userRole || 'Atelier Patron',
      quote: userQuote,
      rating: userRating,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
      date: 'Just now',
      source: 'Patron Guestbook'
    };

    setReviewsList([newReview, ...reviewsList]);
    setUserName('');
    setUserRole('');
    setUserQuote('');
    setSubmittedMessage(true);
    setTimeout(() => setSubmittedMessage(false), 4000);
  };

  const ratingsBreakdown = [
    { label: 'Pastry & Viennoiserie Flakiness', score: '5.0 / 5.0', pct: '100%' },
    { label: 'Specialty Coffee Extraction & Origin Terroir', score: '4.9 / 5.0', pct: '98%' },
    { label: 'Architectural Serenity & Ambiance', score: '5.0 / 5.0', pct: '100%' },
    { label: 'Hospitality & Neighborhood Warmth', score: '4.9 / 5.0', pct: '98%' }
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
            <span>Kind Words & Acclaim</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-serif-luxury font-medium text-[#241D17] tracking-tight"
          >
            Stories From Our Patrons
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-sm sm:text-base text-[#614F42] font-light max-w-2xl mx-auto mt-4 leading-relaxed"
          >
            From Michelin contributors and specialty coffee Q-graders to daily regulars who visit at dawn—here is what our community shares.
          </motion.p>
        </div>

        {/* Press Features Wall */}
        <div className="mb-20">
          <div className="flex items-center gap-2 mb-6">
            <Newspaper className="w-4 h-4 text-[#966B43]" />
            <span className="text-xs uppercase tracking-[0.2em] text-[#966B43] font-semibold">
              Editorial & Press Features
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRESS_FEATURES.map((pf) => (
              <div
                key={pf.id}
                className="p-8 rounded-3xl bg-[#241A12] text-[#FAF7F2] border border-[#3E2C20] shadow-xl flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4A373] font-semibold block mb-3">
                    {pf.publication} • {pf.date}
                  </span>
                  <h3 className="text-xl font-serif-luxury font-medium text-[#FAF7F2] mb-3 leading-snug">
                    {pf.headline}
                  </h3>
                  <p className="text-xs text-[#D1C2B5] font-light leading-relaxed">
                    {pf.excerpt}
                  </p>
                </div>
                <div className="pt-4 mt-6 border-t border-[#3D2C20] text-xs text-[#D4A373] font-medium">
                  {pf.linkText} →
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Rating Trust Bar & Matrix */}
        <div className="mb-20 p-8 sm:p-12 rounded-[2.5rem] bg-[#FCFAF7] border border-[#E8DCCF] shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 text-center lg:text-left border-b lg:border-b-0 lg:border-r border-[#EBDCCF] pb-6 lg:pb-0 lg:pr-8">
            <span className="text-5xl sm:text-6xl font-serif-luxury font-bold text-[#241D17] block">
              4.9
            </span>
            <div className="flex items-center justify-center lg:justify-start gap-1 text-[#D4A373] my-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>
            <p className="text-xs text-[#614F42] font-light">
              Based on 1,200+ verified customer reviews across Google, Yelp, and patron guestbooks.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-4">
            {ratingsBreakdown.map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-baseline justify-between text-xs">
                  <span className="font-medium text-[#241D17]">{item.label}</span>
                  <span className="font-serif-luxury font-semibold text-[#966B43]">{item.score}</span>
                </div>
                <div className="h-2 rounded-full bg-[#EFE6DC] overflow-hidden">
                  <div
                    className="h-full bg-[#966B43] rounded-full"
                    style={{ width: item.pct }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Patron Reviews Grid */}
        <div className="mb-24">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl sm:text-3xl font-serif-luxury font-semibold text-[#241D17]">
              Patron Testimonials
            </h2>
            <span className="text-xs text-[#8C7A6B]">
              Showing {reviewsList.length} reviews
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {reviewsList.map((review) => (
              <div
                key={review.id}
                className="p-8 rounded-3xl bg-[#FCFAF7] border border-[#E8DCCF] hover:border-[#D4A373] transition-all flex flex-col justify-between shadow-xs hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1 text-[#D4A373]">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <Quote className="w-6 h-6 text-[#E2D2C2]" />
                  </div>

                  <p className="font-serif-luxury text-base sm:text-lg text-[#2E2018] font-light leading-relaxed italic mb-6">
                    “{review.quote}”
                  </p>
                </div>

                <div className="flex items-center gap-4 pt-4 border-t border-[#EBDCCF]">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    className="w-11 h-11 rounded-full object-cover border-2 border-[#D4A373]/40"
                  />
                  <div>
                    <h4 className="text-sm font-serif-luxury font-semibold text-[#241D17]">
                      {review.name}
                    </h4>
                    <p className="text-[11px] text-[#876F5E] font-light">
                      {review.role} • {review.date}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Guestbook Note Submission Form */}
        <div className="p-8 sm:p-12 rounded-[2.5rem] bg-[#2E2018] text-[#FAF7F2] border border-[#433024] shadow-2xl">
          <div className="max-w-2xl mx-auto text-center mb-8">
            <div className="w-10 h-10 rounded-full bg-[#D4A373]/20 text-[#D4A373] flex items-center justify-center mx-auto mb-3">
              <MessageSquare className="w-5 h-5" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-serif-luxury font-medium text-[#FAF7F2]">
              Sign Our Atelier Guestbook
            </h3>
            <p className="text-xs sm:text-sm text-[#D1C2B5] font-light mt-1">
              Have you enjoyed a morning with us? We warmly welcome your feedback and tasting notes.
            </p>
          </div>

          <form onSubmit={handleSubmitReview} className="max-w-xl mx-auto space-y-4">
            
            {/* Rating Stars Selector */}
            <div className="flex items-center justify-center gap-2 pb-2">
              <span className="text-xs text-[#D1C2B5] mr-2">Your Rating:</span>
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setUserRating(star)}
                  className="p-1 text-[#D4A373] hover:scale-110 transition-transform cursor-pointer"
                >
                  <Star
                    className={`w-6 h-6 ${
                      userRating >= star ? 'fill-[#D4A373]' : 'text-white/20'
                    }`}
                  />
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs uppercase tracking-wider text-[#C4B2A3] block mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="e.g. Charlotte Dubois"
                  className="w-full px-4 py-3 rounded-xl bg-[#211710] border border-[#4D3728] text-sm text-[#FAF7F2] focus:outline-none focus:border-[#D4A373]"
                />
              </div>

              <div>
                <label className="text-xs uppercase tracking-wider text-[#C4B2A3] block mb-1">
                  Role or Neighborhood
                </label>
                <input
                  type="text"
                  value={userRole}
                  onChange={(e) => setUserRole(e.target.value)}
                  placeholder="e.g. Local Regular / Coffee Enthusiast"
                  className="w-full px-4 py-3 rounded-xl bg-[#211710] border border-[#4D3728] text-sm text-[#FAF7F2] focus:outline-none focus:border-[#D4A373]"
                />
              </div>
            </div>

            <div>
              <label className="text-xs uppercase tracking-wider text-[#C4B2A3] block mb-1">
                Your Review / Experience *
              </label>
              <textarea
                required
                rows={3}
                value={userQuote}
                onChange={(e) => setUserQuote(e.target.value)}
                placeholder="Share your favorite pastry, coffee pairing, or atmospheric memory..."
                className="w-full px-4 py-3 rounded-xl bg-[#211710] border border-[#4D3728] text-sm text-[#FAF7F2] focus:outline-none focus:border-[#D4A373]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-[#D4A373] text-[#1E130B] hover:bg-[#E2B78C] font-semibold text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#D4A373]/20"
            >
              <Send className="w-4 h-4" />
              <span>Post to Guestbook</span>
            </button>

            {submittedMessage && (
              <div className="p-3 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs text-center animate-fade-in flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Thank you! Your note has been added to our guestbook.</span>
              </div>
            )}

          </form>
        </div>

      </div>
    </div>
  );
};
