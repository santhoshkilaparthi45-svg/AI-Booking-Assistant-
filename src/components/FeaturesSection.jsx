import React from 'react';
import { motion } from 'framer-motion';
import { 
  MessageSquare, Calendar, DollarSign, Target, Play, BellRing, BadgePercent, BarChart3, ArrowRight 
} from 'lucide-react';

export default function FeaturesSection({ setActiveTab }) {
  const coreFeatures = [
    {
      title: "Smart Booking Chatbot",
      desc: "Instant responses to natural guest queries, suggesting times and answering questions on booking policies.",
      icon: MessageSquare,
      targetTab: "chat",
      color: "from-blue-500 to-indigo-500",
      glowColor: "rgba(59, 130, 246, 0.15)"
    },
    {
      title: "Real-Time Slot Availability",
      desc: "Live query calendars matching salons, clinics, or consultants, showing open slots and recommending optimal hours.",
      icon: Calendar,
      targetTab: "scheduler",
      color: "from-cyan-500 to-blue-500",
      glowColor: "rgba(6, 182, 212, 0.15)"
    },
    {
      title: "Instant Pricing Replies",
      desc: "Eliminate calls about price lists. AI calculates totals, taxes, and applies discount code math inline in the chat.",
      icon: DollarSign,
      targetTab: "chat",
      color: "from-emerald-500 to-teal-500",
      glowColor: "rgba(16, 185, 129, 0.15)"
    },
    {
      title: "AI Lead Qualification",
      desc: "Tracks visitor conversation metrics to flag high-interest buyers and coupon seekers on the admin dashboard.",
      icon: Target,
      targetTab: "admin",
      color: "from-violet-500 to-indigo-500",
      glowColor: "rgba(139, 92, 246, 0.15)"
    },
    {
      title: "Automated Booking Process",
      desc: "Streamlined checkout form calculating totals dynamically and displaying interactive receipt tickets.",
      icon: Play,
      targetTab: "scheduler",
      color: "from-indigo-500 to-cyan-500",
      glowColor: "rgba(99, 102, 241, 0.15)"
    },
    {
      title: "Customer Follow-Up Automation",
      desc: "Logs bookings in the user profile dashboard and triggers calendar notifications to reduce appointment no-shows.",
      icon: BellRing,
      targetTab: "customer",
      color: "from-pink-500 to-rose-500",
      glowColor: "rgba(236, 72, 153, 0.15)"
    },
    {
      title: "Offer & Coupon Suggestions",
      desc: "AI recommend promotions, referral credits, flash sales with count-downs, and membership subscription tiers.",
      icon: BadgePercent,
      targetTab: "offers",
      color: "from-amber-500 to-orange-500",
      glowColor: "rgba(245, 158, 11, 0.15)"
    },
    {
      title: "Admin Analytics Dashboard",
      desc: "Sleek SaaS metrics reporting CSAT tracking, conversions, query frequency lines, and live session stream feeds.",
      icon: BarChart3,
      targetTab: "admin",
      color: "from-purple-500 to-pink-500",
      glowColor: "rgba(168, 85, 247, 0.15)"
    }
  ];

  return (
    <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
      
      {/* Header Title */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-xs font-bold text-blue-500 uppercase tracking-widest block mb-2 font-mono">
          Core Capabilities
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight dark:text-white text-slate-900">
          Everything You Need to Automate Bookings
        </h2>
        <p className="text-slate-400 text-sm sm:text-base mt-4 leading-relaxed">
          Bypass phone calls and manual coordination. Our AI assistant qualifies hot leads, resolves FAQs, and secures appointment checkout flows.
        </p>
      </div>

      {/* Grid Features */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {coreFeatures.map((feat, idx) => {
          const Icon = feat.icon;
          return (
            <motion.div
              key={idx}
              onClick={() => setActiveTab(feat.targetTab)}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ 
                y: -6, 
                borderColor: "rgba(59, 130, 246, 0.3)",
                boxShadow: `0 20px 40px -15px ${feat.glowColor}`
              }}
              className="p-5 rounded-2xl border dark:border-white/5 border-slate-200 dark:bg-slate-900/40 bg-white shadow-sm flex flex-col justify-between items-start text-left cursor-pointer group transition-all duration-300 relative overflow-hidden"
            >
              {/* Corner Glowing Blur */}
              <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${feat.color} opacity-0 group-hover:opacity-5 blur-xl transition-opacity duration-300`} />

              <div>
                {/* Icon Circle */}
                <div className={`p-3 rounded-xl bg-gradient-to-tr ${feat.color} text-white shadow-md mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-4.5 h-4.5" />
                </div>

                <h3 className="font-bold text-sm dark:text-white text-slate-800 mb-2 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">
                  {feat.title}
                </h3>
                
                <p className="text-xs text-slate-400 leading-normal mb-5">
                  {feat.desc}
                </p>
              </div>

              {/* Action Button */}
              <div className="flex items-center gap-1 text-[10px] font-bold text-blue-500 dark:text-blue-400 mt-auto">
                <span>Explore Module</span>
                <ArrowRight className="w-3 h-3 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          );
        })}
      </div>

    </section>
  );
}
