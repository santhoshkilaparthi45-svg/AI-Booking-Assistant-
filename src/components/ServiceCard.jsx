import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

// Dynamic icon mapper helper
const getIcon = (name) => {
  const IconComponent = Icons[name] || Icons.HelpCircle;
  return <IconComponent className="w-5 h-5" />;
};

export default function ServiceCard({ 
  service, 
  isTopPriority, 
  isSecondaryPriority, 
  isCompared, 
  onToggleCompare, 
  onLearnMore 
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={`relative p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between ${
        isTopPriority
          ? 'border-brand-blue/30 dark:border-brand-blue/40 bg-brand-blue/5 dark:bg-brand-blue/5 shadow-xl shadow-brand-blue/[0.02]'
          : 'dark:border-white/5 border-slate-200 dark:bg-slate-900/40 bg-white shadow-sm'
      } group hover:border-brand-blue/30 dark:hover:border-brand-blue/40 hover:shadow-xl dark:hover:shadow-brand-blue/[0.03] hover:scale-[1.01]`}
    >
      {/* Decorative gradient corner */}
      {isTopPriority && (
        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-brand-blue/20 to-transparent rounded-bl-full pointer-events-none" />
      )}

      <div>
        {/* Header - Icon and Match Indicator */}
        <div className="flex items-center justify-between gap-4">
          <div className={`p-3 rounded-xl ${
            isTopPriority 
              ? 'bg-brand-blue text-white shadow-md shadow-brand-blue/20' 
              : 'dark:bg-white/5 bg-slate-100 dark:text-slate-300 text-slate-600'
          } group-hover:scale-110 transition-transform duration-300`}>
            {getIcon(service.iconName)}
          </div>

          <div className="flex items-center gap-1.5">
            {service.matchPct && (
              <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${
                isTopPriority
                  ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/25'
                  : 'bg-brand-blue/10 text-brand-blue dark:text-brand-cyan border dark:border-brand-cyan/20 border-brand-blue/20'
              }`}>
                {service.matchPct}% Match
              </span>
            )}

            {isTopPriority && (
              <span className="text-[10px] font-bold bg-brand-blue/15 text-brand-blue dark:text-brand-cyan px-2 py-1 rounded-full uppercase tracking-wider">
                Priority
              </span>
            )}
          </div>
        </div>

        {/* Title & Price */}
        <div className="mt-5 text-left">
          <h3 className="font-bold text-base text-slate-800 dark:text-white tracking-tight">
            {service.title}
          </h3>
          <div className="flex items-center gap-1.5 mt-1">
            <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">Est. Price:</span>
            <span className="text-xs font-semibold text-brand-blue dark:text-brand-cyan font-mono">
              {service.priceRange}
            </span>
          </div>
        </div>

        {/* Description */}
        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400 text-left mt-3 line-clamp-3">
          {service.shortDescription}
        </p>

        {/* Benefits Checklist */}
        <div className="mt-4 pt-4 border-t dark:border-white/5 border-slate-100 flex flex-col gap-2 text-left">
          {service.benefits.slice(0, 3).map((benefit, index) => (
            <div key={index} className="flex items-start gap-2 text-[11px] leading-tight text-slate-600 dark:text-slate-300">
              <Icons.Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
              <span>{benefit}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="mt-6 pt-4 border-t dark:border-white/5 border-slate-100 flex items-center justify-between gap-3">
        {/* Compare Checkbox */}
        <button
          type="button"
          onClick={() => onToggleCompare(service)}
          className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg border transition-all ${
            isCompared 
              ? 'bg-brand-blue/15 text-brand-blue dark:text-brand-cyan border-brand-blue/30' 
              : 'dark:border-white/5 border-slate-200 dark:text-slate-400 text-slate-600 hover:border-slate-300 dark:hover:border-white/10'
          }`}
        >
          <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center transition-colors ${
            isCompared 
              ? 'bg-brand-blue dark:bg-brand-cyan border-transparent' 
              : 'border-slate-300 dark:border-white/20 bg-transparent'
          }`}>
            {isCompared && <Icons.Check className="w-2.5 h-2.5 text-white" />}
          </div>
          <span>Compare</span>
        </button>

        {/* Learn More Button */}
        <button
          onClick={() => onLearnMore(service)}
          className="flex items-center gap-1 text-xs font-semibold text-brand-blue dark:text-brand-cyan hover:underline"
        >
          <span>Learn More</span>
          <Icons.ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </motion.div>
  );
}
