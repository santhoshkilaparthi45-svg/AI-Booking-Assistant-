import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, ArrowLeft, Check, Sparkles, AlertCircle, 
  Cpu, Database, ShieldAlert, BarChart, Server, Layers, ShoppingBag, Store, HeartPulse, Cpu as CpuIcon, Briefcase, Home
} from 'lucide-react';
import { industries } from '../data/servicesData';

// Map industry icons
const industryIcons = {
  ShoppingBag: ShoppingBag,
  Store: Store,
  HeartPulse: HeartPulse,
  Cpu: CpuIcon,
  Briefcase: Briefcase,
  Home: Home
};

export default function RecommendationFlow({ 
  initialProblem, 
  initialIndustry,
  initialTags,
  onCompleteAnalysis, 
  onReset 
}) {
  const [step, setStep] = useState(1);
  const [selectedIndustry, setSelectedIndustry] = useState(initialIndustry || '');
  const [problemText, setProblemText] = useState(initialProblem || '');
  const [selectedTags, setSelectedTags] = useState(initialTags || []);
  const [loadingText, setLoadingText] = useState('Initializing cognitive diagnostics...');
  const [loadingProgress, setLoadingProgress] = useState(0);

  const problemTags = [
    'Website Development', 'CRM Setup', 'AI Chatbots', 'WhatsApp Marketing',
    'SEO Optimization', 'Call Center Setup', 'Social Media Marketing', 'Lead Automation'
  ];

  // If a preset was selected from Hero, synchronize state and go directly to analysis loader or step 3
  useEffect(() => {
    if (initialProblem) {
      setProblemText(initialProblem);
      if (initialIndustry) setSelectedIndustry(initialIndustry);
      if (initialTags) setSelectedTags(initialTags);
      setStep(3); // Go straight to analyzer animation
    }
  }, [initialProblem, initialIndustry, initialTags]);

  // AI Loading step simulation
  useEffect(() => {
    if (step !== 3) return;

    setLoadingProgress(0);
    const logs = [
      'Tokenizing business description...',
      'Mapping NLP semantic vectors to industry templates...',
      'Auditing automation compatibility parameters...',
      'Synthesizing CRM & API workflow blueprints...',
      'Calculating estimated return-on-investment parameters...',
      'Compiling custom action priority pipeline...'
    ];

    let currentLogIndex = 0;
    
    const interval = setInterval(() => {
      setLoadingProgress((prev) => {
        const next = prev + 2;
        if (next >= 100) {
          clearInterval(interval);
          // Finish and trigger parent callback
          setTimeout(() => {
            onCompleteAnalysis(selectedIndustry, problemText, selectedTags);
          }, 600);
          return 100;
        }
        
        // Change text based on progress
        const logIdx = Math.floor((next / 100) * logs.length);
        if (logIdx !== currentLogIndex && logs[logIdx]) {
          currentLogIndex = logIdx;
          setLoadingText(logs[logIdx]);
        }

        return next;
      });
    }, 80);

    return () => clearInterval(interval);
  }, [step, selectedIndustry, problemText, selectedTags, onCompleteAnalysis]);

  const handleTagToggle = (tag) => {
    setSelectedTags((prev) => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const nextStep = () => {
    setStep((prev) => prev + 1);
  };

  const prevStep = () => {
    setStep((prev) => prev - 1);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-0 py-8">
      {/* Step Progress Tracker */}
      {step <= 2 && (
        <div className="flex items-center justify-between mb-8 max-w-md mx-auto">
          {[1, 2].map((i) => (
            <React.Fragment key={i}>
              <div className="flex items-center gap-2">
                <div 
                  className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs transition-all duration-300 ${
                    step >= i 
                      ? 'bg-gradient-to-r from-brand-blue to-brand-violet text-white ring-4 ring-brand-blue/15' 
                      : 'dark:bg-slate-800 bg-slate-100 dark:text-slate-400 text-slate-500 border dark:border-white/5 border-slate-200'
                  }`}
                >
                  {step > i ? <Check className="w-4.5 h-4.5" /> : i}
                </div>
                <span className={`text-xs font-semibold ${step >= i ? 'dark:text-white text-slate-800' : 'text-slate-400'}`}>
                  {i === 1 ? 'Industry Type' : 'Describe Problems'}
                </span>
              </div>
              {i === 1 && (
                <div className={`flex-1 h-0.5 mx-4 transition-all duration-500 ${step > 1 ? 'bg-gradient-to-r from-brand-blue to-brand-violet' : 'dark:bg-slate-800 bg-slate-200'}`} />
              )}
            </React.Fragment>
          ))}
        </div>
      )}

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -15 }}
            transition={{ duration: 0.3 }}
            className="text-center"
          >
            <h2 className="text-2xl font-bold dark:text-white text-slate-900 tracking-tight">
              Select Your Industry Type
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
              We personalize recommendations depending on standard industry workflows.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-8">
              {industries.map((ind) => {
                const IconComponent = industryIcons[ind.icon] || ShoppingBag;
                const isSelected = selectedIndustry === ind.id;
                return (
                  <button
                    key={ind.id}
                    onClick={() => setSelectedIndustry(ind.id)}
                    className={`p-5 rounded-2xl border text-left flex flex-col gap-3 transition-all duration-300 ${
                      isSelected 
                        ? 'border-brand-blue dark:border-brand-cyan bg-brand-blue/5 dark:bg-brand-blue/10 scale-[1.02]' 
                        : 'dark:border-white/5 border-slate-200 dark:bg-white/5 bg-white hover:bg-slate-50 dark:hover:bg-white/10 hover:border-slate-300 dark:hover:border-white/10'
                    }`}
                  >
                    <div 
                      className={`p-2.5 rounded-xl w-fit transition-colors ${
                        isSelected 
                          ? 'bg-brand-blue text-white' 
                          : 'dark:bg-white/5 bg-slate-100 dark:text-slate-300 text-slate-600'
                      }`}
                    >
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-sm text-slate-800 dark:text-white">
                      {ind.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex justify-end mt-8">
              <button
                disabled={!selectedIndustry}
                onClick={nextStep}
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl font-bold text-sm bg-brand-blue hover:bg-brand-blue/90 text-white disabled:opacity-40 transition-all shadow-md shadow-brand-blue/20"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -15 }}
            transition={{ duration: 0.3 }}
            className="text-left"
          >
            <h2 className="text-2xl font-bold dark:text-white text-slate-900 tracking-tight text-center">
              Describe Your Challenges
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 text-center">
              Provide details on what manual bottlenecks, lead losses, or support dropouts occur in your company.
            </p>

            <div className="mt-8 flex flex-col gap-6">
              {/* Text description */}
              <div>
                <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                  Business Problem Description
                </label>
                <textarea
                  value={problemText}
                  onChange={(e) => setProblemText(e.target.value)}
                  placeholder="Explain what is going wrong... e.g. Our current CRM contains duplicate files, email templates are sent manually, website loading is slow, and customers complain about waiting on support tickets."
                  className="w-full min-h-[140px] text-sm p-4 rounded-xl border dark:border-white/10 border-slate-200 dark:bg-slate-900/60 bg-white dark:text-white text-slate-800 focus:ring-2 focus:ring-brand-blue focus:outline-none placeholder:text-slate-400"
                />
              </div>

              {/* Tag Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-3">
                  Select related solution sectors (Optional)
                </label>
                <div className="flex flex-wrap gap-2">
                  {problemTags.map((tag) => {
                    const isSelected = selectedTags.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => handleTagToggle(tag)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all duration-200 ${
                          isSelected 
                            ? 'bg-gradient-to-r from-brand-blue to-brand-violet text-white border-transparent shadow-sm' 
                            : 'dark:border-white/5 border-slate-200 dark:bg-white/5 bg-slate-50 dark:text-slate-300 text-slate-600 hover:border-slate-300 dark:hover:border-white/15'
                        }`}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center mt-8">
              <button
                onClick={prevStep}
                className="flex items-center gap-1 px-4 py-2.5 rounded-xl font-semibold text-sm border dark:border-white/10 border-slate-200 dark:text-white text-slate-700 hover:bg-slate-50 dark:hover:bg-white/5 transition-all"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>

              <button
                disabled={!problemText.trim()}
                onClick={nextStep}
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl font-bold text-sm bg-gradient-to-r from-brand-blue to-brand-violet hover:opacity-90 text-white disabled:opacity-40 transition-all shadow-md shadow-brand-blue/25"
              >
                <span>Analyze Requirements</span>
                <Sparkles className="w-4 h-4 text-white" />
              </button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-12 max-w-lg mx-auto"
          >
            {/* Holographic Glowing Analyzer Widget */}
            <div className="relative w-44 h-44 mb-8">
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue to-brand-violet rounded-full blur-xl opacity-30 animate-pulse" />
              
              {/* Rotating Outer Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                className="w-full h-full border-4 border-dashed border-brand-cyan/35 rounded-full flex items-center justify-center p-2"
              >
                {/* Rotating Inner Ring */}
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                  className="w-full h-full border border-double border-white/20 rounded-full flex items-center justify-center"
                >
                  <Cpu className="w-12 h-12 text-brand-cyan drop-shadow-[0_0_12px_rgba(6,182,212,0.6)] animate-pulse" />
                </motion.div>
              </motion.div>

              {/* Progress Dial */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-xs font-mono font-bold text-white mt-12 bg-slate-950/80 px-2.5 py-1 rounded-full border border-white/10">
                {loadingProgress}%
              </div>
            </div>

            <h3 className="text-xl font-bold dark:text-white text-slate-900 mb-2">
              Analyzing Digital Footprint
            </h3>
            
            {/* Terminal Style Diagnostics Logs */}
            <div className="w-full mt-4 p-4 rounded-xl border dark:border-white/5 border-slate-200 dark:bg-black/60 bg-slate-900/5 font-mono text-xs text-left overflow-hidden min-h-[100px] flex flex-col gap-1.5 shadow-inner">
              <div className="flex items-center gap-1.5 text-slate-500">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-500 animate-ping" />
                <span>$ query --model antigravity-gemini-v3</span>
              </div>
              <div className="text-brand-cyan font-semibold flex items-center gap-1.5 mt-1">
                <Database className="w-3.5 h-3.5" />
                <span className="truncate">{loadingText}</span>
              </div>
              <div className="text-slate-400 mt-2 text-[10px]">
                Vector match index confidence score: {Math.max(62, Math.round(loadingProgress * 0.95))}%
              </div>

              {/* Glowing Loader Bar */}
              <div className="w-full bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-brand-blue to-brand-cyan"
                  style={{ width: `${loadingProgress}%` }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
