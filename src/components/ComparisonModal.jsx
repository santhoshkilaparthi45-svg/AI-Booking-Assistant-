import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, ArrowRight, BarChart2 } from 'lucide-react';

export default function ComparisonModal({ isOpen, comparedServices, onClose, onBookCall }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
        />

        {/* Modal Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl p-6 md:p-8 rounded-3xl border glass-dark shadow-2xl z-10 max-h-[85svh] overflow-y-auto"
          style={{
            background: 'rgba(11, 21, 40, 0.98)',
            borderColor: 'rgba(37, 99, 235, 0.25)',
          }}
        >
          {/* Close Header */}
          <div className="flex justify-between items-start gap-4 mb-6">
            <div>
              <span className="text-[10px] font-bold text-brand-cyan uppercase tracking-widest font-mono flex items-center gap-1.5">
                <BarChart2 className="w-3.5 h-3.5" /> Service Matrix Analytics
              </span>
              <h2 className="text-xl md:text-2xl font-bold text-white mt-1">
                Side-by-Side Comparison
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl border border-white/10 hover:border-white/20 text-slate-400 hover:text-white transition-all bg-white/5"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {comparedServices.length === 0 ? (
            <div className="text-center py-12 flex flex-col items-center justify-center">
              <span className="text-sm text-slate-400">No services selected.</span>
              <p className="text-xs text-slate-500 mt-1">
                Close this modal and check the "Compare" checkbox on service cards first.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="py-4 text-xs font-bold text-slate-400 uppercase tracking-wider w-1/5">
                      Spec Matrix
                    </th>
                    {comparedServices.map((service) => (
                      <th key={service.id} className="py-4 px-6 text-sm font-bold text-white w-1/4">
                        {service.title}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  <tr>
                    <td className="py-4 text-xs font-semibold text-slate-400">Est. Price</td>
                    {comparedServices.map((service) => (
                      <td key={service.id} className="py-4 px-6 text-xs text-brand-cyan font-semibold font-mono">
                        {service.priceRange}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-4 text-xs font-semibold text-slate-400">Setup Speed</td>
                    {comparedServices.map((service) => (
                      <td key={service.id} className="py-4 px-6 text-xs text-slate-200">
                        {service.setupTime}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-4 text-xs font-semibold text-slate-400">Complexity</td>
                    {comparedServices.map((service) => (
                      <td key={service.id} className="py-4 px-6">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          service.complexity === 'Low' ? 'bg-emerald-500/10 text-emerald-400' :
                          service.complexity === 'Medium' ? 'bg-amber-500/10 text-amber-400' :
                          'bg-rose-500/10 text-rose-400'
                        }`}>
                          {service.complexity}
                        </span>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-4 text-xs font-semibold text-slate-400">ROI Potential</td>
                    {comparedServices.map((service) => (
                      <td key={service.id} className="py-4 px-6 text-xs text-emerald-400 font-bold">
                        {service.roiPotential}
                      </td>
                    ))}
                  </tr>
                  <tr className="align-top">
                    <td className="py-4 text-xs font-semibold text-slate-400 pt-5">Key Benefits</td>
                    {comparedServices.map((service) => (
                      <td key={service.id} className="py-4 px-6 pt-5">
                        <div className="flex flex-col gap-2">
                          {service.benefits.map((benefit, index) => (
                            <div key={index} className="flex items-start gap-1.5 text-[11px] text-slate-300 leading-normal">
                              <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                              <span>{benefit}</span>
                            </div>
                          ))}
                        </div>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>

              {/* Bottom Book Shortcut */}
              <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-xs text-slate-400 text-center sm:text-left leading-relaxed">
                  Interested in deploying these solutions? Schedule an integration call to align API connections.
                </p>
                <div className="flex items-center gap-3">
                  <button
                    onClick={onClose}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-white transition-colors"
                  >
                    Back to Suite
                  </button>
                  <button
                    onClick={() => {
                      onClose();
                      onBookCall();
                    }}
                    className="flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-brand-blue to-brand-violet text-white shadow-lg hover:opacity-90 transition-all"
                  >
                    <span>Schedule Deployment Call</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
