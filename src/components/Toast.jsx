import React, { useEffect } from 'react';
import { X, CheckCircle, AlertCircle, Info, Bell } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Toast({ toasts, removeToast }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-md w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onDismiss={removeToast} />
        ))}
      </AnimatePresence>
    </div>
  );
}

function ToastItem({ toast, onDismiss }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss(toast.id);
    }, toast.duration || 4000);
    return () => clearTimeout(timer);
  }, [toast, onDismiss]);

  const getIcon = () => {
    switch (toast.type) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />;
      case 'info':
        return <Info className="w-5 h-5 text-brand-cyan shrink-0" />;
      default:
        return <Bell className="w-5 h-5 text-brand-blue shrink-0" />;
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.2 } }}
      className="pointer-events-auto flex items-start gap-3 p-4 rounded-xl border glass-dark shadow-2xl relative overflow-hidden"
      style={{
        background: 'rgba(11, 21, 40, 0.85)',
        borderColor: 'rgba(255, 255, 255, 0.08)'
      }}
    >
      {/* Decorative side accent */}
      <div 
        className={`absolute left-0 top-0 bottom-0 w-1 ${
          toast.type === 'success' ? 'bg-emerald-500' :
          toast.type === 'error' ? 'bg-rose-500' :
          toast.type === 'info' ? 'bg-brand-cyan' : 'bg-brand-blue'
        }`}
      />

      <div className="mt-0.5">{getIcon()}</div>
      
      <div className="flex-1">
        <h4 className="text-sm font-semibold text-white">{toast.title}</h4>
        {toast.message && (
          <p className="text-xs text-slate-300 mt-1 leading-relaxed">{toast.message}</p>
        )}
      </div>

      <button
        onClick={() => onDismiss(toast.id)}
        className="text-slate-400 hover:text-white transition-colors duration-200"
      >
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
}
