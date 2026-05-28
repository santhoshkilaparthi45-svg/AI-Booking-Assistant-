import React, { useState } from 'react';
import { Layers, Moon, Sun, Menu, X, ArrowRight, Bell, Sparkles } from 'lucide-react';

export default function Navbar({ 
  activeTab, 
  setActiveTab, 
  isDarkMode, 
  toggleDarkMode, 
  addToast,
  customerBookingsCount
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const mockNotifications = [
    { id: 1, title: 'AI Assistant Active', text: 'Ask about open slots, prices, or cancellation terms.', time: 'Just now' },
    customerBookingsCount > 0 ? { id: 2, title: 'Appointment Confirmed', text: 'You have a confirmed booking. View details.', time: '1 min ago' } : null
  ].filter(Boolean);

  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'chat', label: 'AI Assistant' },
    { id: 'scheduler', label: 'Booking Scheduler' },
    { id: 'offers', label: 'Offers & Pricing' },
    { id: 'info', label: 'Business Info' },
    { id: 'customer', label: 'My Bookings' },
    { id: 'admin', label: 'Admin Portal' }
  ];

  return (
    <nav className="sticky top-0 z-50 w-full transition-all duration-300 border-b backdrop-blur-md bg-opacity-70 dark:bg-slate-900/70 bg-white/70 dark:border-white/5 border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 flex-nowrap">
          
          {/* Logo */}
          <div 
            onClick={() => { setActiveTab('home'); setMobileMenuOpen(false); }}
            className="flex items-center gap-2.5 cursor-pointer group flex-shrink-0"
          >
            <div className="relative p-2 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 text-white shadow-lg group-hover:scale-105 transition-transform duration-200">
              <Layers className="w-5 h-5" />
              <div className="absolute inset-0 bg-white/20 rounded-xl filter blur-sm scale-110 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div>
              <span className="font-bold text-base md:text-lg tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-200 bg-clip-text text-transparent">
                BookAI
              </span>
              <span className="text-[9px] block font-semibold text-blue-500 uppercase tracking-widest leading-none">
                SaaS Portal
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden xl:flex items-center gap-1">
            {menuItems.map((link) => (
              <button
                key={link.id}
                onClick={() => setActiveTab(link.id)}
                className={`relative px-3.5 py-2 rounded-xl text-xs md:text-sm font-medium transition-all duration-300 ${
                  activeTab === link.id
                    ? 'dark:text-white text-blue-600'
                    : 'dark:text-slate-400 text-slate-600 dark:hover:text-white hover:text-blue-600 hover:bg-slate-100 dark:hover:bg-white/5'
                }`}
              >
                <span className="flex items-center gap-1">
                  {link.id === 'chat' && <Sparkles className="w-3.5 h-3.5 text-blue-400" />}
                  {link.label}
                  {link.id === 'customer' && customerBookingsCount > 0 && (
                    <span className="ml-1 w-2.5 h-2.5 bg-blue-500 rounded-full animate-pulse" />
                  )}
                </span>
                {activeTab === link.id && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-gradient-to-r from-blue-600 to-indigo-500 rounded-full" />
                )}
              </button>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="hidden xl:flex items-center gap-3 flex-shrink-0">
            {/* Notification Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2.5 rounded-xl border dark:border-white/10 border-slate-200 dark:text-slate-300 text-slate-600 dark:hover:text-white hover:text-slate-900 transition-colors"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                {mockNotifications.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-blue-500 rounded-full animate-pulse border border-white dark:border-slate-900" />
                )}
              </button>

              {showNotifications && (
                <div 
                  className="absolute right-0 mt-3 w-80 p-3 rounded-2xl border glass-dark shadow-2xl z-50 text-left"
                  style={{ background: 'rgba(15, 23, 42, 0.95)', borderColor: 'rgba(255, 255, 255, 0.08)' }}
                >
                  <div className="flex justify-between items-center mb-2 pb-2 border-b border-white/10">
                    <span className="text-xs font-semibold text-slate-300">Notifications</span>
                    <button 
                      onClick={() => setShowNotifications(false)}
                      className="text-[10px] text-blue-400 hover:underline"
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
              className="p-2.5 rounded-xl border dark:border-white/10 border-slate-200 dark:text-slate-300 text-slate-600 dark:hover:text-white hover:text-slate-900 transition-colors"
              aria-label="Toggle Theme"
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Main CTA */}
            <button
              onClick={() => setActiveTab('scheduler')}
              className="flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-blue-600 to-indigo-500 hover:opacity-95 text-white shadow-lg shadow-blue-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
            >
              <span>Book Appointment</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile menu button and quick triggers */}
          <div className="xl:hidden flex items-center gap-2 flex-shrink-0">
            <button
              onClick={() => setActiveTab('chat')}
              className={`p-2 rounded-xl border transition-colors ${
                activeTab === 'chat'
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'dark:border-white/10 border-slate-200 dark:text-slate-300 text-slate-600 hover:text-slate-900'
              }`}
              aria-label="Quick AI Chat"
            >
              <Sparkles className="w-4 h-4 text-blue-400" />
            </button>

            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-xl border dark:border-white/10 border-slate-200 dark:text-slate-300 text-slate-600 hover:text-slate-900 transition-colors"
              aria-label="Toggle Theme"
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl border dark:border-white/10 border-slate-200 dark:text-slate-300 text-slate-600 hover:text-slate-900 transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t dark:border-white/10 border-slate-200 py-3 px-4 flex flex-col gap-2 bg-white dark:bg-slate-950 transition-all">
          {menuItems.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                setActiveTab(link.id);
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeTab === link.id
                  ? 'bg-blue-500/10 dark:text-white text-blue-600 font-semibold'
                  : 'dark:text-slate-300 text-slate-600 hover:bg-slate-100 dark:hover:bg-white/5'
              }`}
            >
              <span className="flex items-center gap-2">
                {link.id === 'chat' && <Sparkles className="w-4 h-4 text-blue-500 animate-pulse" />}
                {link.label}
              </span>
            </button>
          ))}
          <button
            onClick={() => { setActiveTab('scheduler'); setMobileMenuOpen(false); }}
            className="w-full mt-2 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-blue-600 to-indigo-500 text-white shadow-lg"
          >
            <span>Book Appointment</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </nav>
  );
}
