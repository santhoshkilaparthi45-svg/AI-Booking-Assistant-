import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MapPin, Clock, Phone, Mail, HelpCircle, ChevronDown, 
  Sparkles, Compass, AlertTriangle, ArrowRight 
} from 'lucide-react';
import { businessInfoData } from '../data/bookingData';

export default function BusinessInfo({ setActiveTab, addToast }) {
  const { location, phone, email, hours, policies, faqs, coords } = businessInfoData;
  const [openFaqIdx, setOpenFaqIdx] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaqIdx(openFaqIdx === index ? null : index);
  };

  const handleAskAI = (promptText) => {
    addToast({
      title: 'Transferring to AI',
      message: `Running query: "${promptText}"`,
      type: 'info'
    });
    // For prototype simulation, we take them to chat and let them see the resolved prompt!
    setActiveTab('chat');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 text-left dark:text-white text-slate-800">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-xs font-bold text-blue-500 uppercase tracking-widest block mb-2 font-mono">Location & Operation</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Business Information & FAQs
        </h1>
        <p className="text-slate-400 text-sm sm:text-base mt-3">
          Find directions, review scheduling rules, verify working hours, and resolve common customer questions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
        
        {/* Left Side (5/12): Opening hours, Policies, Contact details */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Operations Hours */}
          <div className="p-6 rounded-3xl border dark:border-white/5 border-slate-200 dark:bg-slate-900/40 bg-white shadow-sm">
            <h3 className="font-bold text-sm text-slate-800 dark:text-white mb-4 pb-2 border-b dark:border-white/5 border-slate-100 font-mono flex items-center gap-1.5">
              <Clock className="w-4.5 h-4.5 text-blue-500" /> Opening Hours
            </h3>
            <div className="space-y-3">
              {hours.map((h, i) => (
                <div key={i} className="flex justify-between items-center text-xs font-mono text-slate-300">
                  <span className="text-slate-400 font-semibold">{h.days}:</span>
                  <span className="font-bold text-slate-800 dark:text-white">{h.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Cancellation rules & policies */}
          <div className="p-6 rounded-3xl border dark:border-white/5 border-slate-200 dark:bg-slate-900/40 bg-white shadow-sm">
            <h3 className="font-bold text-sm text-slate-800 dark:text-white mb-4 pb-2 border-b dark:border-white/5 border-slate-100 font-mono flex items-center gap-1.5">
              <AlertTriangle className="w-4.5 h-4.5 text-amber-500 animate-pulse" /> Rules & Policies
            </h3>
            <div className="space-y-4">
              {policies.map((p, i) => (
                <div key={i} className="space-y-1 text-xs text-slate-300">
                  <span className="font-bold text-slate-800 dark:text-white block">{p.name}</span>
                  <p className="text-slate-400 leading-normal">{p.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Details */}
          <div className="p-6 rounded-3xl border dark:border-white/5 border-slate-200 dark:bg-slate-900/40 bg-white shadow-sm">
            <h3 className="font-bold text-sm text-slate-800 dark:text-white mb-4 pb-2 border-b dark:border-white/5 border-slate-100 font-mono">
              Contact Concierge
            </h3>
            <div className="space-y-3.5 text-xs text-slate-300">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <span className="font-mono">{phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <span className="font-mono">{email}</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-indigo-400 shrink-0" />
                <span className="leading-normal">{location}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Right Side (7/12): Vector Map and Accordion FAQ list */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Vector Map */}
          <div className="p-4 rounded-3xl border dark:border-white/5 border-slate-200 dark:bg-slate-950 bg-slate-100 shadow-lg">
            <div className="flex items-center justify-between mb-3 px-1">
              <div className="flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-blue-500 animate-spin-slow" />
                <span className="text-xs font-bold text-slate-800 dark:text-white font-mono">Location Blueprint</span>
              </div>
              <span className="text-[10px] text-slate-500 font-mono">Tech District HQ</span>
            </div>

            {/* SVG simulated map */}
            <div className="relative w-full h-44 rounded-2xl overflow-hidden border border-white/5 bg-slate-900 select-none flex items-center justify-center">
              <div className="absolute inset-0 bg-[radial-gradient(rgba(59,130,246,0.05)_1.5px,transparent_1.5px)] [background-size:20px_20px]" />
              <div className="absolute w-44 h-44 border border-dashed border-blue-500/10 rounded-full" />
              
              {/* Office Node */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
                <div className="relative w-7 h-7 rounded-full bg-blue-600 border border-white flex items-center justify-center shadow-lg">
                  <span className="text-white text-[9px]">✪</span>
                  <div className="absolute inset-0 rounded-full border-2 border-blue-500/40 animate-ping pointer-events-none" />
                </div>
                <span className="bg-slate-950 text-white font-bold font-mono text-[8px] px-2 py-0.5 rounded border border-white/5 mt-1">
                  102 INNOVATION WAY
                </span>
              </div>
            </div>
          </div>

          {/* FAQs Accordion */}
          <div className="p-6 rounded-3xl border dark:border-white/5 border-slate-200 dark:bg-slate-900/40 bg-white shadow-sm">
            <h3 className="font-bold text-sm text-slate-800 dark:text-white mb-6 pb-2 border-b dark:border-white/5 border-slate-100 font-mono flex items-center gap-1.5">
              <HelpCircle className="w-4.5 h-4.5 text-blue-500" /> Frequently Asked Questions
            </h3>
            
            <div className="space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div 
                    key={idx}
                    className="border-b dark:border-white/5 border-slate-100 pb-3"
                  >
                    <button
                      onClick={() => toggleFaq(idx)}
                      className="w-full flex items-center justify-between gap-3 text-left py-1 text-xs sm:text-sm font-bold text-slate-800 dark:text-white hover:text-blue-500 transition-colors cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180 text-blue-500' : ''}`} />
                    </button>
                    
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mt-2 pt-1 font-sans">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>

      {/* AI Help Suggestions Block */}
      <div className="p-6 rounded-3xl border dark:border-white/5 border-slate-200 dark:bg-slate-900/20 bg-slate-50 text-left">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-blue-500 animate-pulse" />
          <h3 className="font-bold text-sm text-slate-800 dark:text-white font-mono uppercase tracking-wider">Ask AI Assistant Directly</h3>
        </div>
        <p className="text-xs text-slate-400 mb-4 max-w-xl leading-relaxed">
          Skip reading the policies manual. Click any quick query below to let the virtual assistant summarize answers instantly:
        </p>
        <div className="flex flex-wrap gap-2.5">
          {[
            { tag: "Cancellation Policy", prompt: "What is your cancellation policy?" },
            { tag: "Late Grace Window", prompt: "Is there a grace period for late arrivals?" },
            { tag: "Secure Stripe Payments", prompt: "How do you handle credit cards and deposits?" },
            { tag: "Group Rescheduling", prompt: "Do you offer group or corporate training bookings?" }
          ].map((item, idx) => (
            <button
              key={idx}
              onClick={() => handleAskAI(item.prompt)}
              className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border dark:border-white/5 border-slate-200 hover:border-blue-500/40 dark:hover:border-blue-500/20 text-slate-600 dark:text-slate-300 hover:text-blue-500 dark:hover:text-blue-400 transition-all font-semibold text-[10px] flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              <span>{item.tag}</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          ))}
        </div>
      </div>

    </div>
  );
}
