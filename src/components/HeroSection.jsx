import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, MessageSquare, ArrowRight, Zap, Play, Terminal } from 'lucide-react';
import { sampleProblemTemplates } from '../data/servicesData';

export default function HeroSection({ onStartAnalysis, setActiveTab }) {
  const [problemDescription, setProblemDescription] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!problemDescription.trim()) return;
    onStartAnalysis(problemDescription);
  };

  const handleSelectScenario = (scenario) => {
    setProblemDescription(scenario.description);
    // Auto-scroll slightly or initiate analysis
    onStartAnalysis(scenario.description, scenario.industryId, scenario.tags);
  };

  return (
    <section className="relative overflow-hidden pt-12 pb-20 px-4 md:px-8 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
      {/* Decorative Orbs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-brand-blue/10 rounded-full blur-3xl -z-10 animate-pulse-slow" />
      <div className="absolute bottom-1/10 right-1/4 w-80 h-80 bg-brand-violet/10 rounded-full blur-3xl -z-10" />

      {/* Hero Left Content */}
      <div className="flex-1 text-left">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border dark:border-white/10 border-slate-200 dark:bg-white/5 bg-slate-50 text-xs font-semibold text-brand-blue dark:text-brand-cyan mb-6"
        >
          <Sparkles className="w-3.5 h-3.5 text-brand-violet animate-spin-slow" />
          <span>V2.4 Cloud Agentic Recommendation Suite</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight"
        >
          AI-Powered Business <br className="hidden md:inline" />
          <span className="bg-gradient-to-r from-brand-blue via-brand-cyan to-brand-violet bg-clip-text text-transparent drop-shadow-sm">
            Solution Advisor
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-base md:text-lg dark:text-slate-300 text-slate-600 mt-4 max-w-xl leading-relaxed"
        >
          Describe your business challenges and get custom, actionable software & AI-service recommendations instantly.
        </motion.p>

        {/* Input Text Box */}
        <motion.form 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          onSubmit={handleSubmit}
          className="mt-8 max-w-2xl relative"
        >
          <div 
            className={`p-1.5 rounded-2xl border transition-all duration-300 ${
              isFocused 
                ? 'dark:border-brand-blue border-brand-blue shadow-lg shadow-brand-blue/10 scale-[1.01]' 
                : 'dark:border-white/10 border-slate-200 dark:bg-slate-900/60 bg-white shadow-xl'
            }`}
          >
            <div className="flex items-start gap-3 p-3">
              <MessageSquare className="w-5 h-5 text-slate-400 mt-1 shrink-0" />
              <textarea
                value={problemDescription}
                onChange={(e) => setProblemDescription(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder="Describe your business problems... (e.g. 'We lose customer calls, deal follow ups are messy, and we copy-paste contacts manually between ads and Google Sheets.')"
                className="w-full min-h-[90px] text-sm dark:text-white text-slate-800 bg-transparent border-0 resize-none focus:outline-none focus:ring-0 placeholder:text-slate-400 dark:placeholder:text-slate-500"
              />
            </div>

            <div className="flex items-center justify-between pt-2 px-3 border-t dark:border-white/5 border-slate-100">
              <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">
                AI analyzes key words for optimal suite mapping
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('booking')}
                  className="px-4 py-2 rounded-xl text-xs font-semibold dark:text-white text-slate-700 hover:bg-slate-100 dark:hover:bg-white/5 transition-all"
                >
                  Book Call
                </button>
                <button
                  type="submit"
                  disabled={!problemDescription.trim()}
                  className="flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-brand-blue to-brand-violet hover:opacity-90 text-white transition-all shadow-md hover:scale-[1.02] disabled:opacity-40 disabled:scale-100 disabled:hover:scale-100"
                >
                  <span>Get Recommendations</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </motion.form>

        {/* Demo Preset Cards */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8"
        >
          <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 flex items-center gap-1.5 mb-3">
            <Terminal className="w-3.5 h-3.5" />
            Click a preset scenario to test the advisor instantly:
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {sampleProblemTemplates.map((scenario, index) => (
              <button
                key={index}
                type="button"
                onClick={() => handleSelectScenario(scenario)}
                className="p-3 text-left rounded-xl border dark:border-white/5 border-slate-200 dark:bg-white/5 bg-slate-50/50 hover:bg-brand-blue/5 dark:hover:bg-white/10 hover:border-brand-blue/20 dark:hover:border-brand-blue/30 transition-all duration-200"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800 dark:text-white truncate">
                    {scenario.title}
                  </span>
                  <Play className="w-2.5 h-2.5 text-brand-blue" />
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                  {scenario.description}
                </p>
              </button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Hero Right Graphic */}
      <div className="flex-1 w-full flex items-center justify-center lg:justify-end">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, cubicBezier: [0.16, 1, 0.3, 1] }}
          className="relative w-72 h-72 md:w-96 md:h-96"
        >
          {/* Holographic glowing orb background */}
          <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue/20 via-brand-cyan/20 to-brand-violet/20 rounded-full blur-2xl animate-glow" />
          
          {/* Interactive Floating Orb Container */}
          <motion.div 
            animate={{ 
              y: [0, -15, 0],
              rotate: [0, 360]
            }}
            transition={{ 
              y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
              rotate: { duration: 30, repeat: Infinity, ease: "linear" }
            }}
            className="w-full h-full border border-dashed dark:border-white/20 border-slate-300 rounded-full flex items-center justify-center p-6"
          >
            {/* Inner Rotating Ring */}
            <div className="w-5/6 h-5/6 border border-brand-cyan/40 border-double rounded-full flex items-center justify-center relative animate-pulse-slow">
              
              {/* Central AI Processor Core */}
              <div className="w-2/3 h-2/3 bg-gradient-to-tr from-brand-blue via-brand-violet to-brand-cyan rounded-full flex items-center justify-center shadow-2xl relative overflow-hidden group cursor-pointer">
                {/* Internal shine overlay */}
                <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rotate-45 transform translate-y-full group-hover:-translate-y-full" style={{ transitionDuration: '800ms' }} />
                
                <div className="absolute inset-0.5 bg-brand-dark rounded-full flex flex-col items-center justify-center p-4">
                  <Sparkles className="w-10 h-10 text-brand-cyan animate-pulse drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
                  <span className="text-[10px] font-bold text-brand-cyan mt-2 font-mono uppercase tracking-wider">
                    Core Active
                  </span>
                  <span className="text-[9px] text-slate-500 font-mono">
                    Model: Gemini v3
                  </span>
                </div>
              </div>

              {/* Orbital Nodes */}
              <div className="absolute -top-1 left-1/2 w-4 h-4 bg-brand-blue rounded-full border-2 border-white shadow-[0_0_10px_#2563eb]" />
              <div className="absolute bottom-1/4 -right-1 w-3 h-3 bg-brand-violet rounded-full border-2 border-white shadow-[0_0_8px_#8b5cf6]" />
              <div className="absolute bottom-1/5 left-0 w-3 h-3 bg-brand-cyan rounded-full border border-white shadow-[0_0_8px_#06b6d4]" />
            </div>
          </motion.div>

          {/* Floating Metric Badge */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="absolute top-1/4 -left-6 p-3 rounded-2xl glass-dark border dark:border-white/10 border-slate-200/50 shadow-xl flex items-center gap-2.5 text-xs text-left"
            style={{ background: 'rgba(11, 21, 40, 0.75)' }}
          >
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
            <div>
              <div className="font-bold text-white">Efficiency Lift</div>
              <div className="text-[10px] text-slate-400">Average +38%</div>
            </div>
          </motion.div>

          {/* Floating Integration Badge */}
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="absolute bottom-1/4 -right-6 p-3 rounded-2xl glass-dark border dark:border-white/10 border-slate-200/50 shadow-xl flex items-center gap-2 text-xs text-left"
            style={{ background: 'rgba(11, 21, 40, 0.75)' }}
          >
            <Zap className="w-4 h-4 text-amber-400 shrink-0" />
            <div>
              <div className="font-bold text-white">Match Accuracy</div>
              <div className="text-[10px] text-slate-400">97.8% Confidence</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
