import React from 'react';
import { motion } from 'framer-motion';
import { Star, Maximize2, Users, Bed, Check, Sparkles } from 'lucide-react';
import { roomsData } from '../data/travelData';

export default function RoomsSection({ setActiveTab, setBookingPrefill, addToast }) {
  const handleBookNow = (roomId, title) => {
    setBookingPrefill(roomId);
    setActiveTab('booking');
    addToast({
      title: 'Room Choice Locked',
      message: `${title} has been loaded into your booking details.`,
      type: 'success'
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-xs font-bold text-blue-500 uppercase tracking-widest block mb-2">Accommodations</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Luxury Rooms & Private Suites
        </h1>
        <p className="text-slate-400 text-sm sm:text-base mt-4 leading-relaxed">
          Select from our curated layouts, each featuring premium modern amenities, plush materials, and panoramic views of Azure Bay.
        </p>
      </div>

      {/* Rooms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
        {roomsData.map((room, idx) => (
          <motion.div
            key={room.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="rounded-3xl overflow-hidden border dark:border-white/5 border-slate-200 dark:bg-slate-900/40 bg-white shadow-md flex flex-col group hover:border-blue-500/30 dark:hover:border-blue-500/20 transition-all duration-300 hover:shadow-xl"
          >
            {/* Image Wrap */}
            <div className="h-64 sm:h-72 overflow-hidden relative">
              <img 
                src={room.image} 
                alt={room.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
              
              {/* Floating Price Badge */}
              <div className="absolute top-4 right-4 p-3 rounded-2xl bg-slate-950/90 text-white font-mono text-sm font-black border border-white/5 backdrop-blur-md shadow-lg flex flex-col items-center leading-none">
                <span className="text-xs text-blue-400 font-bold block mb-1">RATE</span>
                <span>${room.price}</span>
                <span className="text-[9px] text-slate-400 font-medium mt-1">/ night</span>
              </div>

              {/* Special Tag */}
              {room.price > 300 && (
                <div className="absolute top-4 left-4 px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold text-[10px] uppercase tracking-wider shadow-md flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-white" />
                  <span>Presidential Selection</span>
                </div>
              )}
              {room.price === 220 && (
                <div className="absolute top-4 left-4 px-3 py-1.5 rounded-xl bg-gradient-to-r from-pink-500 to-violet-500 text-white font-bold text-[10px] uppercase tracking-wider shadow-md flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-white" />
                  <span>Couples Top Pick</span>
                </div>
              )}

              {/* Title overlay */}
              <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white tracking-tight">{room.title}</h3>
                  <div className="flex items-center gap-1.5 text-xs text-slate-300 mt-1">
                    <Maximize2 className="w-3.5 h-3.5 text-blue-400" />
                    <span>{room.size}</span>
                    <span className="mx-1">•</span>
                    <Users className="w-3.5 h-3.5 text-blue-400" />
                    <span>Up to {room.maxOccupancy} Guests</span>
                  </div>
                </div>
                
                {/* Rating Badge */}
                <div className="flex items-center gap-1 bg-white/10 backdrop-blur-md text-white py-1 px-2.5 rounded-lg border border-white/10 text-xs font-bold shrink-0">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span>{room.rating}</span>
                </div>
              </div>
            </div>

            {/* Content Details */}
            <div className="p-6 flex-grow flex flex-col justify-between">
              <div>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
                  {room.description}
                </p>

                {/* Amenities checklist */}
                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-3 font-mono">
                  Room Features & Inclusions
                </span>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {room.amenities.map((amenity, i) => (
                    <div key={i} className="flex items-center gap-2 text-slate-300 text-xs">
                      <Check className="w-4 h-4 text-blue-500 shrink-0" />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="border-t dark:border-white/5 border-slate-100 pt-4 flex items-center justify-between gap-4">
                <div className="text-left font-mono">
                  <span className="text-[9px] text-slate-500 block">EST. TOTAL</span>
                  <span className="font-bold text-slate-900 dark:text-white text-sm">${room.price} USD / Night</span>
                </div>
                <button
                  onClick={() => handleBookNow(room.id, room.title)}
                  className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl font-bold text-xs bg-gradient-to-r from-blue-600 to-cyan-500 hover:opacity-95 text-white shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
                >
                  <Bed className="w-4 h-4" />
                  <span>Book Now</span>
                </button>
              </div>
            </div>

          </motion.div>
        ))}
      </div>
    </div>
  );
}
