import React, { useState } from 'react';
import { FAQS } from '../data/mockData';
import { Sparkles, MapPin, Clock, Phone, Mail, Navigation, Copy, Check, ChevronDown, Compass, Send, CheckCircle2, Car, Train, Bike } from 'lucide-react';
import { motion } from 'motion/react';
import { Breadcrumbs } from '../components/Breadcrumbs';

export const VisitPage: React.FC = () => {
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [activeFaqId, setActiveFaqId] = useState<string | null>('faq-1');
  const [inquirySent, setInquirySent] = useState(false);

  // Inquiry Form State
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryDate, setInquiryDate] = useState('');
  const [inquiryGuests, setInquiryGuests] = useState('2-4 Guests');
  const [inquiryNote, setInquiryNote] = useState('');

  const handleCopyAddress = () => {
    navigator.clipboard?.writeText('42/1, 12th Main Road, HAL 2nd Stage, Indiranagar, Bengaluru, Karnataka 560038');
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2500);
  };

  const handleCopyPhone = () => {
    navigator.clipboard?.writeText('+91 (080) 4123-8900');
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const handleGetDirections = () => {
    window.open('https://maps.google.com/?q=12th+Main+Road+Indiranagar+Bengaluru+560038', '_blank', 'noopener,noreferrer');
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInquirySent(true);
    setTimeout(() => {
      setInquirySent(false);
      setInquiryName('');
      setInquiryEmail('');
      setInquiryDate('');
      setInquiryNote('');
    }, 4000);
  };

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
            <span>Hospitality & Location</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-serif-luxury font-medium text-[#241D17] tracking-tight"
          >
            Plan Your Visit to the Atelier
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-sm sm:text-base text-[#614F42] font-light max-w-2xl mx-auto mt-4 leading-relaxed"
          >
            Walk-ins are warmly welcomed daily. Step into our sunlit travertine atrium for morning espresso, fresh-from-the-oven viennoiserie, or afternoon reading.
          </motion.p>
        </div>

        {/* 2-Column Main Location & Visual Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch mb-24">
          
          {/* Left Column: Essential Details Card */}
          <div className="lg:col-span-6 bg-[#FCFAF7] rounded-[2.5rem] p-8 sm:p-10 border border-[#E3D3C2] shadow-xl flex flex-col justify-between space-y-8">
            <div className="space-y-8">
              
              {/* Address with Copy & Direction */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#F2E7D9] text-[#966B43] flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-widest text-[#8C7A6B] font-semibold">
                      Atelier Address
                    </span>
                    <button
                      onClick={handleCopyAddress}
                      className="text-xs text-[#966B43] hover:text-[#241D17] font-medium flex items-center gap-1 cursor-pointer"
                    >
                      {copiedAddress ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedAddress ? 'Copied!' : 'Copy'}</span>
                    </button>
                  </div>
                  <h3 className="text-xl font-serif-luxury font-semibold text-[#241D17] mt-1">
                    42/1, 12th Main Road
                  </h3>
                  <p className="text-xs sm:text-sm text-[#614F42] font-light mt-0.5">
                    HAL 2nd Stage, Indiranagar • Bengaluru, Karnataka 560038
                  </p>
                </div>
              </div>

              {/* Hours with Live Status */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#F2E7D9] text-[#966B43] flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs uppercase tracking-widest text-[#8C7A6B] font-semibold">
                      Opening Hours
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                      Open Daily
                    </span>
                  </div>

                  <div className="space-y-1.5 text-sm text-[#4A3B30] mt-2">
                    <div className="flex items-baseline justify-between">
                      <span className="font-medium text-[#241D17]">Monday – Friday</span>
                      <span className="font-serif-luxury font-semibold">7:00 AM – 9:00 PM</span>
                    </div>
                    <div className="flex items-baseline justify-between">
                      <span className="font-medium text-[#241D17]">Saturday – Sunday</span>
                      <span className="font-serif-luxury font-semibold">8:00 AM – 10:00 PM</span>
                    </div>
                  </div>

                  <span className="inline-block text-xs text-[#966B43] italic mt-2">
                    ✦ First stone deck bake comes out fresh at 7:00 AM
                  </span>
                </div>
              </div>

              {/* Telephone & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#EBDCCF]">
                <div
                  onClick={handleCopyPhone}
                  className="p-4 rounded-2xl bg-[#F5EDE3] hover:bg-[#EFE5D8] transition-colors cursor-pointer border border-[#E3D4C3]"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] uppercase tracking-widest text-[#8C7A6B] font-semibold">
                      Telephone
                    </span>
                    <Phone className="w-3.5 h-3.5 text-[#966B43]" />
                  </div>
                  <span className="text-sm font-serif-luxury font-semibold text-[#241D17] block">
                    +91 (080) 4123-8900
                  </span>
                  <span className="text-[10px] text-[#966B43] font-medium mt-0.5 block">
                    {copiedPhone ? 'Copied!' : 'Click to copy'}
                  </span>
                </div>

                <a
                  href="mailto:bonjour@maisondoree.in"
                  className="p-4 rounded-2xl bg-[#F5EDE3] hover:bg-[#EFE5D8] transition-colors border border-[#E3D4C3] block"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] uppercase tracking-widest text-[#8C7A6B] font-semibold">
                      Email Atelier
                    </span>
                    <Mail className="w-3.5 h-3.5 text-[#966B43]" />
                  </div>
                  <span className="text-sm font-serif-luxury font-semibold text-[#241D17] block truncate">
                    bonjour@maisondoree.in
                  </span>
                  <span className="text-[10px] text-[#966B43] font-medium mt-0.5 block">
                    Replies within 24h
                  </span>
                </a>
              </div>

            </div>

            {/* Direct Action Button */}
            <div className="pt-6 border-t border-[#EBDCCF]">
              <button
                id="visit-directions-action-btn"
                onClick={handleGetDirections}
                className="w-full py-4 px-6 rounded-full bg-[#2E2018] text-[#FAF6F0] hover:bg-[#433024] font-semibold text-xs uppercase tracking-widest transition-all duration-300 shadow-lg shadow-[#2E2018]/15 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Navigation className="w-4 h-4 text-[#D4A373]" />
                <span>Open in Google Maps / Apple Maps</span>
              </button>
            </div>
          </div>

          {/* Right Column: Visual Atmosphere & Exterior Card */}
          <div className="lg:col-span-6 rounded-[2.5rem] overflow-hidden shadow-xl border border-[#E3D3C2] relative min-h-[460px] flex flex-col justify-between p-8 sm:p-12 bg-[#241A12] text-white">
            <img
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200&auto=format&fit=crop"
              alt="Maison Dorée entrance and terrace"
              className="absolute inset-0 w-full h-full object-cover filter brightness-[0.55] contrast-[1.05]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/40" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="px-3.5 py-1.5 rounded-full text-xs uppercase tracking-widest font-semibold bg-[#2E2018]/80 text-[#D4A373] border border-[#D4A373]/40 backdrop-blur-md">
                Walk-Ins Welcome Always
              </span>
              <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white">
                <Compass className="w-5 h-5" />
              </div>
            </div>

            <div className="relative z-10 space-y-4">
              <h3 className="text-2xl sm:text-4xl font-serif-luxury font-medium text-[#FAF7F2]">
                Architectural Sanctuary & Courtyard
              </h3>
              <p className="text-xs sm:text-sm text-[#D9C9BC] font-light leading-relaxed">
                Step inside our light-filled sanctuary featuring Italian travertine, French oak banquettes, and an acoustic atmosphere designed to nurture calm.
              </p>

              <div className="pt-2 flex flex-wrap gap-2 text-[11px] text-[#E0D2C4]">
                <span className="px-2.5 py-1 rounded-lg bg-black/40 border border-white/10">
                  ✦ Heated Outdoor Courtyard
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-black/40 border border-white/10">
                  ✦ High-Speed Fiber Wi-Fi
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-black/40 border border-white/10">
                  ✦ Dog-Friendly Terrace
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Transit & Parking Guide */}
        <div className="mb-24 p-8 sm:p-12 rounded-[2.5rem] bg-[#FCFAF7] border border-[#E8DCCF] shadow-sm">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs uppercase tracking-[0.2em] text-[#966B43] font-semibold block mb-2">
              Getting Here
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif-luxury font-medium text-[#241D17]">
              Transit & Parking Guide
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-[#F8F1E7] border border-[#E5D7C7]">
              <div className="w-9 h-9 rounded-xl bg-[#EADCCB] text-[#966B43] flex items-center justify-center mb-3">
                <Train className="w-5 h-5" />
              </div>
              <h3 className="text-base font-serif-luxury font-semibold text-[#241D17] mb-1">
                Namma Metro (Purple Line)
              </h3>
              <p className="text-xs text-[#614F42] font-light leading-relaxed">
                Indiranagar Metro Station is a gentle 4-minute walk. Frequent BMTC feeder buses stop directly along 12th Main & 100 Feet Road.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#F8F1E7] border border-[#E5D7C7]">
              <div className="w-9 h-9 rounded-xl bg-[#EADCCB] text-[#966B43] flex items-center justify-center mb-3">
                <Car className="w-5 h-5" />
              </div>
              <h3 className="text-base font-serif-luxury font-semibold text-[#241D17] mb-1">
                Valet & Validated Parking
              </h3>
              <p className="text-xs text-[#614F42] font-light leading-relaxed">
                Complimentary valet drop-off at the café entrance, plus validated parking at Indiranagar BDA Complex with any order over ₹500.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#F8F1E7] border border-[#E5D7C7]">
              <div className="w-9 h-9 rounded-xl bg-[#EADCCB] text-[#966B43] flex items-center justify-center mb-3">
                <Bike className="w-5 h-5" />
              </div>
              <h3 className="text-base font-serif-luxury font-semibold text-[#241D17] mb-1">
                Bicycle & EV Charging
              </h3>
              <p className="text-xs text-[#614F42] font-light leading-relaxed">
                Dedicated cycle stands and dual EV two-wheeler charging points located in our sheltered front courtyard.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive FAQ Accordion */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-[0.2em] text-[#966B43] font-semibold block mb-2">
              Helpful Details
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif-luxury font-medium text-[#241D17]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {FAQS.map((faq) => (
              <div
                key={faq.id}
                className="rounded-2xl bg-[#FCFAF7] border border-[#E8DCCF] overflow-hidden transition-all"
              >
                <button
                  onClick={() => setActiveFaqId(activeFaqId === faq.id ? null : faq.id)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#F8F2E8] transition-colors"
                >
                  <span className="font-serif-luxury font-semibold text-base text-[#241D17]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#966B43] transition-transform duration-300 shrink-0 ${
                      activeFaqId === faq.id ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {activeFaqId === faq.id && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#614F42] font-light leading-relaxed border-t border-[#F0E4D5]">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Private Event / Group Tasting Inquiry Form */}
        <div className="p-8 sm:p-12 rounded-[2.5rem] bg-[#2E2018] text-[#FAF7F2] border border-[#433024] shadow-2xl">
          <div className="max-w-2xl mx-auto text-center mb-8">
            <span className="text-xs uppercase tracking-[0.25em] text-[#D4A373] font-semibold block mb-2">
              Private Gatherings & Tastings
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif-luxury font-medium text-[#FAF7F2]">
              Inquire About Group Bookings & Whole Cakes
            </h3>
            <p className="text-xs sm:text-sm text-[#D1C2B5] font-light mt-1">
              For parties of 8+, private coffee cuppings, or whole custom pastry orders, send us a note below.
            </p>
          </div>

          <form onSubmit={handleInquirySubmit} className="max-w-xl mx-auto space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs uppercase tracking-wider text-[#C4B2A3] block mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={inquiryName}
                  onChange={(e) => setInquiryName(e.target.value)}
                  placeholder="e.g. Julian Thorne"
                  className="w-full px-4 py-3 rounded-xl bg-[#211710] border border-[#4D3728] text-sm text-[#FAF7F2] focus:outline-none focus:border-[#D4A373]"
                />
              </div>

              <div>
                <label className="text-xs uppercase tracking-wider text-[#C4B2A3] block mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={inquiryEmail}
                  onChange={(e) => setInquiryEmail(e.target.value)}
                  placeholder="julian@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-[#211710] border border-[#4D3728] text-sm text-[#FAF7F2] focus:outline-none focus:border-[#D4A373]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs uppercase tracking-wider text-[#C4B2A3] block mb-1">
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={inquiryDate}
                  onChange={(e) => setInquiryDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#211710] border border-[#4D3728] text-sm text-[#FAF7F2] focus:outline-none focus:border-[#D4A373]"
                />
              </div>

              <div>
                <label className="text-xs uppercase tracking-wider text-[#C4B2A3] block mb-1">
                  Party Size
                </label>
                <select
                  value={inquiryGuests}
                  onChange={(e) => setInquiryGuests(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#211710] border border-[#4D3728] text-sm text-[#FAF7F2] focus:outline-none focus:border-[#D4A373]"
                >
                  <option value="2-4 Guests">2–4 Guests (Tasting Table)</option>
                  <option value="5-8 Guests">5–8 Guests (Courtyard Lounge)</option>
                  <option value="8+ Guests">8+ Guests (Private Atrium Gathering)</option>
                  <option value="Whole Cake Pre-Order">Whole Cake / Catering Order</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs uppercase tracking-wider text-[#C4B2A3] block mb-1">
                Event Details / Pastry Preferences
              </label>
              <textarea
                rows={3}
                value={inquiryNote}
                onChange={(e) => setInquiryNote(e.target.value)}
                placeholder="Tell us about your occasion, dietary needs, or favorite items..."
                className="w-full px-4 py-3 rounded-xl bg-[#211710] border border-[#4D3728] text-sm text-[#FAF7F2] focus:outline-none focus:border-[#D4A373]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-[#D4A373] text-[#1E130B] hover:bg-[#E2B78C] font-semibold text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#D4A373]/20"
            >
              <Send className="w-4 h-4" />
              <span>Send Reservation Inquiry</span>
            </button>

            {inquirySent && (
              <div className="p-3 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs text-center animate-fade-in flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Inquiry received! Our hospitality lead will reply within 24 hours.</span>
              </div>
            )}
          </form>
        </div>

      </div>
    </div>
  );
};
