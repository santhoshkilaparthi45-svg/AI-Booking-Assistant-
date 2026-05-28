import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, MessageSquare, ArrowRight, Compass, ShieldCheck, MapPin, Star } from 'lucide-react';

export default function HeroSection({ setActiveTab, onStartChatWithPreset }) {
  const [chatPreviewIndex, setChatPreviewIndex] = useState(0);

  const previewConversations = [
    {
      user: "What rooms are available for a couple?",
      bot: "I recommend our Honeymoon Sanctuary ($220/night). It features a private terrace bath, plunge pool, and complimentary Champagne on arrival. Shall I show you booking details?"
    },
    {
      user: "Is early check-in allowed?",
      bot: "Standard check-in is 3 PM. Early check-in is free for loyalty members, or available from 12 PM for a nominal 20% room rate fee. I can note this on your stay!"
    },
    {
      user: "Show me nearby beach attractions",
      bot: "Azure Bay Beach is just 1.2 km away (5 mins drive / 15 mins walk). It offers crystal clear waters, sunbeds, and exciting watersports!"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setChatPreviewIndex((prev) => (prev + 1) % previewConversations.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-16 px-4 md:px-8 border-b dark:border-white/5 border-slate-200">
      {/* Luxury Travel Background Image with Dark Gradient Glass Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center -z-20 transition-all duration-700" 
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1920&q=80')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/85 to-slate-950 -z-10" />

      {/* Dynamic Glowing Nodes */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl -z-10 animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl w-full mx-auto flex flex-col lg:flex-row items-center gap-12 relative z-10">
        
        {/* Left Content Column */}
        <div className="flex-1 text-left">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/10 text-xs font-semibold text-blue-400 mb-6 backdrop-blur-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin-slow" />
            <span>Smart Hospitality Concierge v3.0</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight"
          >
            Your AI Travel & <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent drop-shadow-sm">
              Stay Assistant
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-300 text-base sm:text-lg mt-6 max-w-xl leading-relaxed"
          >
            Instant answers for rooms, pricing, travel guidance, food, and nearby attractions. Experience 24/7 hyper-personalized luxury lodging support.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <button
              onClick={() => setActiveTab('chat')}
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 hover:opacity-95 text-white shadow-xl shadow-blue-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
            >
              <MessageSquare className="w-4.5 h-4.5" />
              <span>Ask AI Assistant</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveTab('booking')}
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold border border-white/10 dark:bg-white/5 bg-slate-900/40 text-white hover:bg-white/10 transition-all hover:scale-[1.02] active:scale-[0.98] backdrop-blur-md cursor-pointer"
            >
              <Compass className="w-4.5 h-4.5 text-blue-400" />
              <span>Book Your Stay</span>
            </button>
          </motion.div>

          {/* Quick Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-12 grid grid-cols-3 gap-4 border-t border-white/5 pt-8 max-w-md"
          >
            <div className="flex flex-col gap-1">
              <span className="text-white font-bold text-lg md:text-xl">24/7</span>
              <span className="text-slate-400 text-[10px] md:text-xs uppercase tracking-wider">AI Room Support</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-white font-bold text-lg md:text-xl">1.4s</span>
              <span className="text-slate-400 text-[10px] md:text-xs uppercase tracking-wider">Response Time</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-white font-bold text-lg md:text-xl">94.6%</span>
              <span className="text-slate-400 text-[10px] md:text-xs uppercase tracking-wider">Guest CSAT Score</span>
            </div>
          </motion.div>
        </div>

        {/* Right Chatbot Mockup Column */}
        <div className="flex-1 w-full flex items-center justify-center lg:justify-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full max-w-md p-4 rounded-3xl border border-white/10 shadow-2xl glass-dark text-left"
            style={{
              background: 'rgba(15, 23, 42, 0.8)',
              backdropFilter: 'blur(20px)',
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-3">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                <div>
                  <span className="text-xs font-bold text-white block leading-none">Royal Haven Concierge</span>
                  <span className="text-[9px] text-slate-400">Virtual Assistant Agent</span>
                </div>
              </div>
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
              </div>
            </div>

            {/* Chat Body Mock */}
            <div className="min-h-[220px] flex flex-col gap-3 py-1 font-sans text-xs relative overflow-hidden select-none">
              <AnimatePresence mode="wait">
                <motion.div
                  key={chatPreviewIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col gap-3 w-full"
                >
                  {/* Guest Message */}
                  <div className="flex justify-end pl-8">
                    <div className="bg-blue-600/90 text-white p-3 rounded-2xl rounded-tr-none shadow-md">
                      {previewConversations[chatPreviewIndex].user}
                    </div>
                  </div>

                  {/* AI Response */}
                  <div className="flex justify-start pr-8">
                    <div className="bg-slate-800/95 border border-white/5 text-slate-200 p-3 rounded-2xl rounded-tl-none shadow-md">
                      <p className="leading-relaxed">
                        {previewConversations[chatPreviewIndex].bot}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Suggested Shortcuts Preview */}
            <div className="mt-4 pt-3 border-t border-white/5 flex gap-1.5 flex-wrap">
              {["Rooms & Pricing", "Nearby Attractions", "Food Options"].map((tag, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    const presetMap = {
                      "Rooms & Pricing": "deluxe",
                      "Nearby Attractions": "tourist",
                      "Food Options": "food"
                    };
                    if (onStartChatWithPreset) {
                      onStartChatWithPreset(presetMap[tag]);
                    } else {
                      setActiveTab('chat');
                    }
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/5 hover:border-blue-500/30 hover:bg-blue-500/5 text-[10px] font-medium text-slate-300 transition-all cursor-pointer"
                >
                  {tag}
                </button>
              ))}
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
