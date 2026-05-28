import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Utensils, AlertCircle, Sparkles, Check } from 'lucide-react';
import { diningData } from '../data/travelData';

export default function FoodDining({ addToast }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [vegOnly, setVegOnly] = useState(false);

  const categories = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Special'];

  const filteredMenu = diningData.filter((item) => {
    const matchesCat = activeCategory === 'All' || item.category === activeCategory;
    const matchesVeg = !vegOnly || item.isVeg;
    return matchesCat && matchesVeg;
  });

  const handleOrderMeal = (mealName) => {
    addToast({
      title: 'Order Transmitted',
      message: `${mealName} is being prepared. Est. delivery to room: 25 mins.`,
      type: 'success'
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-bold text-blue-500 uppercase tracking-widest block mb-2 font-mono">Fine Dining & Room Service</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Bespoke Dining Lounge Menu
        </h1>
        <p className="text-slate-400 text-sm sm:text-base mt-3">
          Savor signature recipes crafted by international chefs, delivered directly to your suite door or booked at our oceanfront pavilion.
        </p>
      </div>

      {/* Menu Filters Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b dark:border-white/5 border-slate-200 pb-6 mb-10">
        
        {/* Category Tabs */}
        <div className="flex gap-2 overflow-x-auto w-full sm:w-auto pb-1 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                activeCategory === cat
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'dark:bg-slate-900/60 dark:border-white/5 border-slate-200 border bg-white dark:text-slate-300 text-slate-600 hover:bg-slate-50 dark:hover:bg-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Veg Only Toggle Switch */}
        <div className="flex items-center gap-2.5 flex-shrink-0 self-end sm:self-auto">
          <span className="text-xs font-medium text-slate-400 dark:text-slate-400">Vegetarian Specialties Only</span>
          <button
            onClick={() => setVegOnly(!vegOnly)}
            className={`relative w-11 h-6 rounded-full transition-colors cursor-pointer ${
              vegOnly ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-800'
            }`}
            aria-label="Toggle Vegetarian Filter"
          >
            <span 
              className={`absolute top-0.75 left-0.75 w-4.5 h-4.5 rounded-full bg-white transition-transform ${
                vegOnly ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Menu Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredMenu.map((meal, idx) => (
            <motion.div
              key={meal.id}
              layout
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="rounded-2xl overflow-hidden border dark:border-white/5 border-slate-200 dark:bg-slate-900/40 bg-white shadow-sm flex flex-col group hover:border-blue-500/20 hover:shadow-md transition-all duration-300"
            >
              {/* Image Container */}
              <div className="h-44 overflow-hidden relative">
                <img 
                  src={meal.image} 
                  alt={meal.name} 
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500" 
                />
                
                {/* Veg / Non-Veg Badge */}
                <div className="absolute top-3 left-3">
                  <span className={`px-2 py-0.75 rounded-md font-bold text-[9px] uppercase tracking-wider shadow-sm border ${
                    meal.isVeg 
                      ? 'bg-emerald-500/90 text-white border-emerald-400' 
                      : 'bg-rose-500/90 text-white border-rose-400'
                  }`}>
                    {meal.isVeg ? 'Vegetarian' : 'Non-Veg'}
                  </span>
                </div>

                {/* AI Recommendation Overlay */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-slate-950/80 backdrop-blur-sm text-cyan-400 text-[10px] font-bold border border-white/5">
                    <Sparkles className="w-3 h-3 text-cyan-400 animate-pulse" />
                    <span>{meal.aiTag}</span>
                  </div>
                  
                  <div className="flex items-center gap-1 bg-slate-950/80 backdrop-blur-sm text-white px-2 py-0.5 rounded-lg border border-white/5 text-[10px] font-mono">
                    <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                    <span>{meal.rating}</span>
                  </div>
                </div>
              </div>

              {/* Meal details */}
              <div className="p-4 flex-grow flex flex-col justify-between text-left">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-sm text-slate-800 dark:text-white leading-snug">
                      {meal.name}
                    </h3>
                    <span className="font-mono text-sm font-black text-blue-500 shrink-0">
                      ${meal.price}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed mt-2 line-clamp-3">
                    {meal.description}
                  </p>
                </div>

                {/* Direct Order Button */}
                <button
                  onClick={() => handleOrderMeal(meal.name)}
                  className="w-full mt-5 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold bg-white/5 border dark:border-white/15 border-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 dark:text-white text-slate-700 hover:border-blue-500/30 transition-all cursor-pointer"
                >
                  <Utensils className="w-3.5 h-3.5 text-blue-400" />
                  <span>Order to Room</span>
                </button>
              </div>

            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Service note */}
      <div className="mt-12 flex items-center justify-center gap-2 max-w-xl mx-auto p-3 rounded-2xl border dark:border-white/5 border-slate-200 dark:bg-slate-900/20 bg-slate-50 text-[11px] text-slate-400 text-left">
        <AlertCircle className="w-4 h-4 text-blue-500 shrink-0" />
        <span>Room service orders will be billed to your main reservation account. Average service delivery time is 20-30 minutes depending on order volumes.</span>
      </div>

    </div>
  );
}
