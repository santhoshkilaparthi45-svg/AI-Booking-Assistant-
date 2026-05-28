import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Users, CreditCard, ChevronDown, CheckCircle2, Ticket, ArrowRight, Sparkles, Clock } from 'lucide-react';
import confetti from 'canvas-confetti';
import { servicesData } from '../data/bookingData';

export default function BookingSection({ bookingPrefill, setBookingPrefill, addToast, onBookingSuccess }) {
  const [formData, setFormData] = useState({
    guestName: '',
    email: '',
    serviceId: servicesData[0].id,
    daySelected: 10, // Default June 10, 2026
    timeSelected: '',
    couponCode: '',
    notes: ''
  });

  const [appliedDiscount, setAppliedDiscount] = useState({ code: '', pct: 0 });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [confirmCode, setConfirmCode] = useState('');

  // Handle preset prefill triggers from other tabs
  useEffect(() => {
    if (bookingPrefill) {
      setFormData(prev => ({ 
        ...prev, 
        serviceId: bookingPrefill,
        timeSelected: '' // reset time slot choice when service changes
      }));
      if (setBookingPrefill) setBookingPrefill(null);
    }
  }, [bookingPrefill]);

  const selectedService = servicesData.find(s => s.id === formData.serviceId) || servicesData[0];
  const calendarDays = Array.from({ length: 30 }, (_, i) => i + 1);

  // Financial calculations
  const baseCost = selectedService.price;
  const discountCost = Math.round(baseCost * (appliedDiscount.pct / 100));
  const taxCost = Math.round((baseCost - discountCost) * 0.1); // 10% service tax
  const grandTotal = baseCost - discountCost + taxCost;

  const handleApplyPromo = () => {
    const promo = formData.couponCode.trim().toUpperCase();
    if (promo === 'SUMMER20') {
      setAppliedDiscount({ code: 'SUMMER20', pct: 20 });
      addToast({
        title: 'Coupon Applied!',
        message: 'Summer Launch discount (20% Off) applied successfully.',
        type: 'success'
      });
    } else if (promo === 'FLASH30') {
      setAppliedDiscount({ code: 'FLASH30', pct: 30 });
      addToast({
        title: 'Coupon Applied!',
        message: 'Midnight Flash discount (30% Off) applied successfully.',
        type: 'success'
      });
    } else {
      addToast({
        title: 'Invalid Code',
        message: 'The promotion code you entered is invalid or expired.',
        type: 'error'
      });
    }
  };

  const handleConfirmReservation = (e) => {
    e.preventDefault();

    if (!formData.guestName.trim() || !formData.email.trim()) {
      addToast({
        title: 'Fields Incomplete',
        message: 'Please fill in lead guest name and email contact.',
        type: 'error'
      });
      return;
    }

    if (!formData.timeSelected) {
      addToast({
        title: 'Select Time Slot',
        message: 'Please choose an available time slot for your appointment.',
        type: 'error'
      });
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      const code = `BOOK-${Math.floor(100000 + Math.random() * 900000)}`;
      setConfirmCode(code);
      setBookingConfirmed(true);

      const reservationObj = {
        code,
        guestName: formData.guestName,
        email: formData.email,
        serviceTitle: selectedService.title,
        serviceCategory: selectedService.category,
        day: formData.daySelected,
        time: formData.timeSelected,
        paid: grandTotal
      };

      // Dispatch to global bookings history array
      if (onBookingSuccess) {
        onBookingSuccess(reservationObj);
      }

      // Confetti effect
      confetti({
        particleCount: 160,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#3b82f6', '#06b6d4', '#6366f1', '#10b981']
      });

      addToast({
        title: 'Slot Reserved!',
        message: `Booking confirmed with ID code: ${code}.`,
        type: 'success'
      });

    }, 2000);
  };

  const handleReset = () => {
    setBookingConfirmed(false);
    setFormData({
      guestName: '',
      email: '',
      serviceId: servicesData[0].id,
      daySelected: 10,
      timeSelected: '',
      couponCode: '',
      notes: ''
    });
    setAppliedDiscount({ code: '', pct: 0 });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-12 text-left">
      
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-bold text-blue-500 uppercase tracking-widest block mb-2 font-mono">Scheduler Portal</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Book Appointment Session
        </h1>
        <p className="text-slate-400 text-sm sm:text-base mt-3">
          Configure service categories, select check-in times, apply promotional coupons, and finalize your booking.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {!bookingConfirmed ? (
          <motion.div
            key="scheduler-form"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Form Box (7/12) */}
            <form 
              onSubmit={handleConfirmReservation}
              className="lg:col-span-7 p-6 rounded-3xl border dark:border-white/5 border-slate-200 dark:bg-slate-900/40 bg-white shadow-sm flex flex-col gap-6"
            >
              <h2 className="text-sm font-bold text-slate-800 dark:text-white border-b dark:border-white/5 border-slate-100 pb-3 font-mono">
                Appointment Setup
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Guest Name */}
                <div>
                  <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1.5 font-mono">
                    Guest Name *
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
                {/* Service Dropdown */}
                <div>
                  <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1.5 font-mono">
                    Select Service
                  </label>
                  <div className="relative">
                    <select
                      value={formData.serviceId}
                      onChange={(e) => setFormData({ ...formData, serviceId: e.target.value, timeSelected: '' })}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border dark:border-white/10 border-slate-200 dark:bg-slate-950 bg-white dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 appearance-none cursor-pointer"
                    >
                      {servicesData.map((srv) => (
                        <option key={srv.id} value={srv.id}>
                          [{srv.category}] {srv.title} (${srv.price})
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3.5 top-3 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>

                {/* June 2026 Calendar Quick Picker */}
                <div>
                  <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1.5 font-mono">
                    Select Date (June 2026)
                  </label>
                  <div className="relative">
                    <select
                      value={formData.daySelected}
                      onChange={(e) => setFormData({ ...formData, daySelected: parseInt(e.target.value) })}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border dark:border-white/10 border-slate-200 dark:bg-slate-950 bg-white dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 appearance-none cursor-pointer"
                    >
                      {calendarDays.slice(0, 15).map((day) => (
                        <option key={day} value={day}>
                          June {day}, 2026
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3.5 top-3 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Time Slots Cards with AI suggestions & urgency checkmarks */}
              <div>
                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-3 font-mono">
                  Select Time Slot
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {selectedService.slots.map((slot, idx) => {
                    const isBooked = slot.status === 'booked';
                    const isSelected = formData.timeSelected === slot.time;
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={isBooked}
                        onClick={() => setFormData({ ...formData, timeSelected: slot.time })}
                        className={`p-3 rounded-xl border text-center transition-all flex flex-col justify-between h-20 text-xs font-mono relative cursor-pointer ${
                          isSelected
                            ? 'bg-blue-600 border-transparent text-white shadow-md'
                            : isBooked
                            ? 'dark:border-white/5 border-slate-200 text-slate-300 dark:text-slate-700 bg-slate-50 dark:bg-slate-900/10 cursor-not-allowed opacity-40'
                            : 'dark:border-white/5 border-slate-200 dark:text-slate-300 text-slate-600 hover:bg-slate-50 dark:hover:bg-white/5 hover:border-blue-500/30'
                        }`}
                      >
                        <div className="flex justify-between items-start w-full">
                          <span className="font-bold">{slot.time}</span>
                          {slot.aiRecommended && (
                            <Sparkles className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-white' : 'text-blue-400'}`} />
                          )}
                        </div>
                        
                        {/* Subtexts */}
                        <div className="text-left">
                          {isBooked ? (
                            <span className="text-[7.5px] uppercase tracking-wide text-rose-500 font-bold block">Booked</span>
                          ) : slot.urgencyHint ? (
                            <span className={`text-[7.5px] font-bold block ${isSelected ? 'text-blue-200' : 'text-amber-400'}`}>
                              {slot.urgencyHint}
                            </span>
                          ) : slot.aiRecommended ? (
                            <span className={`text-[7.5px] font-bold block ${isSelected ? 'text-blue-200' : 'text-blue-400'}`}>
                              ★ Recommended
                            </span>
                          ) : (
                            <span className="text-[7.5px] text-slate-400 block">Available</span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Special instructions */}
              <div>
                <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1.5 font-mono">
                  Special Notes / Focus Area
                </label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Provide any specific details (e.g. hair style preferences, toothache details, tech stacks used)..."
                  className="w-full text-xs p-3 rounded-xl border dark:border-white/10 border-slate-200 dark:bg-slate-950 bg-white dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 min-h-[60px] resize-none"
                />
              </div>

              {/* CTA Checkout submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-xs bg-gradient-to-r from-blue-600 to-indigo-500 hover:opacity-95 text-white shadow-md transition-all cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Transmitting Booking Security...</span>
                  </>
                ) : (
                  <>
                    <CreditCard className="w-4 h-4" />
                    <span>Confirm Session & Book</span>
                  </>
                )}
              </button>
            </form>

            {/* Price Calculations Column (5/12) */}
            <div className="lg:col-span-5 p-6 rounded-3xl border dark:border-white/5 border-slate-200 dark:bg-slate-900/40 bg-white shadow-sm flex flex-col gap-6">
              <h2 className="text-sm font-bold text-slate-800 dark:text-white border-b dark:border-white/5 border-slate-100 pb-3 font-mono">
                Order Receipt
              </h2>

              {/* Preview Service */}
              <div className="rounded-2xl border dark:border-white/5 border-slate-200 bg-slate-50 dark:bg-slate-950/40 p-3 flex gap-4 text-left">
                <img 
                  src={selectedService.image} 
                  alt={selectedService.title} 
                  className="w-16 h-16 rounded-xl object-cover flex-shrink-0" 
                />
                <div className="min-w-0 flex-1 flex flex-col justify-between py-0.5">
                  <div>
                    <h4 className="font-bold text-xs text-slate-800 dark:text-white truncate">{selectedService.title}</h4>
                    <span className="text-[10px] text-slate-400 block mt-0.5">{selectedService.category} • {selectedService.duration}</span>
                  </div>
                  <span className="text-xs font-black text-blue-500 font-mono">${selectedService.price} USD</span>
                </div>
              </div>

              {/* Promo input field */}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={formData.couponCode}
                  onChange={(e) => setFormData({ ...formData, couponCode: e.target.value })}
                  placeholder="Promo Code (e.g. SUMMER20)"
                  className="flex-1 text-xs px-3 py-2 rounded-xl border dark:border-white/10 border-slate-200 dark:bg-slate-950 bg-white dark:text-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-white/5 dark:text-white text-slate-700 text-xs font-bold border dark:border-white/10 border-slate-200 hover:bg-slate-200 cursor-pointer"
                >
                  Apply
                </button>
              </div>

              {/* Calculations list */}
              <div className="space-y-3 font-mono text-xs border-y dark:border-white/5 border-slate-100 py-4 text-left">
                <div className="flex justify-between">
                  <span className="text-slate-400">Service Cost:</span>
                  <span className="text-slate-800 dark:text-white">${baseCost}</span>
                </div>
                {appliedDiscount.pct > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Coupon ({appliedDiscount.code}):</span>
                    <span>-${discountCost}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-slate-400">Service Tax (10%):</span>
                  <span className="text-slate-800 dark:text-white">${taxCost}</span>
                </div>
                <div className="flex justify-between border-t dark:border-white/5 border-slate-100 pt-3 text-sm font-black">
                  <span className="text-blue-500">Total Charged:</span>
                  <span className="text-slate-900 dark:text-white">${grandTotal}</span>
                </div>
              </div>

              {/* Urgency/Notice Alert */}
              <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-[10px] text-amber-500 flex gap-2 items-start text-left">
                <span>⚠</span>
                <p className="leading-normal">
                  <strong>Cancellation Policy:</strong> Reschedule free of charge up to 12 hours prior. Past that, a late notice fee will apply.
                </p>
              </div>

            </div>
          </motion.div>
        ) : (
          <motion.div
            key="checkout-success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-md mx-auto p-8 rounded-3xl border dark:border-white/5 border-slate-200 dark:bg-slate-950/80 bg-white shadow-2xl relative overflow-hidden text-center animate-glow"
          >
            <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-full w-fit mx-auto border border-emerald-500/20 mb-4 animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">Booking Confirmed!</h3>
            <p className="text-xs text-slate-400 leading-relaxed mb-6">
              Thank you for booking with BookAI. Your calendar ticket and confirmation codes have been dispatched to your email address.
            </p>

            {/* Ticket representation */}
            <div className="border border-dashed dark:border-white/10 border-slate-200 rounded-2xl p-4 bg-slate-50 dark:bg-white/[0.02] text-left flex flex-col gap-2 relative mb-6">
              <div className="absolute -left-1.5 top-1/2 transform -translate-y-1/2 w-3 h-3 rounded-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-transparent" />
              <div className="absolute -right-1.5 top-1/2 transform -translate-y-1/2 w-3 h-3 rounded-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-transparent" />
              
              <div className="flex items-center gap-1.5 text-[9px] font-bold text-blue-500 tracking-widest uppercase font-mono">
                <Ticket className="w-3.5 h-3.5 text-blue-500" /> APPOINTMENT PASS
              </div>
              <div className="text-xs font-bold text-slate-900 dark:text-white mt-1">
                {selectedService.title}
              </div>
              
              <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t dark:border-white/5 border-slate-100 text-[10px] font-mono">
                <div>
                  <span className="text-slate-400 block text-[9px]">CLIENT:</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-300 truncate block">{formData.guestName}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[9px]">CATEGORY:</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-300">{selectedService.category}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[9px]">SCHEDULE:</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-300">June {formData.daySelected}, 2026 @ {formData.timeSelected}</span>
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
              Book Another Appointment
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
