import React from 'react';
import { motion } from 'framer-motion';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend 
} from 'recharts';
import { 
  TrendingUp, Clock, ShieldAlert, BarChart2, Star, Percent, MessageSquare, ArrowUpRight 
} from 'lucide-react';
import { adminStatsData } from '../data/travelData';

export default function DashboardView() {
  const { 
    totalBookings, bookingGrowth, revenue, revenueGrowth, csatScore, csatGrowth, 
    averageResponseTime, guestQueriesCount, mostAskedQuestions, revenueHistory, queryActivityLogs 
  } = adminStatsData;

  const kpis = [
    { title: 'Total Reservations', val: totalBookings, growth: bookingGrowth, desc: 'Active staying nights this month', color: 'text-blue-500', icon: BarChart2 },
    { title: 'Gross Revenue', val: `$${revenue.toLocaleString()}`, growth: revenueGrowth, desc: 'Accumulated room & dining bills', color: 'text-emerald-500', icon: TrendingUp },
    { title: 'AI Concierge Queries', val: guestQueriesCount, growth: '-0.4s delay', desc: 'Resolved instantly by AI agent', color: 'text-cyan-500', icon: MessageSquare },
    { title: 'Guest Satisfaction', val: `${csatScore}%`, growth: csatGrowth, desc: 'CSAT based on checkout reviews', color: 'text-violet-500', icon: Star }
  ];

  // Custom tooltips for the Recharts AreaChart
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
            Aggregate Month Sum: ${(payload.reduce((sum, p) => sum + p.value, 0)).toLocaleString()}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 text-left dark:text-white text-slate-800">
      
      {/* Top Title Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <span className="text-[10px] font-mono font-bold text-blue-500 tracking-widest uppercase flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" /> Real-time Resort Telemetry
          </span>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white mt-1">
            Admin Analytics Dashboard
          </h1>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl border dark:border-white/5 border-slate-200 dark:bg-white/5 bg-slate-50 font-mono text-[10px] text-slate-400">
          <span>Concierge Core: Active</span>
          <span className="text-emerald-400">●</span>
          <span>Latency: {averageResponseTime}</span>
        </div>
      </div>

      {/* KPI Grid */}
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

      {/* Middle Row: Recharts & Questions breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
        
        {/* Recharts AreaChart Stacked (8/12) */}
        <div className="lg:col-span-8 p-6 rounded-2xl border dark:border-white/5 border-slate-200 dark:bg-slate-900/40 bg-white shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-bold text-sm text-slate-800 dark:text-white font-mono">Revenue Telemetry Flow</h3>
              <p className="text-[11px] text-slate-400 mt-0.5">Stacked monthly turnover split into core lodging, fine dining, and spa treatments</p>
            </div>
            <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              Upward Growth
            </span>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueHistory} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="roomsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="diningGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="othersGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={10} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 10, paddingTop: 15 }} />
                <Area type="monotone" name="Lodging" dataKey="rooms" stroke="#2563eb" strokeWidth={2} fillOpacity={1} fill="url(#roomsGrad)" stackId="1" />
                <Area type="monotone" name="Dining Room" dataKey="dining" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#diningGrad)" stackId="1" />
                <Area type="monotone" name="Resort Spa / Excursions" dataKey="others" stroke="#8b5cf6" strokeWidth={2} fillOpacity={1} fill="url(#othersGrad)" stackId="1" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Most Asked Queries List (4/12) */}
        <div className="lg:col-span-4 p-6 rounded-2xl border dark:border-white/5 border-slate-200 dark:bg-slate-900/40 bg-white shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-sm text-slate-800 dark:text-white font-mono mb-1">Most Asked Queries</h3>
            <p className="text-[10px] text-slate-400 leading-relaxed mb-6">Topic distributions mapped by guest natural language queries</p>

            <div className="space-y-4">
              {mostAskedQuestions.map((q, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between items-center text-[11px] font-medium text-slate-800 dark:text-slate-300">
                    <span className="truncate pr-2">{q.name}</span>
                    <span className="font-mono text-slate-400 font-bold shrink-0">{q.count} ({q.pct}%)</span>
                  </div>
                  
                  {/* Gauge line */}
                  <div className="w-full bg-slate-100 dark:bg-slate-950 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${
                        idx === 0 ? 'bg-blue-500' :
                        idx === 1 ? 'bg-cyan-500' :
                        idx === 2 ? 'bg-emerald-500' : 'bg-indigo-500'
                      }`}
                      style={{ width: `${q.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t dark:border-white/5 border-slate-100 pt-4 mt-6 text-[10px] text-slate-400 font-mono text-center">
            * Data compiles automatically every 24 hours
          </div>
        </div>

      </div>

      {/* Bottom Live Streaming Panel */}
      <div className="p-6 rounded-2xl border dark:border-white/5 border-slate-200 dark:bg-slate-900/40 bg-white shadow-sm">
        <div className="flex items-center justify-between mb-6 pb-3 border-b dark:border-white/5 border-slate-100">
          <div>
            <h3 className="font-bold text-sm text-slate-800 dark:text-white font-mono">AI Response Monitoring Stream</h3>
            <p className="text-[11px] text-slate-400 mt-0.5">Real-time log feedback detailing guest query analysis and matching status</p>
          </div>
          <span className="text-[10px] text-cyan-400 font-bold font-mono">Live Socket Streaming</span>
        </div>

        {/* Table representation */}
        <div className="overflow-x-auto select-none">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b dark:border-white/5 border-slate-100 text-[10px] uppercase font-bold text-slate-400 font-mono">
                <th className="py-2.5 pr-4">Origin / Guest</th>
                <th className="py-2.5 pr-4">Query Received</th>
                <th className="py-2.5 pr-4">Resolution Action</th>
                <th className="py-2.5 pr-4">Confidence</th>
                <th className="py-2.5 text-right">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y dark:divide-white/5 divide-slate-100 font-mono text-[11px] text-slate-300">
              {queryActivityLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50 dark:hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 pr-4 font-bold text-slate-800 dark:text-slate-200">{log.user}</td>
                  <td className="py-3 pr-4 text-slate-400 italic">"{log.query}"</td>
                  <td className="py-3 pr-4 text-blue-500 font-bold">{log.replyType}</td>
                  <td className="py-3 pr-4">
                    <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[9px] font-bold">
                      {log.status}
                    </span>
                  </td>
                  <td className="py-3 text-right text-slate-400">{log.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
