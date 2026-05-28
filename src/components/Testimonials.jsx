import React from 'react';
import { Star, Quote, ArrowUpRight, TrendingUp } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      name: 'Sarah Jenkins',
      role: 'CEO, FreshCart Grocery',
      quote: 'The AI recommendations were spot on. We deployed the WhatsApp Marketing integration and built a React storefront. Our online sales spiked by 42% in just two months!',
      metric: '+42% Sales Lift',
      industry: 'E-commerce'
    },
    {
      name: 'Dr. Aaron Patel',
      role: 'Lead Director, Apex Dental',
      quote: 'Answering patients is no longer a bottleneck. The 24/7 AI chatbot qualifies and books 60% of our calendar slots directly. The team saves 12 hours of call-routing time every single week.',
      metric: '12 Hours Saved/Wk',
      industry: 'Healthcare'
    },
    {
      name: 'Michael Chen',
      role: 'Founder, CloudFlow SaaS',
      quote: 'Getting Zapier flows and Hubspot CRM aligned was a game changer. Leads are routed instantly to Slack and followed up in 5 minutes. No more copy-paste human mistakes.',
      metric: '-80% Manual Entry',
      industry: 'B2B Tech'
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 py-16 text-left border-t dark:border-white/5 border-slate-100">
      <div className="text-center max-w-xl mx-auto mb-12">
        <span className="text-[10px] font-mono font-bold text-brand-cyan tracking-widest uppercase">
          Client Success Audits
        </span>
        <h2 className="text-2xl md:text-3xl font-black tracking-tight text-slate-900 dark:text-white mt-1">
          Trusted by Modern Business Operators
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
          Read how real companies transformed manual bottlenecks into high-converting digital funnels.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reviews.map((rev, idx) => (
          <div
            key={idx}
            className="p-6 rounded-2xl border dark:border-white/5 border-slate-200 dark:bg-slate-900/40 bg-white shadow-sm flex flex-col justify-between relative group hover:border-brand-blue/30 dark:hover:border-brand-blue/35 transition-all duration-300 hover:scale-[1.01]"
          >
            {/* Quote Icon Accent */}
            <div className="absolute top-6 right-6 text-slate-100 dark:text-white/5 group-hover:text-brand-blue/10 transition-colors pointer-events-none">
              <Quote className="w-10 h-10" />
            </div>

            <div>
              {/* Stars */}
              <div className="flex items-center gap-0.5 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300 mt-4 italic">
                "{rev.quote}"
              </p>
            </div>

            {/* Reviewer Profile / Metric */}
            <div className="mt-6 pt-4 border-t dark:border-white/5 border-slate-100 flex items-center justify-between gap-4">
              <div>
                <h4 className="text-xs font-bold text-slate-800 dark:text-white">{rev.name}</h4>
                <span className="text-[10px] text-slate-400 dark:text-slate-500">{rev.role}</span>
              </div>

              <div className="text-right">
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-md">
                  <TrendingUp className="w-3 h-3" /> {rev.metric}
                </span>
                <span className="block text-[8px] text-slate-400 mt-0.5 font-semibold font-mono tracking-wider uppercase">
                  {rev.industry}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
