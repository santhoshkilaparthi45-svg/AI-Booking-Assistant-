import React from 'react';
import { motion } from 'framer-motion';
import { 
  BedDouble, Map, Navigation, Utensils, CalendarCheck, HelpCircle, ArrowRight 
} from 'lucide-react';

export default function FeaturesSection({ setActiveTab }) {
  const features = [
    {
      title: "Smart Room Recommendations",
      desc: "Instantly browse room pricing, check availability, and receive custom lodging options tailored to your party size.",
      icon: BedDouble,
      targetTab: "rooms",
      color: "from-blue-500 to-cyan-500",
      glowColor: "rgba(37, 99, 235, 0.15)"
    },
    {
      title: "AI Travel Guidance",
      desc: "Instant answers on transit times, shuttle schedules, weather forecast alerts, and local safety protocols.",
      icon: Map,
      targetTab: "chat",
      color: "from-indigo-500 to-blue-500",
      glowColor: "rgba(99, 102, 241, 0.15)"
    },
    {
      title: "Nearby Attractions Finder",
      desc: "Find beaches, temples, cliffside cafes, and shopping districts, including walking/driving distances and travel times.",
      icon: Navigation,
      targetTab: "nearby",
      color: "from-cyan-500 to-emerald-500",
      glowColor: "rgba(6, 182, 212, 0.15)"
    },
    {
      title: "Food & Dining Suggestions",
      desc: "Explore breakfast, lunch, and dinner menus with automatic labels for dietary preferences and chef recommendations.",
      icon: Utensils,
      targetTab: "dining",
      color: "from-emerald-500 to-teal-500",
      glowColor: "rgba(16, 185, 129, 0.15)"
    },
    {
      title: "Instant Booking Support",
      desc: "Calculate pricing, configure your check-in dates, choose room packages, and finalize reservations instantly.",
      icon: CalendarCheck,
      targetTab: "booking",
      color: "from-violet-500 to-indigo-500",
      glowColor: "rgba(139, 92, 246, 0.15)"
    },
    {
      title: "24/7 Guest Assistance",
      desc: "Bypass telephone queues. Get immediate answers about check-out times, laundry fees, and Wi-Fi access codes.",
      icon: HelpCircle,
      targetTab: "chat",
      color: "from-pink-500 to-violet-500",
      glowColor: "rgba(236, 72, 153, 0.15)"
    }
  ];

  return (
    <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-sm font-bold text-blue-500 uppercase tracking-widest mb-3">
          Concierge Services
        </h2>
        <p className="text-3xl sm:text-4xl font-extrabold tracking-tight dark:text-white text-slate-900">
          How Our AI Assistant Elevates Your Stay
        </p>
        <p className="text-slate-400 text-sm sm:text-base mt-4 leading-relaxed">
          Skip standard menus and telephone queues. Simply click any feature below to try the custom tool or ask the AI Concierge directly.
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, idx) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={idx}
              onClick={() => setActiveTab(feature.targetTab)}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ 
                y: -6, 
                borderColor: "rgba(59, 130, 246, 0.3)",
                boxShadow: `0 20px 40px -15px ${feature.glowColor}` 
              }}
              className="p-6 rounded-2xl border dark:border-white/5 border-slate-200 dark:bg-slate-900/40 bg-white shadow-sm flex flex-col items-start text-left cursor-pointer group transition-all duration-300 relative overflow-hidden"
            >
              {/* Colored corner accent on hover */}
              <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 blur-xl transition-opacity duration-300`} />

              {/* Icon Container */}
              <div className={`p-3 rounded-xl bg-gradient-to-tr ${feature.color} text-white shadow-md mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <Icon className="w-5 h-5" />
              </div>

              {/* Text contents */}
              <h3 className="font-bold text-lg dark:text-white text-slate-800 mb-2 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">
                {feature.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6 flex-grow">
                {feature.desc}
              </p>

              {/* Link Action */}
              <div className="flex items-center gap-1 text-xs font-bold text-blue-500 dark:text-blue-400 mt-auto">
                <span>Explore Feature</span>
                <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1.5 transition-transform" />
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
