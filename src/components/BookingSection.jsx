import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, User, Mail, Globe, ArrowRight, CheckCircle2, Ticket } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function BookingSection({ addToast }) {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', website: '', note: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const timeSlots = [
    { time: '09:00 AM', status: 'available' },
    { time: '10:30 AM', status: 'available' },
    { time: '01:00 PM', status: 'booked' },
    { time: '02:30 PM', status: 'available' },
    { time: '04:00 PM', status: 'available' }
  ];

  // Simple June 2026 calendar mockup
  const calendarDays = Array.from({ length: 30 }, (_, i) => i + 1);

  const handleDateSelect = (day) => {
    setSelectedDate(day);
    setSelectedSlot(null); // Reset slot
  };

  const handleBook = (e) => {
    e.preventDefault();
    if (!selectedDate || !selectedSlot || !formData.name || !formData.email) {
      addToast({
        title: 'Form Incomplete',
        message: 'Please select a date, time slot, and fill in required fields.',
        type: 'error'
      });
      return;
    }

    setIsSubmitting(true);

    // Simulate database booking write
    setTimeout(() => {
      setIsSubmitting(false);
      setBookingConfirmed(true);
      
      // Fire confetti
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#2563eb', '#06b6d4', '#8b5cf6', '#10b981']
      });

      addToast({
        title: 'Meeting Confirmed!',
        message: `Your call is scheduled for June ${selectedDate}, 2026 at ${selectedSlot}.`,
        type: 'success'
      });
    }, 1800);
  };

  const handleReset = () => {
    setBookingConfirmed(false);
    setSelectedDate(null);
    setSelectedSlot(null);
    setFormData({ name: '', email: '', website: '', note: '' });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-8 py-10 text-left">
      <div className="text-center max-w-md mx-auto mb-10">
        <span className="text-[10px] font-mono font-bold text-brand-cyan tracking-widest uppercase">
          1-on-1 Strategy Setup
        </span>
        <h2 className="text-2xl font-bold dark:text-white text-slate-900 mt-1">
          Book a Free Integration Call
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
          Align your marketing tools, review AI parameters, and receive custom system architecture diagrams.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {!bookingConfirmed ? (
          <motion.div
            key="scheduler"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            {/* Calendar & Time Selection Column (8 cols) */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              {/* Date Card */}
              <div className="p-6 rounded-2xl border dark:border-white/5 border-slate-200 dark:bg-slate-900/40 bg-white shadow-sm">
                <div className="flex items-center justify-between mb-4 pb-3 border-b dark:border-white/5 border-slate-100">
                  <span className="text-xs font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-brand-blue" /> Select Date (June 2026)
                  </span>
                  <span className="text-xs font-semibold text-slate-400 font-mono">June 2026</span>
                </div>

                {/* Calendar Days */}
                <div className="grid grid-cols-7 gap-2 text-center text-xs">
                  {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
                    <div key={d} className="font-bold text-slate-400 py-1.5 uppercase text-[10px]">
                      {d}
                    </div>
                  ))}
                  {/* Pad days for June 2026 starting on Monday (June 1st is Monday, so 1 empty slot for Sunday) */}
                  <div className="py-2" />
                  
                  {calendarDays.map((day) => {
                    const isSelected = selectedDate === day;
                    // Mock weekends as disabled
                    const isWeekend = day % 7 === 6 || day % 7 === 0;
                    return (
                      <button
                        key={day}
                        type="button"
                        disabled={isWeekend}
                        onClick={() => handleDateSelect(day)}
                        className={`py-2 rounded-lg font-mono font-semibold transition-all ${
                          isSelected
                            ? 'bg-brand-blue text-white shadow-md shadow-brand-blue/25 scale-105'
                            : isWeekend
                            ? 'text-slate-300 dark:text-slate-700 cursor-not-allowed opacity-30'
                            : 'dark:text-slate-300 text-slate-700 hover:bg-slate-100 dark:hover:bg-white/5 border border-transparent hover:border-slate-300 dark:hover:border-white/10'
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time Slots Card */}
              <div className="p-6 rounded-2xl border dark:border-white/5 border-slate-200 dark:bg-slate-900/40 bg-white shadow-sm">
                <span className="text-xs font-bold text-slate-800 dark:text-white flex items-center gap-1.5 mb-4 pb-3 border-b dark:border-white/5 border-slate-100">
                  <Clock className="w-4 h-4 text-brand-blue" /> Available Times
                </span>
                
                {!selectedDate ? (
                  <p className="text-xs text-slate-400 py-4 text-center">
                    Please select a date on the calendar first to query available times.
                  </p>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {timeSlots.map((slot) => {
                      const isBooked = slot.status === 'booked';
                      const isSelected = selectedSlot === slot.time;
                      return (
                        <button
                          key={slot.time}
                          type="button"
                          disabled={isBooked}
                          onClick={() => setSelectedSlot(slot.time)}
                          className={`p-3 rounded-xl border text-center text-xs font-semibold font-mono transition-all ${
                            isSelected
                              ? 'bg-gradient-to-r from-brand-blue to-brand-violet text-white border-transparent shadow-sm'
                              : isBooked
                              ? 'dark:border-white/5 border-slate-200 text-slate-300 dark:text-slate-700 cursor-not-allowed bg-slate-50 dark:bg-slate-900/10'
                              : 'dark:border-white/5 border-slate-200 dark:text-slate-300 text-slate-600 hover:bg-slate-50 dark:hover:bg-white/5 hover:border-slate-300 dark:hover:border-white/15'
                          }`}
                        >
                          {slot.time}
                          {isBooked && <span className="block text-[8px] uppercase tracking-wide text-rose-500 font-bold mt-0.5">Booked</span>}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Client Info Form Column (5 cols) */}
            <div className="lg:col-span-5">
              <form 
                onSubmit={handleBook}
                className="p-6 rounded-2xl border dark:border-white/5 border-slate-200 dark:bg-slate-900/40 bg-white shadow-sm flex flex-col gap-4 h-full justify-between"
              >
                <div>
                  <h3 className="text-sm font-bold text-slate-800 dark:text-white mb-4 pb-3 border-b dark:border-white/5 border-slate-100">
                    Contact Details
                  </h3>

                  <div className="flex flex-col gap-4">
                    {/* Name */}
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Santhosh Kumar"
                          className="w-full text-xs pl-10 pr-4 py-2.5 rounded-xl border dark:border-white/10 border-slate-200 dark:bg-slate-900/50 bg-white dark:text-white focus:ring-2 focus:ring-brand-blue focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                        Email Address *
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="santhosh@example.com"
                          className="w-full text-xs pl-10 pr-4 py-2.5 rounded-xl border dark:border-white/10 border-slate-200 dark:bg-slate-900/50 bg-white dark:text-white focus:ring-2 focus:ring-brand-blue focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Website */}
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                        Company URL (Optional)
                      </label>
                      <div className="relative">
                        <Globe className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                        <input
                          type="url"
                          value={formData.website}
                          onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                          placeholder="https://mybusiness.com"
                          className="w-full text-xs pl-10 pr-4 py-2.5 rounded-xl border dark:border-white/10 border-slate-200 dark:bg-slate-900/50 bg-white dark:text-white focus:ring-2 focus:ring-brand-blue focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Notes */}
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                        Notes / Focus Area
                      </label>
                      <textarea
                        value={formData.note}
                        onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                        placeholder="Tell us about specific integrations you want to query..."
                        className="w-full text-xs p-3 rounded-xl border dark:border-white/10 border-slate-200 dark:bg-slate-900/50 bg-white dark:text-white focus:ring-2 focus:ring-brand-blue focus:outline-none min-h-[70px] resize-none"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl text-xs font-bold bg-gradient-to-r from-brand-blue to-brand-violet text-white hover:opacity-90 transition-all shadow-md disabled:opacity-50 mt-4"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Securing Time Slot...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Booking</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="successCard"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-md mx-auto p-8 rounded-3xl border glass-dark shadow-2xl relative overflow-hidden text-center"
            style={{
              background: 'rgba(11, 21, 40, 0.95)',
              borderColor: 'rgba(37, 99, 235, 0.3)',
            }}
          >
            {/* Glowing orb background */}
            <div className="absolute -top-12 -left-12 w-40 h-40 bg-brand-blue/20 rounded-full blur-2xl pointer-events-none" />

            <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-full w-fit mx-auto border border-emerald-500/20 mb-4 animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h3 className="text-xl font-bold text-white mb-2">Booking Confirmed!</h3>
            <p className="text-xs text-slate-300 leading-relaxed mb-6">
              Your strategy alignment video call has been reserved. A calendar invite link has been pushed to your email box.
            </p>

            {/* Ticket Graphic */}
            <div className="border border-dashed border-white/10 rounded-2xl p-4 bg-white/[0.02] text-left flex flex-col gap-2 relative mb-6">
              <div className="absolute -left-1.5 top-1/2 transform -translate-y-1/2 w-3 h-3 rounded-full bg-brand-dark" />
              <div className="absolute -right-1.5 top-1/2 transform -translate-y-1/2 w-3 h-3 rounded-full bg-brand-dark" />
              
              <div className="flex items-center gap-1.5 text-[9px] font-bold text-brand-cyan tracking-widest uppercase font-mono">
                <Ticket className="w-3.5 h-3.5" /> Integration Call Ticket
              </div>
              <div className="text-xs font-bold text-white mt-1">
                Consultant Alignment session
              </div>
              
              <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-white/5 text-[10px]">
                <div>
                  <span className="text-slate-500 block">DATE:</span>
                  <span className="font-semibold text-slate-300 font-mono">June {selectedDate}, 2026</span>
                </div>
                <div>
                  <span className="text-slate-500 block">TIME (EST):</span>
                  <span className="font-semibold text-slate-300 font-mono">{selectedSlot}</span>
                </div>
              </div>
            </div>

            <button
              onClick={handleReset}
              className="px-4 py-2.5 rounded-xl border border-white/10 hover:border-white/20 text-xs font-bold text-slate-300 hover:text-white transition-all w-full"
            >
              Book Another Session
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
