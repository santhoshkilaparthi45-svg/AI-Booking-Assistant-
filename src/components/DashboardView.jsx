import React from 'react';
import { motion } from 'framer-motion';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend 
} from 'recharts';
import { 
  TrendingUp, Clock, AlertCircle, BarChart2, Star, Percent, MessageSquare, ArrowUpRight, UserCheck 
} from 'lucide-react';
import { adminStatsData } from '../data/bookingData';

export default function DashboardView() {
  const { 
    totalBookings, bookingGrowth, revenue, revenueGrowth, csatScore, csatGrowth, 
    conversionRate, conversionGrowth, averageResponseTime, frequentlyAskedQuestions, 
    revenueHistory, hotLeads, queryLogs 
  } = adminStatsData;

  const kpis = [
    { title: 'Confirmed Bookings', val: totalBookings, growth: bookingGrowth, desc: 'Successful appointment checkouts', color: 'text-blue-500', icon: BarChart2 },
    { title: 'Gross Turnover', val: `$${revenue.toLocaleString()}`, growth: revenueGrowth, desc: 'Accumulated service checkout billings', color: 'text-emerald-500', icon: TrendingUp },
    { title: 'Conversion Rate', val: `${conversionRate}%`, growth: conversionGrowth, desc: 'Visitors converted to bookings', color: 'text-cyan-500', icon: Percent },
    { title: 'Guest CSAT Index', val: `${csatScore}%`, growth: csatGrowth, desc: 'Post-service review rating index', color: 'text-violet-500', icon: Star }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-3.5 border rounded-2xl shadow-xl text-left bg-slate-900 border-white/10">
          <div className="text-[10px] text-slate-400 font-bold font-mono mb-2 uppercase tracking-wide">{label} Revenue</div>
          {payload.map((entry, index) => (
            <div key={index} className="text-xs font-semibold flex items-center gap-1.5 mt-1" style={{ color: entry.color }}>
              <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: entry.color }} />
              <span>{entry.name}:</span>
              <span className="font-mono text-white">${entry.value.toLocaleString()}</span>
            </div>
          ))}
          <div className="text-[9px] text-emerald-400 font-bold mt-2 pt-1.5 border-t border-white/5 font-mono">
            Month Sum: ${(payload.reduce((sum, p) => sum + p.value, 0)).toLocaleString()}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 text-left dark:text-white text-slate-800">
      
      {/* Title */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <span className="text-[10px] font-mono font-bold text-blue-500 tracking-widest uppercase flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" /> Real-time System Telemetry
          </span>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white mt-1">
            Admin Analytics Dashboard
          </h1>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl border dark:border-white/5 border-slate-200 dark:bg-white/5 bg-slate-50 font-mono text-[10px] text-slate-400">
          <span>AI Latency: {averageResponseTime}</span>
          <span className="text-emerald-400">●</span>
          <span>Status: Secure</span>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {kpis.map((kpi, idx) => (
          <div 
            key={idx}
            className="p-5 rounded-2xl border dark:border-white/5 border-slate-200 dark:bg-slate-900/40 bg-white shadow-sm flex flex-col justify-between"
          >
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">{kpi.title}</span>
                <div className="text-2xl font-black text-slate-800 dark:text-white mt-1.5 font-mono">{kpi.val}</div>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-white/5 dark:text-slate-300 text-slate-600">
                <kpi.icon className={`w-4.5 h-4.5 ${kpi.color}`} />
              </div>
            </div>

            <div className="flex items-center gap-1.5 mt-4 pt-3 border-t dark:border-white/5 border-slate-100 text-[10px]">
              <span className="font-bold text-emerald-500 flex items-center gap-0.5">
                <ArrowUpRight className="w-3 h-3" /> {kpi.growth}
              </span>
              <span className="text-slate-400">{kpi.desc}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Recharts Area Flow (8/12) and FAQ list (4/12) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
        
        {/* Recharts Stacked AreaChart */}
        <div className="lg:col-span-8 p-6 rounded-2xl border dark:border-white/5 border-slate-200 dark:bg-slate-900/40 bg-white shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-bold text-sm text-slate-800 dark:text-white font-mono">Turnover Distributions</h3>
              <p className="text-[11px] text-slate-400 mt-0.5">Stacked monthly revenue streams across salons, dental clinic checkups, gym personal sessions, and SaaS consulting</p>
            </div>
            <span className="text-[10px] font-mono font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
              Active Scaling
            </span>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueHistory} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="salonGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="clinicGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="fitnessGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="consultGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={10} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 10, paddingTop: 15 }} />
                <Area type="monotone" name="Salon" dataKey="Salon" stroke="#2563eb" strokeWidth={2} fillOpacity={1} fill="url(#salonGrad)" stackId="1" />
                <Area type="monotone" name="Dental Clinic" dataKey="Clinic" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#clinicGrad)" stackId="1" />
                <Area type="monotone" name="Gym Fitness" dataKey="Fitness" stroke="#8b5cf6" strokeWidth={2} fillOpacity={1} fill="url(#fitnessGrad)" stackId="1" />
                <Area type="monotone" name="Consulting" dataKey="Consulting" stroke="#f59e0b" strokeWidth={2} fillOpacity={1} fill="url(#consultGrad)" stackId="1" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* FAQs Distribution Bar */}
        <div className="lg:col-span-4 p-6 rounded-2xl border dark:border-white/5 border-slate-200 dark:bg-slate-900/40 bg-white shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-sm text-slate-800 dark:text-white font-mono mb-1">Frequently Stated FAQs</h3>
            <p className="text-[10px] text-slate-400 leading-relaxed mb-6">Topic occurrences indexed automatically from client conversation chats</p>

            <div className="space-y-4">
              {frequentlyAskedQuestions.map((q, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between items-center text-[11px] font-medium text-slate-800 dark:text-slate-300">
                    <span className="truncate pr-2">{q.name}</span>
                    <span className="font-mono text-slate-400 font-bold shrink-0">{q.count}</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-950 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${
                        idx === 0 ? 'bg-blue-500' :
                        idx === 1 ? 'bg-cyan-500' :
                        idx === 2 ? 'bg-emerald-500' : 'bg-orange-500'
                      }`}
                      style={{ width: `${q.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t dark:border-white/5 border-slate-100 pt-4 mt-6 text-[10px] text-slate-400 font-mono text-center">
            Updated telemetry sync: Live
          </div>
        </div>

      </div>

      {/* Bottom Grid: Hot Lead Detection (6/12) and Live Logs (6/12) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Hot Lead Detection Dashboard */}
        <div className="lg:col-span-6 p-6 rounded-2xl border dark:border-white/5 border-slate-200 dark:bg-slate-900/40 bg-white shadow-sm">
          <div className="flex items-center gap-2 mb-4 pb-3 border-b dark:border-white/5 border-slate-100">
            <UserCheck className="w-5 h-5 text-blue-500 animate-pulse" />
            <div>
              <h3 className="font-bold text-sm text-slate-800 dark:text-white font-mono">Hot Lead Detection Panel</h3>
              <p className="text-[10px] text-slate-400 mt-0.5">Qualified leads detected by chat interest, slot checkout actions, and coupon searches</p>
            </div>
          </div>

          <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
            {hotLeads.map((lead, i) => {
              const isHot = lead.score.includes('9') || lead.score.includes('8');
              return (
                <div 
                  key={i}
                  className="p-3 rounded-xl border dark:border-white/5 border-slate-100 bg-slate-50 dark:bg-slate-950/40 flex items-start justify-between gap-3 text-xs"
                >
                  <div className="min-w-0">
                    <span className="font-bold text-slate-800 dark:text-white block">{lead.name}</span>
                    <span className="text-[9px] text-slate-500 font-mono block mt-0.5">{lead.email}</span>
                    <p className="text-[10px] text-slate-400 mt-2 leading-relaxed truncate">
                      "{lead.activity}"
                    </p>
                  </div>
                  
                  <div className="text-right shrink-0 font-mono">
                    <span className={`px-2 py-0.5 rounded text-[8.5px] font-bold ${
                      isHot 
                        ? 'bg-red-500/10 text-red-400 border border-red-500/20' 
                        : 'bg-slate-500/10 text-slate-400 border border-slate-500/20'
                    }`}>
                      {lead.score}
                    </span>
                    <span className="text-[8px] text-slate-500 block mt-2.5">Status: {lead.status}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* AI Query Logs Monitoring */}
        <div className="lg:col-span-6 p-6 rounded-2xl border dark:border-white/5 border-slate-200 dark:bg-slate-900/40 bg-white shadow-sm">
          <div className="flex items-center justify-between mb-4 pb-3 border-b dark:border-white/5 border-slate-100">
            <div>
              <h3 className="font-bold text-sm text-slate-800 dark:text-white font-mono">Conversational AI Streams</h3>
              <p className="text-[10px] text-slate-400 mt-0.5">Live monitoring feedback detailed by agent response resolutions</p>
            </div>
            <span className="text-[9px] text-cyan-400 font-bold font-mono animate-pulse">Streaming</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b dark:border-white/5 border-slate-100 text-[9px] uppercase font-bold text-slate-500 font-mono">
                  <th className="py-2 pr-3">Origin</th>
                  <th className="py-2 pr-3">Query</th>
                  <th className="py-2 pr-3">Resolution Action</th>
                  <th className="py-2 text-right">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y dark:divide-white/5 divide-slate-100 font-mono text-[10px] text-slate-300">
                {queryLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50 dark:hover:bg-white/[0.02]">
                    <td className="py-2.5 pr-3 font-bold text-slate-800 dark:text-slate-200">{log.user}</td>
                    <td className="py-2.5 pr-3 text-slate-400 italic truncate max-w-[120px]">"{log.query}"</td>
                    <td className="py-2.5 pr-3 text-blue-400 font-semibold">{log.action}</td>
                    <td className="py-2.5 text-right text-slate-500">{log.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  );
}
