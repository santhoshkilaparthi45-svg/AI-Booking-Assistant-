import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, MessageSquare, ArrowRight, Calendar, User, Zap, Bell } from 'lucide-react';

export default function HeroSection({ setActiveTab }) {
  const [chatIndex, setChatIndex] = useState(0);
  const [activeAlert, setActiveAlert] = useState(0);

  const mockChats = [
    { q: "Any gym slots available after 5 PM?", a: "Yes! 1-on-1 Personal Training has a slot open today at 6:30 PM (AI Recommended). Shall I prefill this booking for you?" },
    { q: "What is your haircut price?", a: "Our Classic Haircut & Styling is $45, which includes wash, cut, premium styling, and hot towel neck shave." },
    { q: "Where are you located?", a: "We are at 102 Innovation Way, Suite 400. Free parking is available at the rear deck (G2 Level)." }
  ];

  const floatingAlerts = [
    { user: "Sarah L.", action: "booked a Gym session", time: "Just now", badge: "Personal Training" },
    { user: "Marc D.", action: "reserved Tech Consulting", time: "2m ago", badge: "Business" },
    { user: "Priya R.", action: "claimed SUMMER20 coupon", time: "5m ago", badge: "Discount 20%" },
    { user: "Santhosh K.", action: "booked Haircut & Styling", time: "8m ago", badge: "Salon" }
  ];

  useEffect(() => {
    const chatTimer = setInterval(() => {
      setChatIndex((prev) => (prev + 1) % mockChats.length);
    }, 4500);
    return () => clearInterval(chatTimer);
  }, []);

  useEffect(() => {
    const alertTimer = setInterval(() => {
      setActiveAlert((prev) => (prev + 1) % floatingAlerts.length);
    }, 3500);
    return () => clearInterval(alertTimer);
  }, []);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-16 px-4 md:px-8 border-b dark:border-white/5 border-slate-200">
      
      {/* SaaS Premium Dark Grid Background */}
      <div className="absolute inset-0 bg-slate-950 -z-20" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 -z-10" />

      {/* Glowing Mesh Orbs */}
      <div className="absolute top-1/4 left-1/4 w-[30rem] h-[30rem] rounded-full bg-blue-600/10 blur-[100px] pointer-events-none -z-10 animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-[25rem] h-[25rem] rounded-full bg-indigo-600/10 blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl w-full mx-auto flex flex-col lg:flex-row items-center gap-12 relative z-10">
        
        {/* Left Copy Column */}
        <div className="flex-grow flex-shrink-0 lg:w-1/2 text-left">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/10 text-xs font-semibold text-blue-400 mb-6 backdrop-blur-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
            <span>AI-Driven Customer Automation Platform</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight"
          >
            AI Booking Assistant <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent drop-shadow-sm">
              for Modern Businesses
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="text-slate-300 text-base sm:text-lg mt-6 max-w-xl leading-relaxed"
          >
            Instantly answer customer booking questions, automate inquiries, and convert visitors into confirmed bookings. Qualify hot leads automatically.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <button
              onClick={() => setActiveTab('chat')}
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-500 hover:opacity-95 text-white shadow-xl shadow-blue-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
            >
              <MessageSquare className="w-4.5 h-4.5" />
              <span>Try AI Assistant</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveTab('scheduler')}
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold border border-white/10 dark:bg-white/5 bg-slate-900/40 text-white hover:bg-white/10 transition-all hover:scale-[1.02] active:scale-[0.98] backdrop-blur-md cursor-pointer"
            >
              <Calendar className="w-4.5 h-4.5 text-blue-400" />
              <span>Book Demo</span>
            </button>
          </motion.div>

          {/* Quick Metrics */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-12 grid grid-cols-3 gap-4 border-t border-white/5 pt-8 max-w-md"
          >
            <div className="flex flex-col gap-1">
              <span className="text-white font-bold text-lg md:text-xl">84%</span>
              <span className="text-slate-400 text-[10px] uppercase tracking-wider">Inquiries Saved</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-white font-bold text-lg md:text-xl">12.8%</span>
              <span className="text-slate-400 text-[10px] uppercase tracking-wider">Conversion rate</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-white font-bold text-lg md:text-xl">24/7</span>
              <span className="text-slate-400 text-[10px] uppercase tracking-wider">Active Agent</span>
            </div>
          </motion.div>
        </div>

        {/* Right Graphic Column: Chatbot + Calendar Mockups */}
        <div className="flex-grow lg:w-1/2 w-full flex items-center justify-center lg:justify-end relative">
          
          {/* Main Chatbot Panel Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-full max-w-sm p-4 rounded-3xl border border-white/10 shadow-2xl bg-slate-900/80 backdrop-blur-md text-left z-10"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-3">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <div>
                  <span className="text-xs font-bold text-white block leading-none">BookingAgent AI</span>
                  <span className="text-[9px] text-slate-500 font-mono">Conversational Concierge</span>
                </div>
              </div>
              <span className="text-[9px] font-mono text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded">Active</span>
            </div>

            {/* Chat Body */}
            <div className="min-h-[170px] flex flex-col gap-3 py-1 font-sans text-xs relative select-none">
              <AnimatePresence mode="wait">
                <motion.div
                  key={chatIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col gap-3"
                >
                  {/* User Bubble */}
                  <div className="flex justify-end pl-8">
                    <div className="bg-blue-600 text-white p-2.5 rounded-2xl rounded-tr-none font-medium">
                      {mockChats[chatIndex].q}
                    </div>
                  </div>

                  {/* AI Bubble */}
                  <div className="flex justify-start pr-8">
                    <div className="bg-slate-800 border border-white/5 text-slate-200 p-2.5 rounded-2xl rounded-tl-none leading-relaxed">
                      {mockChats[chatIndex].a}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Calendar Selector Mini Mockup (Offset) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="absolute -bottom-8 -left-6 hidden sm:block p-4 rounded-2xl border border-white/5 bg-slate-950/90 backdrop-blur-md shadow-xl text-left z-20 w-44 font-mono text-[9px]"
          >
            <div className="text-slate-400 border-b border-white/5 pb-2 mb-2 flex items-center justify-between">
              <span>June 2026</span>
              <span className="text-blue-400">★ AI Suggests</span>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center font-bold text-slate-500 mb-1">
              <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center font-semibold text-slate-300">
              <span className="text-slate-700">8</span>
              <span className="text-slate-700">9</span>
              <button onClick={() => setActiveTab('scheduler')} className="bg-blue-600/20 text-blue-400 rounded hover:bg-blue-600 hover:text-white transition-all font-bold">10</button>
              <span className="text-slate-700">11</span>
              <span className="text-slate-700">12</span>
              <span className="text-slate-700">13</span>
              <span className="text-slate-700">14</span>
            </div>
            <div className="mt-3 bg-blue-500/10 p-1.5 rounded text-[8px] text-blue-400 font-bold border border-blue-500/10 text-center">
              Peak Slot: 6:30 PM Open
            </div>
          </motion.div>

          {/* Floating Alerts Container */}
          <div className="absolute -top-12 -right-4 z-20 w-52 hidden sm:block">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={activeAlert}
                initial={{ opacity: 0, y: -20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="p-3 rounded-xl border border-white/5 bg-slate-950/90 backdrop-blur-md shadow-lg flex items-center gap-2.5 text-left text-[9px] font-sans"
              >
                <div className="p-1.5 rounded-lg bg-blue-600/10 border border-blue-500/20 text-blue-400">
                  <Bell className="w-3 h-3 text-blue-400 animate-bounce" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-bold text-white truncate">{floatingAlerts[activeAlert].user}</span>
                    <span className="text-slate-500 shrink-0 font-mono">{floatingAlerts[activeAlert].time}</span>
                  </div>
                  <p className="text-slate-400 truncate mt-0.5">{floatingAlerts[activeAlert].action}</p>
                  <span className="inline-block bg-blue-500/10 text-blue-400 font-bold border border-blue-500/10 px-1 rounded mt-1 font-mono text-[7px]">
                    {floatingAlerts[activeAlert].badge}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
