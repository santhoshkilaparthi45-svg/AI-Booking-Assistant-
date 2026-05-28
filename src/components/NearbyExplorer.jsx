import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Navigation, Star, Car, Compass, Footprints } from 'lucide-react';
import { attractionsData } from '../data/travelData';

export default function NearbyExplorer({ addToast }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [hoveredSpotId, setHoveredSpotId] = useState(null);
  const [activeSpotId, setActiveSpotId] = useState(null);

  const categories = ['All', 'Beaches', 'Temples', 'Cafes', 'Shopping'];

  const filteredSpots = selectedCategory === 'All' 
    ? attractionsData 
    : attractionsData.filter(spot => spot.category === selectedCategory);

  const handleSpotClick = (spot) => {
    setActiveSpotId(spot.id);
    addToast({
      title: spot.name,
      message: `${spot.category} • Located ${spot.distance} from resort. Estimated transit: ${spot.travelTime}.`,
      type: 'info'
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-bold text-blue-500 uppercase tracking-widest block mb-2 font-mono">Resort Map & Landmarks</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Nearby Places Explorer
        </h1>
        <p className="text-slate-400 text-sm sm:text-base mt-3">
          Explore tourist destinations, temples, local beaches, and cliffside cafes relative to our resort location.
        </p>
      </div>

      {/* Categories Tabs Filter */}
      <div className="flex gap-2 justify-center mb-10 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setSelectedCategory(cat);
              setActiveSpotId(null);
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
              selectedCategory === cat
                ? 'bg-blue-600 text-white shadow-md'
                : 'dark:bg-slate-900/60 dark:border-white/5 border-slate-200 border bg-white dark:text-slate-300 text-slate-600 hover:bg-slate-50 dark:hover:bg-white/5'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Main Grid: Map & List Side by Side */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Attractions Timeline List */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between px-1 mb-2">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold font-mono">List of Local Gems</span>
            <span className="text-[10px] text-slate-500 font-mono">{filteredSpots.length} matching found</span>
          </div>

          <div className="max-h-[500px] overflow-y-auto pr-2 space-y-4 scrollbar-thin">
            <AnimatePresence mode="popLayout">
              {filteredSpots.map((spot, index) => {
                const isActive = activeSpotId === spot.id || hoveredSpotId === spot.id;
                return (
                  <motion.div
                    key={spot.id}
                    layout
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 15 }}
                    transition={{ duration: 0.3 }}
                    onMouseEnter={() => setHoveredSpotId(spot.id)}
                    onMouseLeave={() => setHoveredSpotId(null)}
                    onClick={() => handleSpotClick(spot)}
                    className={`p-4 rounded-2xl border transition-all duration-300 text-left cursor-pointer flex gap-4 ${
                      isActive
                        ? 'dark:border-blue-500/50 border-blue-500 dark:bg-blue-500/5 bg-blue-500/5 shadow-md'
                        : 'dark:border-white/5 border-slate-200 dark:bg-slate-900/40 bg-white'
                    }`}
                  >
                    <img 
                      src={spot.image} 
                      alt={spot.name} 
                      className="w-20 h-20 rounded-xl object-cover flex-shrink-0" 
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <span className="text-[10px] text-blue-500 font-mono font-bold uppercase tracking-wider">
                            {spot.category}
                          </span>
                          <div className="flex items-center gap-1">
                            <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                            <span className="text-[10px] font-bold text-slate-800 dark:text-white">{spot.rating}</span>
                          </div>
                        </div>
                        <h3 className="font-bold text-sm text-slate-800 dark:text-white truncate">
                          {spot.name}
                        </h3>
                        <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">
                          {spot.description}
                        </p>
                      </div>
                      
                      {/* Distance & Transit badges */}
                      <div className="flex items-center gap-3 mt-3 border-t dark:border-white/5 border-slate-100 pt-2 font-mono text-[9px] text-slate-400">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-blue-500" />
                          <span>{spot.distance}</span>
                        </span>
                        <span className="flex items-center gap-1">
                          <Car className="w-3 h-3 text-cyan-400" />
                          <span>{spot.travelTime.split(' / ')[0]}</span>
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Side: Interactive SVG Map Layout */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl border dark:border-white/5 border-slate-200 dark:bg-slate-950/80 bg-slate-100 p-4 shadow-lg">
            <div className="flex items-center justify-between mb-3 px-1">
              <div className="flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-blue-500 animate-spin-slow" />
                <span className="text-xs font-bold text-slate-800 dark:text-white font-mono">Interactive Concierge Map</span>
              </div>
              <span className="text-[10px] text-slate-400 font-mono">Resort is at the Center ✪</span>
            </div>

            {/* Simulated Vector Map Grid */}
            <div className="relative w-full h-[400px] rounded-2xl overflow-hidden border border-white/5 bg-slate-900/70 select-none flex items-center justify-center">
              
              {/* Map background grids and circles */}
              <div className="absolute inset-0 bg-[radial-gradient(rgba(37,99,235,0.06)_1.5px,transparent_1.5px)] [background-size:20px_20px] pointer-events-none" />
              <div className="absolute w-60 h-60 border border-dashed border-blue-500/10 rounded-full pointer-events-none" />
              <div className="absolute w-96 h-96 border border-dashed border-blue-500/5 rounded-full pointer-events-none" />

              {/* Resort Hub (Center Marker) */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
                <div className="relative w-8 h-8 rounded-full bg-blue-600 border-2 border-white flex items-center justify-center shadow-lg shadow-blue-500/40">
                  <span className="text-white font-black text-[10px]">★</span>
                  <div className="absolute inset-0 rounded-full border-4 border-blue-500/30 animate-ping pointer-events-none" />
                </div>
                <span className="bg-slate-900/90 text-white font-bold text-[8px] font-mono tracking-wider px-2 py-0.5 rounded border border-white/5 mt-1">
                  ROYAL HAVEN RESORT
                </span>
              </div>

              {/* Vector connection lines to hotspots */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                {filteredSpots.map((spot) => {
                  const isActive = activeSpotId === spot.id || hoveredSpotId === spot.id;
                  return (
                    <line
                      key={`line-${spot.id}`}
                      x1="50%"
                      y1="50%"
                      x2={`${spot.coords.x}%`}
                      y2={`${spot.coords.y}%`}
                      stroke={isActive ? "rgba(6, 182, 212, 0.4)" : "rgba(255, 255, 255, 0.05)"}
                      strokeWidth={isActive ? "1.5" : "1"}
                      strokeDasharray={isActive ? "none" : "4,4"}
                      className="transition-all duration-300"
                    />
                  );
                })}
              </svg>

              {/* Map Hotspots representing tourist attractions */}
              {filteredSpots.map((spot) => {
                const isActive = activeSpotId === spot.id || hoveredSpotId === spot.id;
                return (
                  <button
                    key={`node-${spot.id}`}
                    onMouseEnter={() => setHoveredSpotId(spot.id)}
                    onMouseLeave={() => setHoveredSpotId(null)}
                    onClick={() => handleSpotClick(spot)}
                    className="absolute cursor-pointer group z-20 flex flex-col items-center"
                    style={{
                      left: `${spot.coords.x}%`,
                      top: `${spot.coords.y}%`,
                      transform: 'translate(-50%, -50%)'
                    }}
                  >
                    <div 
                      className={`w-6 h-6 rounded-full flex items-center justify-center border shadow-md transition-all duration-300 ${
                        isActive 
                          ? 'bg-cyan-500 text-white border-white scale-120 shadow-cyan-500/50' 
                          : 'dark:bg-slate-950 bg-white dark:border-white/20 border-slate-300 text-slate-400 group-hover:scale-110 group-hover:text-blue-500'
                      }`}
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      {isActive && (
                        <div className="absolute inset-0 rounded-full border-2 border-cyan-400 animate-ping" />
                      )}
                    </div>
                    
                    {/* Hotspot tooltip label */}
                    <div 
                      className={`px-2 py-0.75 rounded text-[8px] font-bold font-mono tracking-wide mt-1.5 transition-all duration-300 whitespace-nowrap shadow-sm ${
                        isActive
                          ? 'bg-cyan-500 text-white border border-cyan-400 scale-105'
                          : 'bg-slate-900/90 text-slate-300 border border-white/5 opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      {spot.name.split(' ').slice(-2).join(' ')} ({spot.distance})
                    </div>
                  </button>
                );
              })}
            </div>
            
            <div className="mt-3 flex items-center justify-between text-[10px] text-slate-500 font-mono px-1">
              <span>* Distances are measured radially from the resort gate</span>
              <span className="flex items-center gap-1">
                <Footprints className="w-3 h-3 text-emerald-400" />
                <span>Pedestrian trails colored green</span>
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
