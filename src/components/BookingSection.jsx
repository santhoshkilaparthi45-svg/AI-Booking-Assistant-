import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Users, CreditCard, ChevronDown, CheckCircle2, Ticket, ArrowRight, Bed, Clock } from 'lucide-react';
import confetti from 'canvas-confetti';
import { roomsData } from '../data/travelData';

export default function BookingSection({ bookingPrefill, setBookingPrefill, addToast, onBookingSuccess }) {
  const [formData, setFormData] = useState({
    guestName: '',
    email: '',
    roomType: roomsData[0].id,
    guestCount: 2,
    checkInDay: 10,  // Standard default June 2026 dates
    checkOutDay: 14,
    notes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [confirmCode, setConfirmCode] = useState('');

  // Handle pre-fill room choice from other pages
  useEffect(() => {
    if (bookingPrefill) {
      setFormData(prev => ({ ...prev, roomType: bookingPrefill }));
      // Clear prefill so it doesn't trigger on subsequent loads
      if (setBookingPrefill) setBookingPrefill(null);
    }
  }, [bookingPrefill]);

  const selectedRoom = roomsData.find(r => r.id === formData.roomType) || roomsData[0];
  const totalNights = Math.max(1, formData.checkOutDay - formData.checkInDay);
  const baseCost = selectedRoom.price * totalNights;
  const taxesAndFees = Math.round(baseCost * 0.12); // 12% luxury resort tax
  const grandTotal = baseCost + taxesAndFees;

  const calendarDays = Array.from({ length: 30 }, (_, i) => i + 1);

  const handleSubmitBooking = (e) => {
    e.preventDefault();
    
    if (!formData.guestName.trim() || !formData.email.trim()) {
      addToast({
        title: 'Fields Missing',
        message: 'Please provide guest name and email contact.',
        type: 'error'
      });
      return;
    }

    if (formData.checkOutDay <= formData.checkInDay) {
      addToast({
        title: 'Invalid Dates',
        message: 'Check-out date must fall after check-in date.',
        type: 'error'
      });
      return;
    }

    if (formData.guestCount > selectedRoom.maxOccupancy) {
      addToast({
        title: 'Occupancy Alert',
        message: `${selectedRoom.title} max occupancy is ${selectedRoom.maxOccupancy} guests.`,
        type: 'error'
      });
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      const code = `HAVEN-${Math.floor(100000 + Math.random() * 900000)}`;
      setConfirmCode(code);
      setBookingConfirmed(true);

      // Trigger shared notification
      if (onBookingSuccess) {
        onBookingSuccess();
      }

      // Fire victory confetti
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#2563eb', '#06b6d4', '#8b5cf6', '#10b981']
      });

      addToast({
        title: 'Room Reserved!',
        message: `Stay confirmed with reservation code: ${code}.`,
        type: 'success'
      });

    }, 2000);
  };

  const handleReset = () => {
    setBookingConfirmed(false);
    setFormData({
      guestName: '',
      email: '',
      roomType: roomsData[0].id,
      guestCount: 2,
      checkInDay: 10,
      checkOutDay: 14,
      notes: ''
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-12 text-left">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-bold text-blue-500 uppercase tracking-widest block mb-2 font-mono">Secure Payments</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Book Your Sanctuary
        </h1>
        <p className="text-slate-400 text-sm sm:text-base mt-3">
          Configure stay schedules, choose room configurations, and submit your secure check-out details.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {!bookingConfirmed ? (
          <motion.div
            key="booking-form"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Form Column (7/12) */}
            <form 
              onSubmit={handleSubmitBooking}
              className="lg:col-span-7 p-6 rounded-3xl border dark:border-white/5 border-slate-200 dark:bg-slate-900/40 bg-white shadow-sm flex flex-col gap-6"
            >
              <h2 className="text-base font-bold text-slate-800 dark:text-white border-b dark:border-white/5 border-slate-100 pb-3 font-mono">
                Reservation Parameters
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Guest Name */}
                <div>
                  <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1.5 font-mono">
                    Lead Guest Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.guestName}
                    onChange={(e) => setFormData({ ...formData, guestName: e.target.value })}
                    placeholder="Santhosh Kumar"
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border dark:border-white/10 border-slate-200 dark:bg-slate-950 bg-white dark:text-white focus:ring-1 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1.5 font-mono">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="santhosh@example.com"
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border dark:border-white/10 border-slate-200 dark:bg-slate-950 bg-white dark:text-white focus:ring-1 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Room Type Selector */}
                <div>
                  <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1.5 font-mono">
                    Room Type
                  </label>
                  <div className="relative">
                    <select
                      value={formData.roomType}
                      onChange={(e) => setFormData({ ...formData, roomType: e.target.value })}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border dark:border-white/10 border-slate-200 dark:bg-slate-950 bg-white dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 appearance-none cursor-pointer"
                    >
                      {roomsData.map((room) => (
                        <option key={room.id} value={room.id}>
                          {room.title} (${room.price}/nt)
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3.5 top-3 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>

                {/* Guest Count */}
                <div>
                  <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1.5 font-mono">
                    Number of Guests
                  </label>
                  <div className="relative">
                    <select
                      value={formData.guestCount}
                      onChange={(e) => setFormData({ ...formData, guestCount: parseInt(e.target.value) })}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border dark:border-white/10 border-slate-200 dark:bg-slate-950 bg-white dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 appearance-none cursor-pointer"
                    >
                      {[1, 2, 3, 4, 5].map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3.5 top-3 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Dates Select Grid (June 2026) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                
                {/* Check-In */}
                <div className="p-4 rounded-2xl dark:bg-slate-950/60 bg-slate-50 border dark:border-white/5 border-slate-200">
                  <span className="text-[10px] font-bold text-slate-400 uppercase block mb-3 font-mono flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-blue-500" /> Check-in Date (June 2026)
                  </span>
                  <div className="grid grid-cols-7 gap-1 text-[10px] text-center font-mono">
                    {calendarDays.slice(0, 15).map(day => (
                      <button
                        key={`checkin-${day}`}
                        type="button"
                        onClick={() => setFormData({ ...formData, checkInDay: day })}
                        className={`p-1.5 rounded-lg font-bold transition-all ${
                          formData.checkInDay === day 
                            ? 'bg-blue-600 text-white' 
                            : 'dark:text-slate-300 text-slate-700 dark:hover:bg-white/5 hover:bg-slate-200/50'
                        }`}
                      >
                        {day}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Check-Out */}
                <div className="p-4 rounded-2xl dark:bg-slate-950/60 bg-slate-50 border dark:border-white/5 border-slate-200">
                  <span className="text-[10px] font-bold text-slate-400 uppercase block mb-3 font-mono flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" /> Check-out Date (June 2026)
                  </span>
                  <div className="grid grid-cols-7 gap-1 text-[10px] text-center font-mono">
                    {calendarDays.slice(0, 15).map(day => (
                      <button
                        key={`checkout-${day}`}
                        type="button"
                        disabled={day <= formData.checkInDay}
                        onClick={() => setFormData({ ...formData, checkOutDay: day })}
                        className={`p-1.5 rounded-lg font-bold transition-all ${
                          formData.checkOutDay === day 
                            ? 'bg-cyan-500 text-white' 
                            : day <= formData.checkInDay 
                            ? 'text-slate-600 opacity-25 cursor-not-allowed' 
                            : 'dark:text-slate-300 text-slate-700 dark:hover:bg-white/5 hover:bg-slate-200/50'
                        }`}
                      >
                        {day}
                      </button>
                    ))}
                  </div>
                </div>

              </div>

              {/* Remarks */}
              <div>
                <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1.5 font-mono">
                  Special Requests / Dietary Restrictions
                </label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Need early check-in, vegan meals, or flower arrangement..."
                  className="w-full text-xs p-3 rounded-xl border dark:border-white/10 border-slate-200 dark:bg-slate-950 bg-white dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 min-h-[60px] resize-none"
                />
              </div>

              {/* Confirm CTA */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-xs bg-gradient-to-r from-blue-600 to-cyan-500 hover:opacity-95 text-white shadow-md disabled:opacity-50 transition-all cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Processing Payment Security...</span>
                  </>
                ) : (
                  <>
                    <CreditCard className="w-4 h-4" />
                    <span>Secure Booking Payment</span>
                  </>
                )}
              </button>
            </form>

            {/* Receipt Summary Column (5/12) */}
            <div className="lg:col-span-5 p-6 rounded-3xl border dark:border-white/5 border-slate-200 dark:bg-slate-900/40 bg-white shadow-sm flex flex-col gap-6">
              <h2 className="text-base font-bold text-slate-800 dark:text-white border-b dark:border-white/5 border-slate-100 pb-3 font-mono">
                Billed Summary
              </h2>

              {/* Room Card Preview */}
              <div className="rounded-2xl overflow-hidden border dark:border-white/5 border-slate-200 bg-slate-50 dark:bg-slate-950/40 p-3 flex gap-4">
                <img 
                  src={selectedRoom.image} 
                  alt={selectedRoom.title} 
                  className="w-20 h-20 rounded-xl object-cover flex-shrink-0" 
                />
                <div className="min-w-0 flex-grow flex flex-col justify-between py-1 text-left">
                  <div>
                    <h4 className="font-bold text-xs text-slate-800 dark:text-white truncate">{selectedRoom.title}</h4>
                    <span className="text-[10px] text-slate-400 block mt-1">Max Occupancy: {selectedRoom.maxOccupancy} Guests</span>
                  </div>
                  <span className="text-[11px] text-blue-500 font-mono font-bold">${selectedRoom.price} USD / Night</span>
                </div>
              </div>

              {/* Price Calculation Table */}
              <div className="space-y-3 font-mono text-xs border-y dark:border-white/5 border-slate-100 py-4 text-left">
                <div className="flex justify-between">
                  <span className="text-slate-400">Nightly Rate:</span>
                  <span className="text-slate-800 dark:text-white">${selectedRoom.price}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Duration:</span>
                  <span className="text-slate-800 dark:text-white">{totalNights} {totalNights === 1 ? 'Night' : 'Nights'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Base Subtotal:</span>
                  <span className="text-slate-800 dark:text-white">${baseCost}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Luxury Tax (12%):</span>
                  <span className="text-slate-800 dark:text-white">${taxesAndFees}</span>
                </div>
                <div className="flex justify-between border-t dark:border-white/5 border-slate-100 pt-3 text-sm font-black">
                  <span className="text-blue-500">Total Charged:</span>
                  <span className="text-slate-900 dark:text-white">${grandTotal}</span>
                </div>
              </div>

              {/* Inclusions list */}
              <div className="text-left">
                <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-2 font-mono">
                  Concierge Inclusions
                </span>
                <div className="space-y-1.5 text-[10px] text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span>Complimentary Ultra high-speed Wi-Fi Access</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span>Free Pool Cabana & Beach Sunbed usage</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span>24/7 AI Concierge chat assistance</span>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        ) : (
          <motion.div
            key="success-card"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-md mx-auto p-8 rounded-3xl border dark:border-white/5 border-slate-200 dark:bg-slate-950/80 bg-white shadow-2xl relative overflow-hidden text-center"
          >
            {/* Success icon */}
            <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-full w-fit mx-auto border border-emerald-500/20 mb-4 animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">Reservation Confirmed!</h3>
            <p className="text-xs text-slate-400 leading-relaxed mb-6">
              Thank you for booking with Royal Haven. Your check-in passport and arrival codes have been transmitted to your email box.
            </p>

            {/* Ticket representation */}
            <div className="border border-dashed dark:border-white/10 border-slate-200 rounded-2xl p-4 bg-slate-50 dark:bg-white/[0.02] text-left flex flex-col gap-2 relative mb-6">
              <div className="absolute -left-1.5 top-1/2 transform -translate-y-1/2 w-3 h-3 rounded-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-transparent" />
              <div className="absolute -right-1.5 top-1/2 transform -translate-y-1/2 w-3 h-3 rounded-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-transparent" />
              
              <div className="flex items-center gap-1.5 text-[9px] font-bold text-blue-500 tracking-widest uppercase font-mono">
                <Ticket className="w-3.5 h-3.5 text-blue-500" /> RESORT ENTRY VOUCHER
              </div>
              <div className="text-xs font-bold text-slate-900 dark:text-white mt-1">
                {selectedRoom.title}
              </div>
              
              <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t dark:border-white/5 border-slate-100 text-[10px] font-mono">
                <div>
                  <span className="text-slate-400 block text-[9px]">GUEST:</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-300 truncate block">{formData.guestName}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[9px]">PARTY SIZE:</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-300">{formData.guestCount} Guests</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[9px]">STAY PERIOD:</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-300">June {formData.checkInDay} - {formData.checkOutDay}, 2026</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[9px]">TOTAL PAID:</span>
                  <span className="font-bold text-emerald-400">${grandTotal}</span>
                </div>
              </div>

              <div className="border-t border-dashed dark:border-white/10 border-slate-200 pt-2 mt-1 text-[9px] flex items-center justify-between text-slate-400 font-mono">
                <span>CONFIRMATION ID:</span>
                <span className="font-bold text-slate-800 dark:text-white">{confirmCode}</span>
              </div>
            </div>

            <button
              onClick={handleReset}
              className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/5 text-xs font-bold text-slate-500 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white transition-all w-full cursor-pointer"
            >
              Book Another Stay
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
