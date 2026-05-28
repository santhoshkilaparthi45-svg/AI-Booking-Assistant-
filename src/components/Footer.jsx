import React, { useState } from 'react';
import { Compass, Send, Link2, Globe, Share2 } from 'lucide-react';

export default function Footer({ addToast }) {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    
    addToast({
      title: 'Concierge Newsletter Subscribed!',
      message: 'You have subscribed to Royal Haven seasonal offers & travel news.',
      type: 'success'
    });
    setEmail('');
  };

  return (
    <footer className="w-full border-t dark:border-white/5 border-slate-200 bg-slate-50 dark:bg-slate-950 pt-16 pb-8 text-left">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
        {/* Brand */}
        <div className="md:col-span-4 flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-gradient-to-tr from-blue-600 to-cyan-500 text-white">
              <Compass className="w-4 h-4" />
            </div>
            <span className="font-bold text-base tracking-tight dark:text-white text-slate-900">
              Royal Haven Resort
            </span>
          </div>
          <p className="text-xs text-slate-400 dark:text-slate-400 leading-relaxed max-w-sm">
            Experience the pinnacle of seaside luxury. Our AI Concierge is available 24/7 online to assist with transport booking, room enhancements, and reservation query support.
          </p>
          <div className="flex items-center gap-3 mt-2 text-slate-400 dark:text-slate-500">
            <a href="#" className="hover:text-blue-500 transition-colors" aria-label="Website Link"><Globe className="w-4 h-4" /></a>
            <a href="#" className="hover:text-blue-500 transition-colors" aria-label="Share App"><Share2 className="w-4 h-4" /></a>
            <a href="#" className="hover:text-blue-500 transition-colors" aria-label="Social Link"><Link2 className="w-4 h-4" /></a>
          </div>
        </div>

        {/* Links Column 1 */}
        <div className="md:col-span-2 flex flex-col gap-3">
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest font-mono">
            Explore
          </span>
          <div className="flex flex-col gap-2 text-xs text-slate-600 dark:text-slate-400">
            <a href="#" className="hover:text-blue-500 dark:hover:text-white transition-colors">Sea view rooms</a>
            <a href="#" className="hover:text-blue-500 dark:hover:text-white transition-colors">Honeymoon packages</a>
            <a href="#" className="hover:text-blue-500 dark:hover:text-white transition-colors">Spa & Massage</a>
            <a href="#" className="hover:text-blue-500 dark:hover:text-white transition-colors">Yacht Rentals</a>
          </div>
        </div>

        {/* Links Column 2 */}
        <div className="md:col-span-2 flex flex-col gap-3">
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest font-mono">
            Policies
          </span>
          <div className="flex flex-col gap-2 text-xs text-slate-600 dark:text-slate-400">
            <a href="#" className="hover:text-blue-500 dark:hover:text-white transition-colors">Check-in / Check-out</a>
            <a href="#" className="hover:text-blue-500 dark:hover:text-white transition-colors">Early arrival charge</a>
            <a href="#" className="hover:text-blue-500 dark:hover:text-white transition-colors">Cancellation guidelines</a>
            <a href="#" className="hover:text-blue-500 dark:hover:text-white transition-colors">Pet allowance rules</a>
          </div>
        </div>

        {/* Newsletter subscription */}
        <div className="md:col-span-4 flex flex-col gap-3">
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest font-mono">
            Royal Haven Bulletin
          </span>
          <p className="text-xs text-slate-400 dark:text-slate-400 leading-normal">
            Subscribe to our seasonal newsletters for exclusive booking voucher codes and gourmet food packages.
          </p>

          <form onSubmit={handleSubscribe} className="flex gap-2 mt-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="guest@example.com"
              className="flex-1 text-xs px-3.5 py-2.5 rounded-xl border dark:border-white/10 border-slate-200 dark:bg-slate-900 bg-white dark:text-white focus:ring-1 focus:ring-blue-500 focus:outline-none"
            />
            <button
              type="submit"
              className="p-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white shadow-md transition-colors cursor-pointer"
              aria-label="Subscribe"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>

      {/* Copy row */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 border-t dark:border-white/5 border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-mono">
        <span>&copy; 2026 Royal Haven Resort & Spa. All rights reserved.</span>
        <div className="flex gap-4">
          <a href="#" className="hover:underline">Privacy SLA</a>
          <a href="#" className="hover:underline">Guest Agreement</a>
        </div>
      </div>
    </footer>
  );
}
