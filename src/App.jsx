import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, ShieldAlert, BarChart2, Calendar, 
  ArrowRight, X, Check, BookOpen, Layers, Lightbulb 
} from 'lucide-react';

// Component imports
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import RecommendationFlow from './components/RecommendationFlow';
import ServiceCard from './components/ServiceCard';
import ComparisonModal from './components/ComparisonModal';
import DashboardView from './components/DashboardView';
import BookingSection from './components/BookingSection';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import Toast from './components/Toast';
import Onboarding from './components/Onboarding';

// Database & analyzer imports
import { analyzeBusinessNeeds } from './data/servicesData';

export default function App() {
  // Navigation & UI States
  const [activeTab, setActiveTab] = useState('home');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [toasts, setToasts] = useState([]);
  const [showOnboarding, setShowOnboarding] = useState(true);

  // Recommendation engine state
  const [recommendationResult, setRecommendationResult] = useState(null);
  const [problemDescription, setProblemDescription] = useState('');
  const [industrySelected, setIndustrySelected] = useState('');
  const [tagsSelected, setTagsSelected] = useState([]);
  const [isFlowActive, setIsFlowActive] = useState(false);

  // Comparison & Details States
  const [comparedServices, setComparedServices] = useState([]);
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);
  const [activeDetailsService, setActiveDetailsService] = useState(null);

  // Initialize Dark Mode by default
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      root.style.backgroundColor = '#030712'; // dark-950
    } else {
      root.classList.remove('dark');
      root.style.backgroundColor = '#f8fafc'; // slate-50
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    addToast({
      title: isDarkMode ? 'Light Mode Active' : 'Dark Mode Active',
      message: isDarkMode ? 'Switched to modern clean interface.' : 'Switched to premium night theme.',
      type: 'info'
    });
  };

  // Toast notifications helpers
  const addToast = ({ title, message, type }) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, title, message, type }]);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Triggered when a problem is submitted (either via Hero chatbot or preset scenarios)
  const handleStartAnalysis = (desc, industry = '', tags = []) => {
    setProblemDescription(desc);
    setIndustrySelected(industry);
    setTagsSelected(tags);
    setIsFlowActive(true);
    // Smooth scroll to recommendation widget
    const flowElem = document.getElementById('recommendation-flow-section');
    if (flowElem) {
      flowElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Triggered when the step-by-step diagnostic completes
  const handleCompleteAnalysis = (industry, desc, tags) => {
    const result = analyzeBusinessNeeds(industry, desc, tags);
    setRecommendationResult(result);
    setIsFlowActive(false);

    addToast({
      title: 'AI Analysis Complete',
      message: `Identified ${result.recommendedServices.length} digital solutions. Confidence score: ${result.confidenceScore}%.`,
      type: 'success'
    });

    // Auto-scroll to results grid
    setTimeout(() => {
      const resultsElem = document.getElementById('results-section');
      if (resultsElem) {
        resultsElem.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  // Toggle comparison state for a service card
  const handleToggleCompare = (service) => {
    setComparedServices((prev) => {
      const exists = prev.find((s) => s.id === service.id);
      if (exists) {
        addToast({
          title: 'Removed from Compare',
          message: `${service.title} removed from comparison matrix.`,
          type: 'info'
        });
        return prev.filter((s) => s.id !== service.id);
      } else {
        if (prev.length >= 3) {
          addToast({
            title: 'Limit Reached',
            message: 'You can compare a maximum of 3 services side-by-side.',
            type: 'error'
          });
          return prev;
        }
        addToast({
          title: 'Added to Compare',
          message: `${service.title} added to comparison matrix.`,
          type: 'success'
        });
        return [...prev, service];
      }
    });
  };

  const handleResetFlow = () => {
    setRecommendationResult(null);
    setProblemDescription('');
    setIndustrySelected('');
    setTagsSelected([]);
    setIsFlowActive(false);
    setComparedServices([]);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans transition-colors duration-300 dark:bg-brand-dark bg-slate-50 dark:text-white text-slate-800">
      
      {/* Dynamic Glowing Nodes */}
      <div className="fixed top-0 left-1/4 w-[40rem] h-[40rem] rounded-full bg-brand-blue/5 dark:bg-brand-blue/10 blur-[120px] pointer-events-none -z-10" />
      <div className="fixed bottom-0 right-1/4 w-[35rem] h-[35rem] rounded-full bg-brand-violet/5 dark:bg-brand-violet/10 blur-[100px] pointer-events-none -z-10" />

      {/* Navbar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isDarkMode={isDarkMode} 
        toggleDarkMode={toggleDarkMode}
        addToast={addToast}
        hasRecommendationResult={!!recommendationResult}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full relative">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div
              key="home-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              {/* Hero Area */}
              {!isFlowActive && !recommendationResult && (
                <HeroSection 
                  onStartAnalysis={handleStartAnalysis} 
                  setActiveTab={setActiveTab} 
                />
              )}

              {/* Recommendation Flow Section */}
              {(isFlowActive || (!recommendationResult && problemDescription)) && (
                <div id="recommendation-flow-section" className="py-12 border-t dark:border-white/5 border-slate-200 bg-white/40 dark:bg-slate-900/10 backdrop-blur-sm">
                  <RecommendationFlow 
                    initialProblem={problemDescription}
                    initialIndustry={industrySelected}
                    initialTags={tagsSelected}
                    onCompleteAnalysis={handleCompleteAnalysis}
                    onReset={handleResetFlow}
                  />
                </div>
              )}

              {/* Results Recommendations Section */}
              {recommendationResult && (
                <motion.div 
                  id="results-section"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="max-w-7xl mx-auto px-4 md:px-8 py-16"
                >
                  {/* Results Header */}
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10 pb-6 border-b dark:border-white/5 border-slate-200">
                    <div>
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 mb-3">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>AI Stack Diagnostics Successful</span>
                      </div>
                      <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
                        Your Recommended Service Suite
                      </h2>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-xl">
                        Based on your operational bottlenecks, we matched the following digital services. Access the Analytics Dashboard to view simulated growth charts.
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => {
                          setActiveTab('dashboard');
                          addToast({
                            title: 'Dashboard Unlocked',
                            message: 'Viewing financial projections and growth scoring.',
                            type: 'success'
                          });
                        }}
                        className="flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl text-xs font-bold bg-white/5 dark:bg-white/5 border dark:border-white/10 border-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 dark:text-white text-slate-700 transition-all"
                      >
                        <BarChart2 className="w-4 h-4 text-brand-cyan" />
                        <span>View Analytics Dashboard</span>
                      </button>

                      <button
                        onClick={handleResetFlow}
                        className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-400 hover:text-slate-200 transition-all border border-dashed dark:border-white/10 border-slate-200"
                      >
                        Restart Diagnostics
                      </button>
                    </div>
                  </div>

                  {/* Grid of Recommended Services */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {recommendationResult.recommendedServices.map((service) => {
                      const isTop = recommendationResult.topPriorityIds.includes(service.id);
                      const isSec = recommendationResult.secondaryPriorityIds.includes(service.id);
                      const isCompared = !!comparedServices.find((s) => s.id === service.id);

                      return (
                        <ServiceCard
                          key={service.id}
                          service={service}
                          isTopPriority={isTop}
                          isSecondaryPriority={isSec}
                          isCompared={isCompared}
                          onToggleCompare={handleToggleCompare}
                          onLearnMore={setActiveDetailsService}
                        />
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Booking Scheduler Section */}
              <div className="border-t dark:border-white/5 border-slate-100 bg-white/20 dark:bg-brand-dark/20 backdrop-blur-sm">
                <BookingSection addToast={addToast} />
              </div>

              {/* Reviews & Social Proof */}
              <Testimonials />
            </motion.div>
          )}

          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <DashboardView 
                recommendationData={recommendationResult} 
                onBookCall={() => setActiveTab('booking')}
              />
            </motion.div>
          )}

          {activeTab === 'booking' && (
            <motion.div
              key="booking-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <BookingSection addToast={addToast} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Floating Comparison Tray */}
      {comparedServices.length > 0 && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-40 max-w-xl w-full px-4"
        >
          <div 
            className="p-4 rounded-2xl border dark:border-brand-blue/30 border-brand-blue/20 shadow-2xl flex items-center justify-between gap-4"
            style={{
              background: 'rgba(11, 21, 40, 0.95)',
              backdropFilter: 'blur(16px)',
              boxShadow: '0 20px 40px -15px rgba(0,0,0,0.5)'
            }}
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-brand-blue rounded-xl text-white">
                <Layers className="w-4 h-4 animate-pulse" />
              </div>
              <div className="text-left">
                <span className="text-[10px] text-brand-cyan block font-bold font-mono">Comparison Tray</span>
                <span className="text-xs font-bold text-white">
                  {comparedServices.length} {comparedServices.length === 1 ? 'Service' : 'Services'} Chosen
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setComparedServices([])}
                className="text-xs text-slate-400 hover:text-white px-2 py-1.5 transition-colors"
              >
                Clear
              </button>

              <button
                onClick={() => setIsComparisonOpen(true)}
                className="flex items-center gap-1 bg-brand-blue hover:bg-brand-blue/80 text-white font-bold text-xs px-4 py-2 rounded-xl transition-all shadow-md"
              >
                <span>Compare Matrix</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Component Modals */}
      <ComparisonModal
        isOpen={isComparisonOpen}
        comparedServices={comparedServices}
        onClose={() => setIsComparisonOpen(false)}
        onBookCall={() => setActiveTab('booking')}
      />

      {/* Service Detail Info Modal Overlay */}
      <AnimatePresence>
        {activeDetailsService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveDetailsService(null)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg p-6 rounded-3xl border glass-dark shadow-2xl z-10 text-left"
              style={{
                background: 'rgba(11, 21, 40, 0.98)',
                borderColor: 'rgba(37, 99, 235, 0.25)',
              }}
            >
              <div className="flex justify-between items-start gap-4 mb-4 pb-3 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-brand-blue text-white rounded-lg">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <h3 className="font-bold text-base text-white">{activeDetailsService.title}</h3>
                </div>
                <button
                  onClick={() => setActiveDetailsService(null)}
                  className="p-1 rounded-lg border border-white/10 text-slate-400 hover:text-white hover:bg-white/5"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="flex flex-col gap-4 text-xs">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Solution Overview</span>
                  <p className="text-slate-300 leading-relaxed mt-1">{activeDetailsService.fullDetails}</p>
                </div>

                <div className="grid grid-cols-3 gap-3 border-y border-white/5 py-3 font-mono">
                  <div>
                    <span className="text-[9px] text-slate-500 block">EST. BUDGET</span>
                    <span className="font-bold text-brand-cyan text-[11px]">{activeDetailsService.priceRange}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-500 block">SETUP TIME</span>
                    <span className="font-bold text-white text-[11px]">{activeDetailsService.setupTime}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-500 block">FORECAST ROI</span>
                    <span className="font-bold text-emerald-400 text-[11px]">{activeDetailsService.roiPotential}</span>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider mb-2">Detailed Advantages</span>
                  <div className="flex flex-col gap-2">
                    {activeDetailsService.benefits.map((benefit, index) => (
                      <div key={index} className="flex items-start gap-2 text-slate-300 leading-normal">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-white/5">
                <button
                  onClick={() => setActiveDetailsService(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-white"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    setActiveDetailsService(null);
                    setActiveTab('booking');
                  }}
                  className="flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-brand-blue to-brand-violet text-white shadow-md hover:opacity-90"
                >
                  <span>Inquire Solution</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <Footer addToast={addToast} />

      {/* Onboarding Interactive Guide Overlay */}
      {showOnboarding && (
        <Onboarding
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onComplete={() => {
            setShowOnboarding(false);
            addToast({
              title: 'Tutorial Finished',
              message: 'You are now ready to run business diagnostics.',
              type: 'success'
            });
          }}
        />
      )}

      {/* Toast Notification Container */}
      <Toast toasts={toasts} removeToast={removeToast} />

    </div>
  );
}
