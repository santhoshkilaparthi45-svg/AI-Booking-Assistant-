import React, { useState } from 'react';
import { Sparkles, Moon, Sun, Menu, X, ArrowRight, Bell } from 'lucide-react';

export default function Navbar({ 
  activeTab, 
  setActiveTab, 
  isDarkMode, 
  toggleDarkMode, 
  addToast,
  hasRecommendationResult
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const mockNotifications = [
    { id: 1, title: 'AI Stack Recommendation Ready', text: 'Based on SaaS industry diagnostics', time: 'Just now' },
    { id: 2, title: 'Booking Confirmed', text: 'Meeting with expert at May 30, 2:00 PM', time: '1 hour ago' }
  ];

  return (
    <nav className="sticky top-0 z-50 w-full transition-all duration-300 border-b backdrop-blur-md bg-opacity-70 dark:bg-brand-dark/70 bg-white/70 dark:border-white/10 border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div 
            onClick={() => { setActiveTab('home'); setMobileMenuOpen(false); }}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="relative p-2 rounded-xl bg-gradient-to-tr from-brand-blue to-brand-violet text-white shadow-lg group-hover:scale-105 transition-transform duration-200">
              <Sparkles className="w-5 h-5" />
              <div className="absolute inset-0 bg-white/20 rounded-xl filter blur-sm scale-110 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-200 bg-clip-text text-transparent">
                Advisor
              </span>
              <span className="text-[10px] block font-semibold text-brand-blue uppercase tracking-widest leading-none">
                AI Agent
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1.5">
            {[
              { id: 'home', label: 'Home Advisor' },
              { id: 'dashboard', label: 'Analytics Dashboard', disabledHint: !hasRecommendationResult ? 'Run recommendation flow first!' : null },
              { id: 'booking', label: 'Book Consultation' }
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  if (link.disabledHint) {
                    addToast({
                      title: 'Analytics Locked',
                      message: link.disabledHint,
                      type: 'info'
                    });
                    return;
                  }
                  setActiveTab(link.id);
                }}
                className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  activeTab === link.id
                    ? 'dark:text-white text-brand-blue'
                    : 'dark:text-slate-400 text-slate-600 dark:hover:text-white hover:text-brand-blue hover:bg-slate-100 dark:hover:bg-white/5'
                }`}
              >
                {link.label}
                {activeTab === link.id && (
                  <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-brand-blue to-brand-violet rounded-full" />
                )}
                {link.disabledHint && (
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-brand-violet rounded-full animate-pulse" />
                )}
              </button>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            {/* Notification Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 rounded-xl border dark:border-white/10 border-slate-200 dark:text-slate-300 text-slate-600 dark:hover:text-white hover:text-slate-900 transition-colors"
              >
                <Bell className="w-4 h-4" />
                {hasRecommendationResult && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full animate-pulse" />
                )}
              </button>

              {showNotifications && (
                <div 
                  className="absolute right-0 mt-3 w-80 p-3 rounded-2xl border glass-dark shadow-2xl z-50 text-left"
                  style={{ background: 'rgba(11, 21, 40, 0.95)', borderColor: 'rgba(255, 255, 255, 0.08)' }}
                >
                  <div className="flex justify-between items-center mb-2 pb-2 border-b border-white/10">
                    <span className="text-xs font-semibold text-slate-300">Notifications</span>
                    <button 
                      onClick={() => setShowNotifications(false)}
                      className="text-[10px] text-brand-cyan hover:underline"
                    >
                      Dismiss all
                    </button>
                  </div>
                  <div className="flex flex-col gap-2">
                    {mockNotifications.map(n => (
                      <div key={n.id} className="p-2 rounded-lg hover:bg-white/5 transition-all text-xs">
                        <div className="font-semibold text-white">{n.title}</div>
                        <div className="text-slate-400 mt-0.5">{n.text}</div>
                        <div className="text-[9px] text-slate-500 mt-1">{n.time}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-xl border dark:border-white/10 border-slate-200 dark:text-slate-300 text-slate-600 dark:hover:text-white hover:text-slate-900 transition-colors"
              aria-label="Toggle dark/light theme"
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Main CTA */}
            <button
              onClick={() => setActiveTab('booking')}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold bg-gradient-to-r from-brand-blue to-brand-violet hover:opacity-90 text-white shadow-lg shadow-brand-blue/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <span>Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-xl border dark:border-white/10 border-slate-200 dark:text-slate-300 text-slate-600 hover:text-slate-900 transition-colors"
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl border dark:border-white/10 border-slate-200 dark:text-slate-300 text-slate-600 hover:text-slate-900 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t dark:border-white/10 border-slate-200 py-3 px-4 flex flex-col gap-2 bg-white dark:bg-brand-dark transition-all">
          {[
            { id: 'home', label: 'Home Advisor' },
            { id: 'dashboard', label: 'Analytics Dashboard', disabledHint: !hasRecommendationResult ? 'Run recommendation flow first!' : null },
            { id: 'booking', label: 'Book Consultation' }
          ].map((link) => (
            <button
              key={link.id}
              onClick={() => {
                if (link.disabledHint) {
                  addToast({
                    title: 'Analytics Locked',
                    message: link.disabledHint,
                    type: 'info'
                  });
                  return;
                }
                setActiveTab(link.id);
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeTab === link.id
                  ? 'bg-brand-blue/10 dark:text-white text-brand-blue font-semibold'
                  : 'dark:text-slate-300 text-slate-600 hover:bg-slate-100 dark:hover:bg-white/5'
              }`}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => { setActiveTab('booking'); setMobileMenuOpen(false); }}
            className="w-full mt-2 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-brand-blue to-brand-violet text-white shadow-lg"
          >
            <span>Book Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </nav>
  );
}
