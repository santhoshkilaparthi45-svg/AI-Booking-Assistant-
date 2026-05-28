import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, MessageCircle, X } from 'lucide-react';

// Component imports
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import AIAssistant from './components/AIAssistant';
import BookingSection from './components/BookingSection';
import PricingOffers from './components/PricingOffers';
import BusinessInfo from './components/BusinessInfo';
import CustomerDashboard from './components/CustomerDashboard';
import DashboardView from './components/DashboardView';
import Footer from './components/Footer';
import Toast from './components/Toast';

export default function App() {
  // Navigation & UI States
  const [activeTab, setActiveTab] = useState('home');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [toasts, setToasts] = useState([]);
  
  // Shared Booking States
  const [bookingPrefill, setBookingPrefill] = useState(null);
  const [bookings, setBookings] = useState([]);

  // Floating Chatbot Widget Open/Close State
  const [isFloatingChatOpen, setIsFloatingChatOpen] = useState(false);

  // Initialize Dark Mode colors on document root
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      root.style.backgroundColor = '#0f172a'; // dark navy background
    } else {
      root.classList.remove('dark');
      root.style.backgroundColor = '#f8fafc'; // slate-50
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    addToast({
      title: isDarkMode ? 'Light Mode Active' : 'Dark Mode Active',
      message: isDarkMode ? 'Switched to clean layout.' : 'Switched to premium night theme.',
      type: 'info'
    });
  };

  const addToast = ({ title, message, type }) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, title, message, type }]);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const handleBookingSuccess = (newBooking) => {
    setBookings((prev) => [...prev, newBooking]);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans transition-colors duration-300 dark:bg-slate-900 bg-slate-50 dark:text-white text-slate-800">
      
      {/* Background Glowing Vector Lights */}
      <div className="fixed top-0 left-1/4 w-[40rem] h-[40rem] rounded-full bg-blue-600/5 dark:bg-blue-600/10 blur-[120px] pointer-events-none -z-10 animate-pulse-slow" />
      <div className="fixed bottom-0 right-1/4 w-[35rem] h-[35rem] rounded-full bg-indigo-600/5 dark:bg-indigo-600/10 blur-[100px] pointer-events-none -z-10" />

      {/* Shared Navbar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isDarkMode={isDarkMode} 
        toggleDarkMode={toggleDarkMode}
        addToast={addToast}
        customerBookingsCount={bookings.length}
      />

      {/* Main Viewport Content switcher */}
      <main className="flex-grow w-full relative">
        <AnimatePresence mode="wait">
          
          {activeTab === 'home' && (
            <motion.div
              key="home-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <HeroSection setActiveTab={setActiveTab} />
              <FeaturesSection setActiveTab={setActiveTab} />
              
              <div className="border-t border-b dark:border-white/5 border-slate-200 dark:bg-slate-950/20 bg-slate-100/40">
                <PricingOffers 
                  setActiveTab={setActiveTab}
                  setBookingPrefill={setBookingPrefill}
                  addToast={addToast}
                />
              </div>

              <div className="border-b dark:border-white/5 border-slate-200">
                <BusinessInfo 
                  setActiveTab={setActiveTab}
                  addToast={addToast}
                />
              </div>

              <Footer addToast={addToast} />
            </motion.div>
          )}

          {activeTab === 'chat' && (
            <motion.div
              key="chat-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <AIAssistant 
                setActiveTab={setActiveTab}
                setBookingPrefill={setBookingPrefill}
                addToast={addToast}
              />
            </motion.div>
          )}

          {activeTab === 'scheduler' && (
            <motion.div
              key="scheduler-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <BookingSection 
                bookingPrefill={bookingPrefill}
                setBookingPrefill={setBookingPrefill}
                addToast={addToast}
                onBookingSuccess={handleBookingSuccess}
              />
              <Footer addToast={addToast} />
            </motion.div>
          )}

          {activeTab === 'offers' && (
            <motion.div
              key="offers-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <PricingOffers 
                setActiveTab={setActiveTab}
                setBookingPrefill={setBookingPrefill}
                addToast={addToast}
              />
              <Footer addToast={addToast} />
            </motion.div>
          )}

          {activeTab === 'info' && (
            <motion.div
              key="info-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <BusinessInfo 
                setActiveTab={setActiveTab}
                addToast={addToast}
              />
              <Footer addToast={addToast} />
            </motion.div>
          )}

          {activeTab === 'customer' && (
            <motion.div
              key="customer-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <CustomerDashboard 
                bookings={bookings}
                addToast={addToast}
              />
              <Footer addToast={addToast} />
            </motion.div>
          )}

          {activeTab === 'admin' && (
            <motion.div
              key="admin-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <DashboardView />
              <Footer addToast={addToast} />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Floating Action Trigger Button (Bottom-Right) */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsFloatingChatOpen(!isFloatingChatOpen)}
          className="p-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-500 text-white shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer group animate-glow"
          aria-label="Toggle Floating AI Assistant"
        >
          <MessageCircle className="w-5 h-5 text-white" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 text-xs font-bold text-white whitespace-nowrap">
            Ask Agent
          </span>
        </button>
      </div>

      {/* Sliding Glassmorphic AI Chat Panel Drawer */}
      <AnimatePresence>
        {isFloatingChatOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFloatingChatOpen(false)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="relative w-full max-w-lg h-full border-l dark:border-white/10 border-slate-200 dark:bg-slate-900/95 bg-white shadow-2xl z-10 flex flex-col"
              style={{
                boxShadow: '-10px 0 30px rgba(0,0,0,0.3)',
              }}
            >
              <button
                onClick={() => setIsFloatingChatOpen(false)}
                className="absolute top-4 left-4 p-2 rounded-lg border dark:border-white/10 border-slate-200 text-slate-400 hover:text-slate-800 dark:hover:text-white"
                aria-label="Close Chat Drawer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Embed AIAssistant */}
              <div className="h-full pt-10">
                <AIAssistant 
                  setActiveTab={(tab) => {
                    setActiveTab(tab);
                    setIsFloatingChatOpen(false);
                  }}
                  setBookingPrefill={setBookingPrefill}
                  addToast={addToast}
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Unified Toasts Overlay */}
      <Toast toasts={toasts} removeToast={removeToast} />

    </div>
  );
}
