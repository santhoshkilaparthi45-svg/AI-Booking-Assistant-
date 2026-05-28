import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Tag, Clock, Users, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';
import { offersData } from '../data/bookingData';

export default function PricingOffers({ setActiveTab, setBookingPrefill, addToast }) {
  const [secondsLeft, setSecondsLeft] = useState(3600 * 4 + 1800); // 4 hours 30 mins

  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTimer = (totalSecs) => {
    const hours = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;
    return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleClaimOffer = (offer) => {
    addToast({
      title: 'Offer Selected',
      message: `Promo code "${offer.code}" is ready. Directing to booking scheduler.`,
      type: 'success'
    });
    setActiveTab('scheduler');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 text-left">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-xs font-bold text-blue-500 uppercase tracking-widest block mb-2 font-mono">Special Inclusions</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Active Offers & Pricing Plans
        </h1>
        <p className="text-slate-400 text-sm sm:text-base mt-3">
          Claim promotional discounts, view double-sided referral rewards, or subscribe to our Elite memberships.
        </p>
      </div>

      {/* Grid Offers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {offersData.map((off, idx) => (
          <motion.div
            key={off.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="rounded-3xl overflow-hidden border dark:border-white/5 border-slate-200 dark:bg-slate-900/40 bg-white shadow-sm flex flex-col sm:flex-row group hover:border-blue-500/20 hover:shadow-md transition-all duration-300"
          >
            {/* Header Image */}
            <div className="w-full sm:w-44 h-48 sm:h-auto overflow-hidden relative flex-shrink-0">
              <img 
                src={off.image} 
                alt={off.title} 
                className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent sm:hidden" />
              
              {/* Promo Discount Tag overlay */}
              <div className="absolute top-4 left-4 px-3 py-1.5 rounded-xl bg-blue-600 text-white font-mono font-black text-xs border border-white/5 shadow-md">
                {off.discount}
              </div>
            </div>

            {/* Content Details */}
            <div className="p-6 flex-grow flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="text-lg font-bold dark:text-white text-slate-800 leading-snug">{off.title}</h3>
                  {off.aiPick && (
                    <span className="flex items-center gap-1 text-[8px] font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20 font-mono uppercase">
                      <Sparkles className="w-2.5 h-2.5" /> AI Recommended
                    </span>
                  )}
                </div>

                <p className="text-slate-400 text-xs leading-relaxed mb-4">
                  {off.desc}
                </p>

                {/* Simulated Timer for Flash Sales */}
                {off.timeLeftSeconds !== null && (
                  <div className="mb-4 flex items-center gap-1.5 text-xs text-amber-500 font-mono font-bold bg-amber-500/5 p-2 rounded-xl border border-amber-500/10 w-fit">
                    <Clock className="w-4 h-4 animate-spin-slow" />
                    <span>ENDS IN: {formatTimer(secondsLeft)}</span>
                  </div>
                )}
              </div>

              {/* Code Box & Apply CTA */}
              <div className="flex items-center justify-between gap-3 border-t dark:border-white/5 border-slate-100 pt-4 mt-4">
                <div className="font-mono text-xs">
                  <span className="text-[9px] text-slate-400 block font-bold">PROMO CODE</span>
                  <span className="font-bold text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-950 px-2.5 py-1 rounded border dark:border-white/10 border-slate-200">
                    {off.code}
                  </span>
                </div>
                
                <button
                  onClick={() => handleClaimOffer(off)}
                  className="flex items-center gap-1 px-4 py-2.5 rounded-xl text-[11px] font-bold bg-blue-600 hover:bg-blue-500 text-white transition-all cursor-pointer shadow"
                >
                  <span>Apply Code</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </motion.div>
        ))}
      </div>

      {/* Corporate packages & memberships */}
      <div className="rounded-3xl border border-dashed dark:border-white/10 border-slate-300 p-6 flex flex-col md:flex-row items-center justify-between gap-6 dark:bg-slate-950/20 bg-slate-50/50">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-blue-600/10 text-blue-500 rounded-2xl border border-blue-500/20 shrink-0">
            <Users className="w-6 h-6" />
          </div>
          <div className="text-left max-w-xl">
            <h3 className="font-bold text-sm text-slate-800 dark:text-white font-mono">Looking for Custom Team Packages?</h3>
            <p className="text-xs text-slate-400 leading-relaxed mt-1">
              We offer bespoke contracts, wellness credits, and bulk strategy consult packages for scaling businesses. Ask our AI Assistant for "corporate rates" or submit a custom inquiry.
            </p>
          </div>
        </div>
        <button
          onClick={() => setActiveTab('chat')}
          className="flex items-center gap-1 bg-white dark:bg-white/5 dark:text-white text-slate-700 font-bold text-xs px-5 py-3 rounded-xl border dark:border-white/10 border-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 transition-all shrink-0 cursor-pointer"
        >
          <span>Ask AI Assistant</span>
          <ArrowRight className="w-4 h-4 text-blue-400" />
        </button>
      </div>

    </div>
  );
}
