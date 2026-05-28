import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, HelpCircle, X, ChevronRight } from 'lucide-react';

export default function Onboarding({ activeTab, setActiveTab, onComplete }) {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      title: 'AI Business Solution Advisor',
      description: 'Welcome! This tool recommends tailored digital services based on your business problems. Start by using the input box or selecting a demo scenario.',
      actionText: 'Next: Explore Dashboard',
      action: () => {
        setActiveTab('home');
        setCurrentStep(1);
      }
    },
    {
      title: 'AI Analytics Dashboard',
      description: 'Once you run the advisor, click the "Analytics Dashboard" link in the navbar to view growth scores, automation hours saved, and forecasted ROI graphs.',
      actionText: 'Next: Book Consultation',
      action: () => {
        setActiveTab('dashboard');
        setCurrentStep(2);
      }
    },
    {
      title: 'Consultation Calendar',
      description: 'Want a deep-dive call with technical consultants? Use our real-time interactive scheduler to choose a date, choose slots, and book your session instantly.',
      actionText: 'Finish Guide',
      action: () => {
        setActiveTab('booking');
        setCurrentStep(3);
      }
    }
  ];

  if (currentStep >= steps.length) {
    return null;
  }

  const step = steps[currentStep];

  return (
    <div className="fixed bottom-6 left-6 z-40 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="pointer-events-auto p-5 rounded-2xl border glass-dark shadow-2xl relative overflow-hidden"
          style={{
            background: 'rgba(11, 21, 40, 0.9)',
            borderColor: 'rgba(37, 99, 235, 0.25)',
            boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)'
          }}
        >
          {/* Animated Background Glow */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-brand-blue/20 rounded-full blur-2xl -z-10" />
          <div className="absolute bottom-0 left-0 w-20 h-20 bg-brand-violet/20 rounded-full blur-xl -z-10" />

          <div className="flex justify-between items-start gap-2 mb-3">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-brand-blue/25 text-brand-cyan">
                <Sparkles className="w-4 h-4 animate-pulse" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-cyan">
                Interactive Guide
              </span>
            </div>
            <button
              onClick={onComplete}
              className="text-slate-400 hover:text-white transition-colors duration-200"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <h4 className="text-base font-bold text-white mb-2">{step.title}</h4>
          <p className="text-xs leading-relaxed text-slate-300 mb-4">
            {step.description}
          </p>

          <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/5">
            <div className="flex gap-1">
              {steps.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === currentStep ? 'w-5 bg-brand-blue' : 'w-1.5 bg-slate-600'
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={onComplete}
                className="text-xs text-slate-400 hover:text-white px-2 py-1 transition-colors duration-200"
              >
                Skip
              </button>
              <button
                onClick={step.action}
                className="flex items-center gap-1 text-xs font-semibold bg-brand-blue hover:bg-brand-blue/80 text-white px-3 py-1.5 rounded-lg transition-all duration-200"
              >
                <span>{step.actionText}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
