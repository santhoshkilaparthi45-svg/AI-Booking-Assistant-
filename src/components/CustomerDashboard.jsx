import React from 'react';
import { motion } from 'framer-motion';
import { User, Ticket, Award, Bell, Calendar, MapPin, X, RotateCcw } from 'lucide-react';

export default function CustomerDashboard({ bookings, addToast }) {
  
  const customerProfile = {
    name: "Santhosh Kumar",
    email: "santhosh@example.com",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
    tier: "Gold Tier Loyalty",
    progressPct: 72,
    referralCode: "SANTHOSH15"
  };

  const inboxNotifications = [
    { id: 1, title: 'Welcome to BookAI!', text: 'Your profile has been created. Start asking the AI assistant questions to find open slots.', time: '1 hour ago' },
    { id: 2, title: 'Summer Launch Active', text: 'Apply coupon SUMMER20 on scheduling checkout to get 20% off any salon cut or dental checkup.', time: '2 hours ago' }
  ];

  const handleCancelReservation = (resCode) => {
    addToast({
      title: 'Cancellation Submitted',
      message: `Reservation ${resCode} has been cancelled. Authorization hold released.`,
      type: 'info'
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 text-left dark:text-white text-slate-800">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 border-b dark:border-white/5 border-slate-200 pb-6">
        <div className="flex items-center gap-4">
          <img 
            src={customerProfile.avatar} 
            alt={customerProfile.name} 
            className="w-14 h-14 rounded-full object-cover border-2 border-blue-500 shadow-md flex-shrink-0" 
          />
          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white leading-none">{customerProfile.name}</h1>
            <span className="text-xs text-slate-400 font-mono mt-1.5 block">{customerProfile.email}</span>
          </div>
        </div>

        <div className="flex items-center gap-2.5 px-4.5 py-2.5 rounded-xl border dark:border-white/10 border-slate-200 dark:bg-white/5 bg-slate-50 font-mono text-[10px] text-slate-400">
          <Award className="w-4 h-4 text-amber-400" />
          <span>Membership: <span className="font-bold text-slate-800 dark:text-white">{customerProfile.tier}</span></span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Active Bookings Log (8/12) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-slate-800 dark:text-white font-mono flex items-center gap-2">
              <Ticket className="w-5 h-5 text-blue-500" /> Active Reservations
            </h3>
            <span className="text-[10px] text-slate-500 font-mono">{bookings.length} reservations logged</span>
          </div>

          {bookings.length === 0 ? (
            <div className="rounded-3xl border border-dashed dark:border-white/5 border-slate-300 p-12 text-center bg-white/20 dark:bg-slate-900/10">
              <Calendar className="w-10 h-10 text-slate-400 mx-auto opacity-50 mb-3 animate-pulse" />
              <h4 className="font-bold text-sm text-slate-600 dark:text-slate-400">No appointments scheduled</h4>
              <p className="text-[11px] text-slate-400 mt-1 max-w-xs mx-auto leading-normal">
                You do not have any active appointments. Use our Booking Scheduler or ask the AI Concierge for recommendations!
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.map((res, i) => (
                <div 
                  key={i}
                  className="p-5 rounded-3xl border dark:border-white/5 border-slate-200 dark:bg-slate-900/40 bg-white shadow-sm flex flex-col sm:flex-row justify-between gap-4 text-left hover:border-blue-500/20 transition-all duration-300"
                >
                  <div className="space-y-2">
                    <span className="inline-block bg-blue-500/10 text-blue-400 font-bold border border-blue-500/10 px-2 py-0.5 rounded font-mono text-[8px] uppercase tracking-wide">
                      {res.serviceCategory}
                    </span>
                    <h4 className="font-bold text-sm text-slate-800 dark:text-white">{res.serviceTitle}</h4>
                    
                    <div className="grid grid-cols-2 gap-4 text-[10px] font-mono text-slate-400 mt-2">
                      <div>
                        <span>APPOINTMENT:</span>
                        <span className="font-bold text-slate-700 dark:text-slate-200 block">June {res.day}, 2026</span>
                      </div>
                      <div>
                        <span>TIME SLOT:</span>
                        <span className="font-bold text-slate-700 dark:text-slate-200 block">{res.time}</span>
                      </div>
                    </div>
                  </div>

                  {/* Pricing / Actions */}
                  <div className="flex sm:flex-col items-end justify-between sm:justify-between font-mono border-t sm:border-t-0 dark:border-white/5 border-slate-100 pt-3 sm:pt-0 shrink-0">
                    <div className="text-right">
                      <span className="text-[8px] text-slate-400 block font-bold">TOTAL PAID</span>
                      <span className="font-black text-emerald-400 text-sm">${res.paid}</span>
                    </div>

                    <div className="flex gap-2 mt-4 sm:mt-0">
                      <button
                        onClick={() => handleCancelReservation(res.code)}
                        className="p-2 rounded-xl border dark:border-white/10 border-slate-200 text-slate-400 hover:text-red-400 dark:hover:bg-white/5 hover:bg-slate-50 transition-colors cursor-pointer"
                        title="Cancel Appointment"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Loyalty progress & Inbox notifications (4/12) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Loyalty Widget */}
          <div className="p-6 rounded-3xl border dark:border-white/5 border-slate-200 dark:bg-slate-900/40 bg-white shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-5 h-5 text-amber-400 shrink-0" />
              <h3 className="font-bold text-xs text-slate-800 dark:text-white uppercase tracking-wider font-mono">Loyalty Tracker</h3>
            </div>
            
            <div className="space-y-1.5 text-xs text-slate-300">
              <div className="flex justify-between font-bold">
                <span className="text-slate-400">Next Reward Progress:</span>
                <span className="text-slate-800 dark:text-white font-mono">{customerProfile.progressPct}%</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-950 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-blue-600 to-indigo-500 h-full rounded-full"
                  style={{ width: `${customerProfile.progressPct}%` }}
                />
              </div>
              <p className="text-[10px] text-slate-400 mt-2 leading-relaxed">
                Complete 1 more booking to unlock your next **$20 off loyalty coupon**!
              </p>
            </div>
          </div>

          {/* Inbox notifications */}
          <div className="p-6 rounded-3xl border dark:border-white/5 border-slate-200 dark:bg-slate-900/40 bg-white shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Bell className="w-4.5 h-4.5 text-blue-500 shrink-0" />
              <h3 className="font-bold text-xs text-slate-800 dark:text-white uppercase tracking-wider font-mono">Profile Inbox</h3>
            </div>
            <div className="space-y-4">
              {inboxNotifications.map((notif) => (
                <div key={notif.id} className="p-3 rounded-2xl dark:bg-slate-950/60 bg-slate-50 border dark:border-white/5 border-slate-200 text-left space-y-1">
                  <div className="flex justify-between items-start gap-1">
                    <span className="font-bold text-[11px] text-slate-800 dark:text-white truncate block">{notif.title}</span>
                    <span className="text-[8px] text-slate-500 font-mono shrink-0">{notif.time}</span>
                  </div>
                  <p className="text-[10px] text-slate-400 leading-normal">{notif.text}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
