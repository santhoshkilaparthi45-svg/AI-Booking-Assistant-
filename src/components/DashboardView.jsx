import React from 'react';
import { motion } from 'framer-motion';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend 
} from 'recharts';
import { 
  TrendingUp, Clock, Hourglass, Zap, ShieldAlert, CheckCircle, 
  ArrowRight, Activity, Percent, ArrowUpRight 
} from 'lucide-react';

export default function DashboardView({ recommendationData, onBookCall }) {
  if (!recommendationData) {
    return (
      <div className="text-center py-20 max-w-md mx-auto">
        <ShieldAlert className="w-12 h-12 text-brand-violet mx-auto animate-bounce" />
        <h3 className="text-lg font-bold dark:text-white text-slate-800 mt-4">Dashboard Locked</h3>
        <p className="text-xs text-slate-500 mt-2">
          Please run the AI recommendation engine on the homepage or select a demo scenario to unlock full predictive growth analytics.
        </p>
      </div>
    );
  }

  const { metrics, confidenceScore, roiChartData, recommendedServices } = recommendationData;

  // Render a custom Tooltip for Recharts
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-3 border rounded-xl glass-dark shadow-xl text-left" style={{ background: 'rgba(11, 21, 40, 0.95)', borderColor: 'rgba(255, 255, 255, 0.1)' }}>
          <div className="text-xs text-slate-400 font-bold mb-1">{label}</div>
          {payload.map((entry, index) => (
            <div key={index} className="text-xs font-semibold flex items-center gap-1.5 mt-1" style={{ color: entry.color }}>
              <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: entry.color }} />
              <span>{entry.name}:</span>
              <span className="font-mono text-white">${entry.value.toLocaleString()}</span>
            </div>
          ))}
          <div className="text-[10px] text-emerald-400 font-bold mt-2 pt-1.5 border-t border-white/5">
            Lift: +${(payload[1].value - payload[0].value).toLocaleString()}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 text-left">
      
      {/* Top Header Row */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <span className="text-[10px] font-mono font-bold text-brand-cyan tracking-widest uppercase flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 animate-pulse" /> Real-time Simulation Engine
          </span>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white mt-1">
            AI Operations & ROI Dashboard
          </h1>
        </div>

        <div className="flex items-center gap-3 p-3 rounded-xl border dark:border-white/5 border-slate-200 dark:bg-white/5 bg-slate-50/50">
          <div className="text-xs text-right">
            <span className="text-[10px] text-slate-400 dark:text-slate-500 block uppercase font-bold tracking-wider">Advisor Confidence</span>
            <span className="font-bold text-slate-800 dark:text-white text-sm font-mono">{confidenceScore}% Accurate Fit</span>
          </div>
          <div className="w-10 h-10 rounded-full border-2 border-brand-cyan/25 flex items-center justify-center text-xs font-mono font-bold text-brand-cyan relative">
            <div className="absolute inset-0 border-2 border-brand-cyan rounded-full border-t-transparent animate-spin-slow" />
            {confidenceScore}%
          </div>
        </div>
      </div>

      {/* Grid: 3 Metric Dials */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[
          { 
            title: 'Business Growth Index', 
            val: metrics.growthScore, 
            color: 'text-brand-cyan', 
            desc: 'Aggregate scale efficiency across active tech funnels.',
            icon: TrendingUp
          },
          { 
            title: 'Lead Conversion Probability', 
            val: metrics.conversionProb, 
            color: 'text-brand-blue', 
            desc: 'Calculated lead-to-client closure rate improvements.',
            icon: Percent
          },
          { 
            title: 'Automation Readiness', 
            val: metrics.automationReady, 
            color: 'text-brand-violet', 
            desc: 'System integrations configured without manual zaps.',
            icon: Zap
          }
        ].map((item, idx) => (
          <div 
            key={idx}
            className="p-6 rounded-2xl border dark:border-white/5 border-slate-200 dark:bg-slate-900/40 bg-white shadow-sm flex flex-col justify-between"
          >
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">{item.title}</span>
                <div className="text-2xl font-black text-slate-800 dark:text-white mt-1 font-mono">{item.val}%</div>
              </div>
              <div className="p-2 rounded-xl dark:bg-white/5 bg-slate-100 dark:text-slate-300 text-slate-600">
                <item.icon className="w-4 h-4" />
              </div>
            </div>

            {/* Circular Gauge / Loading progress line */}
            <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full mt-5 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${item.val}%` }}
                transition={{ duration: 1, delay: 0.2 }}
                className={`h-full rounded-full ${
                  idx === 0 ? 'bg-gradient-to-r from-brand-blue to-brand-cyan' :
                  idx === 1 ? 'bg-brand-blue' : 'bg-gradient-to-r from-brand-blue to-brand-violet'
                }`}
              />
            </div>
            
            <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-3 leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Middle Row: ROI Predictions Area Chart & Mini Stat cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        
        {/* Recharts AreaChart widget */}
        <div className="lg:col-span-2 p-6 rounded-2xl border dark:border-white/5 border-slate-200 dark:bg-slate-900/40 bg-white shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-bold text-sm text-slate-800 dark:text-white">6-Month Revenue Forecast Lift</h3>
              <p className="text-[11px] text-slate-400 mt-0.5">Comparing Baseline operations against full recommended AI Stack adoption</p>
            </div>
            <div className="flex items-center gap-1 text-emerald-500 text-xs font-semibold bg-emerald-500/10 px-2.5 py-1 rounded-lg">
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span>Projected +40.5%</span>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={roiChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="baselineColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#64748b" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#64748b" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="aiColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 10, paddingTop: 10 }} />
                <Area 
                  type="monotone" 
                  dataKey="Baseline" 
                  stroke="#64748b" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#baselineColor)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="With AI Stack" 
                  stroke="#2563eb" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#aiColor)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Action Widgets Checklist */}
        <div className="p-6 rounded-2xl border dark:border-white/5 border-slate-200 dark:bg-slate-900/40 bg-white shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-sm text-slate-800 dark:text-white mb-1">Priority Checklist</h3>
            <p className="text-[10px] text-slate-400 leading-normal">Deploy recommended tools sequentially to maximize conversion velocity.</p>

            <div className="flex flex-col gap-3 mt-5">
              {recommendedServices.slice(0, 3).map((s, idx) => (
                <div 
                  key={s.id}
                  className="p-3 rounded-xl border border-dashed dark:border-white/5 border-slate-200 bg-slate-50/50 dark:bg-white/5 flex items-start gap-2.5"
                >
                  <div className="w-5 h-5 rounded-full bg-brand-blue/15 text-brand-cyan flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5 font-mono">
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">{s.title}</h4>
                    <span className="text-[9px] font-semibold text-brand-cyan font-mono block mt-0.5">
                      Priority Rank: Match {s.matchPct}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={onBookCall}
            className="w-full mt-6 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-brand-blue to-brand-violet text-white shadow-md hover:opacity-90 transition-all hover:scale-[1.01]"
          >
            <span>Book Implementation Call</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Bottom Mini Analytics Widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {[
          {
            title: 'Customer Response Time',
            metric: '8.4s Avg Response',
            sub: '-94% Reduction via Chatbot',
            icon: Clock
          },
          {
            title: 'Automation Time Savings',
            metric: '18.5 Hours Saved',
            sub: 'Per week, eliminating spreadsheets',
            icon: Hourglass
          },
          {
            title: 'Marketing Audience Reach',
            metric: '98.2% Direct Opens',
            sub: 'High delivery with WhatsApp API',
            icon: CheckCircle
          }
        ].map((stat, index) => (
          <div 
            key={index}
            className="p-4 rounded-xl border dark:border-white/5 border-slate-200 dark:bg-white/5 bg-slate-50/30 flex items-center gap-3"
          >
            <div className="p-2.5 rounded-lg dark:bg-white/5 bg-slate-100 dark:text-slate-300 text-slate-600">
              <stat.icon className="w-4 h-4 text-brand-blue" />
            </div>
            <div>
              <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold block">{stat.title}</span>
              <div className="text-xs font-bold text-slate-800 dark:text-white font-mono mt-0.5">{stat.metric}</div>
              <span className="text-[9px] text-emerald-500 font-semibold block">{stat.sub}</span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
