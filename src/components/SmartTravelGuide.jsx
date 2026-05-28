import React from 'react';
import { motion } from 'framer-motion';
import { 
  CloudSun, ShieldAlert, BadgePercent, Car, Bus, Bike, 
  Thermometer, Wind, Droplets, Compass
} from 'lucide-react';
import { travelGuideData } from '../data/travelData';

export default function SmartTravelGuide() {
  const { weather, transportTips, budgetTips, safetyGuidelines } = travelGuideData;

  const transportIcons = [Bus, Car, Bike];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-bold text-blue-500 uppercase tracking-widest block mb-2 font-mono">Visitor Guidebook</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Smart Travel Concierge Guide
        </h1>
        <p className="text-slate-400 text-sm sm:text-base mt-3">
          AI-generated weather summaries, resort shuttle routes, savings advice, and ocean safety guidance.
        </p>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side (8/12): Weather and Transport */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Weather Dashboard Widget */}
          <div className="rounded-3xl p-6 border dark:border-white/5 border-slate-200 dark:bg-slate-900/40 bg-white shadow-sm text-left">
            <div className="flex items-center justify-between mb-6 pb-4 border-b dark:border-white/5 border-slate-100">
              <div className="flex items-center gap-2">
                <CloudSun className="w-5 h-5 text-blue-500 animate-pulse" />
                <h3 className="font-bold text-base text-slate-800 dark:text-white font-mono">Azure Bay Weather Center</h3>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                Perfect Beach Day
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-center">
              {/* Giant Temperature */}
              <div className="flex items-center gap-3">
                <Thermometer className="w-12 h-12 text-orange-400" />
                <div>
                  <span className="text-3xl font-black text-slate-800 dark:text-white font-mono leading-none">{weather.temp}</span>
                  <span className="text-xs text-slate-400 block mt-1">{weather.condition}</span>
                </div>
              </div>

              {/* Climate stats */}
              <div className="grid grid-cols-2 gap-4 border-l border-r dark:border-white/5 border-slate-100 px-6 py-2">
                <div>
                  <span className="text-[9px] text-slate-500 block">HUMIDITY</span>
                  <span className="font-mono font-bold text-slate-800 dark:text-white text-xs">{weather.humidity}</span>
                </div>
                <div>
                  <span className="text-[9px] text-slate-500 block">WIND SPEED</span>
                  <span className="font-mono font-bold text-slate-800 dark:text-white text-xs">{weather.wind}</span>
                </div>
              </div>

              {/* UV index */}
              <div className="flex flex-col items-start sm:pl-4">
                <div className="flex items-center gap-1.5">
                  <Wind className="w-4 h-4 text-cyan-400" />
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">UV Exposure</span>
                </div>
                <span className="text-sm font-bold text-orange-400 mt-1 font-mono">{weather.uvIndex}</span>
              </div>
            </div>

            {/* 4-Day Forecast Grid */}
            <div className="mt-8 grid grid-cols-4 gap-3 pt-6 border-t dark:border-white/5 border-slate-100">
              {weather.forecast.map((fc, i) => (
                <div key={i} className="p-3 rounded-2xl dark:bg-slate-950/60 bg-slate-50 border border-transparent dark:hover:border-white/5 hover:border-slate-200 text-center transition-all">
                  <span className="text-[10px] text-slate-500 block font-bold font-mono">{fc.day}</span>
                  <span className="text-sm font-black text-slate-800 dark:text-white font-mono mt-1 block">{fc.temp}</span>
                  <span className="text-[9px] text-blue-500 font-bold block mt-1">Sunny</span>
                </div>
              ))}
            </div>
          </div>

          {/* Transport Timeline Cards */}
          <div className="rounded-3xl p-6 border dark:border-white/5 border-slate-200 dark:bg-slate-900/40 bg-white shadow-sm text-left">
            <h3 className="font-bold text-base text-slate-800 dark:text-white mb-6 font-mono flex items-center gap-2">
              <Compass className="w-5 h-5 text-blue-500" />
              <span>Resort Transit Timelines</span>
            </h3>

            <div className="space-y-6 relative before:absolute before:left-6 before:top-4 before:bottom-4 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800/80">
              {transportTips.map((tip, idx) => {
                const Icon = transportIcons[idx];
                return (
                  <div key={idx} className="flex gap-4 relative">
                    {/* Node Dot Icon */}
                    <div className="w-12 h-12 rounded-2xl bg-blue-600/10 border border-blue-500/20 text-blue-500 flex items-center justify-center shrink-0 z-10 bg-white dark:bg-slate-950">
                      <Icon className="w-5 h-5" />
                    </div>
                    
                    {/* Timeline box content */}
                    <div className="flex-1 min-w-0">
                      <span className="font-bold text-sm text-slate-800 dark:text-white block">{tip.mode}</span>
                      <p className="text-xs text-slate-400 mt-1 leading-normal">
                        {tip.schedule}
                      </p>
                      <span className="inline-block mt-2 font-mono text-[9px] text-cyan-400 font-bold bg-cyan-500/5 px-2 py-0.5 rounded border border-cyan-500/10">
                        Coverage: {tip.coverage}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right Side (4/12): Safety Guidelines & Budget Tips */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Budget tips cards */}
          <div className="rounded-3xl p-6 border dark:border-white/5 border-slate-200 dark:bg-slate-900/40 bg-white shadow-sm text-left">
            <div className="flex items-center gap-2 mb-4">
              <BadgePercent className="w-5 h-5 text-emerald-400" />
              <h3 className="font-bold text-sm text-slate-800 dark:text-white font-mono uppercase tracking-wider">Smart Budget Tips</h3>
            </div>
            <div className="space-y-4">
              {budgetTips.map((tip, idx) => (
                <div key={idx} className="p-3 rounded-2xl dark:bg-slate-950/60 bg-slate-50 border dark:border-white/5 border-slate-200/50 flex gap-2.5 items-start">
                  <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                    {idx + 1}
                  </span>
                  <p className="text-[11px] text-slate-400 leading-normal">
                    {tip}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Safety rules cards */}
          <div className="rounded-3xl p-6 border dark:border-white/5 border-slate-200 dark:bg-slate-900/40 bg-white shadow-sm text-left">
            <div className="flex items-center gap-2 mb-4">
              <ShieldAlert className="w-5 h-5 text-orange-400 animate-pulse" />
              <h3 className="font-bold text-sm text-slate-800 dark:text-white font-mono uppercase tracking-wider">Safety Guidelines</h3>
            </div>
            <div className="space-y-4">
              {safetyGuidelines.map((tip, idx) => (
                <div key={idx} className="p-3 rounded-2xl dark:bg-slate-950/60 bg-slate-50 border dark:border-white/5 border-slate-200/50 flex gap-2.5 items-start">
                  <span className="text-[10px] font-mono font-bold text-orange-400 bg-orange-500/10 px-1.5 py-0.5 rounded border border-orange-500/20">
                    !
                  </span>
                  <p className="text-[11px] text-slate-400 leading-normal">
                    {tip}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
