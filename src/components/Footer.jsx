import React, { useState } from 'react';
import { Sparkles, Send, Link2, Globe, Share2 } from 'lucide-react';

export default function Footer({ addToast }) {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    
    addToast({
      title: 'Subscription Active!',
      message: 'You are now signed up for monthly AI operational audits.',
      type: 'success'
    });
    setEmail('');
  };

  return (
    <footer className="w-full border-t dark:border-white/5 border-slate-100 bg-slate-50 dark:bg-brand-dark/30 pt-16 pb-8 text-left">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
        {/* Brand */}
        <div className="md:col-span-4 flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-gradient-to-tr from-brand-blue to-brand-violet text-white">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="font-bold text-base tracking-tight dark:text-white text-slate-900">
              AI Advisor
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm">
            Empowering small businesses and tech operators with modular, custom GPT pipelines, CRM solutions, and custom integrations.
          </p>
          <div className="flex items-center gap-3 mt-2 text-slate-400 dark:text-slate-500">
            <a href="#" className="hover:text-brand-blue transition-colors" aria-label="Social Profile"><Globe className="w-4 h-4" /></a>
            <a href="#" className="hover:text-brand-blue transition-colors" aria-label="Social Profile"><Share2 className="w-4 h-4" /></a>
            <a href="#" className="hover:text-brand-blue transition-colors" aria-label="Social Profile"><Link2 className="w-4 h-4" /></a>
          </div>
        </div>

        {/* Links Column 1 */}
        <div className="md:col-span-2 flex flex-col gap-3">
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest font-mono">
            Sectors
          </span>
          <div className="flex flex-col gap-2 text-xs text-slate-600 dark:text-slate-400">
            <a href="#" className="hover:text-brand-blue dark:hover:text-white transition-colors">E-commerce</a>
            <a href="#" className="hover:text-brand-blue dark:hover:text-white transition-colors">Healthcare</a>
            <a href="#" className="hover:text-brand-blue dark:hover:text-white transition-colors">B2B SaaS</a>
            <a href="#" className="hover:text-brand-blue dark:hover:text-white transition-colors">Real Estate</a>
          </div>
        </div>

        {/* Links Column 2 */}
        <div className="md:col-span-2 flex flex-col gap-3">
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest font-mono">
            Integrations
          </span>
          <div className="flex flex-col gap-2 text-xs text-slate-600 dark:text-slate-400">
            <a href="#" className="hover:text-brand-blue dark:hover:text-white transition-colors">WhatsApp API</a>
            <a href="#" className="hover:text-brand-blue dark:hover:text-white transition-colors">Hubspot CRM</a>
            <a href="#" className="hover:text-brand-blue dark:hover:text-white transition-colors">Zapier Systems</a>
            <a href="#" className="hover:text-brand-blue dark:hover:text-white transition-colors">Custom AI Agents</a>
          </div>
        </div>

        {/* Newsletter subscription */}
        <div className="md:col-span-4 flex flex-col gap-3">
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest font-mono">
            Monthly Operations Audit
          </span>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
            Subscribe to receive actionable workflow automation ideas directly in your inbox.
          </p>

          <form onSubmit={handleSubscribe} className="flex gap-2 mt-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="operator@company.com"
              className="flex-1 text-xs px-3 py-2 rounded-xl border dark:border-white/10 border-slate-200 dark:bg-slate-900/50 bg-white dark:text-white focus:ring-2 focus:ring-brand-blue focus:outline-none"
            />
            <button
              type="submit"
              className="p-2 rounded-xl bg-brand-blue hover:bg-brand-blue/90 text-white shadow-md transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>

      {/* Copy row */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 border-t dark:border-white/5 border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <span>&copy; 2026 AI Advisor Inc. All rights reserved. Created with high performance modules.</span>
        <div className="flex gap-4">
          <a href="#" className="hover:underline">Privacy Terms</a>
          <a href="#" className="hover:underline">Security SLA</a>
        </div>
      </div>
    </footer>
  );
}
