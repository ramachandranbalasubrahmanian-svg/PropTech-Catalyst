import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Home, MapPin, Ruler, DollarSign, Calculator, Info, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';

export const PropertyValuation = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<number | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setResult(845000 + Math.random() * 50000);
      setLoading(false);
    }, 2000);
  };

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto" id="valuation">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slate-100 text-slate-600 text-[10px] font-bold uppercase tracking-widest mb-6 border border-border">
            <Calculator size={14} className="text-accent" />
            Neural Valuation Engine
          </div>
          <h2 className="text-5xl font-extrabold text-primary mb-6 leading-tight tracking-tight">
            Stop Guessing. <br />
            <span className="text-accent">Audit the Value.</span>
          </h2>
          <p className="text-lg text-slate-500 mb-8 leading-relaxed font-medium">
            Legacy appraisals take weeks and high fees. Our neural models analyze 50+ hyper-local variables 
            (including recent titles, geographic risk, and future zoning) to give 
            you high-confidence estimate in milliseconds.
          </p>
          
          <ul className="space-y-4 mb-8 text-sm">
            {[
              "Hyper-local market data (live updates)",
              "Satellite spectral imagery for condition audit",
              "Future regional planning & infrastructure integration",
              "98%+ confidence interval benchmarks"
            ].map((text, i) => (
              <li key={i} className="flex items-center gap-3 text-slate-600 font-bold uppercase tracking-wide">
                <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                {text}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white p-10 rounded-xl shadow-xl border border-border relative overflow-hidden flex flex-col border-t-8 border-accent">
          <form onSubmit={calculate} className="space-y-6">
            <div className="space-y-4">
              <label className="block">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Target Asset Location</span>
                <div className="mt-1 relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-300">
                    <MapPin size={18} />
                  </div>
                  <input 
                    type="text" 
                    placeholder="Enter street address..."
                    className="block w-full pl-12 pr-4 py-4 bg-slate-50 border-border border rounded-md focus:bg-white focus:ring-1 focus:ring-accent transition-all font-bold text-primary placeholder:text-slate-300"
                    defaultValue="452 Oak Ridge Ave, CA"
                  />
                </div>
              </label>

              <div className="grid grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Sq. Footage</span>
                  <div className="mt-1 relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-300">
                      <Ruler size={18} />
                    </div>
                    <input 
                      type="number" 
                      defaultValue="2450"
                      className="block w-full pl-12 pr-4 py-4 bg-slate-50 border-border border rounded-md focus:bg-white focus:ring-1 focus:ring-accent transition-all font-bold text-primary"
                    />
                  </div>
                </label>
                <label className="block">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Year Built</span>
                  <div className="mt-1 relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-300">
                      <Home size={18} />
                    </div>
                    <input 
                      type="number" 
                      defaultValue="2012"
                      className="block w-full pl-12 pr-4 py-4 bg-slate-50 border-border border rounded-md focus:bg-white focus:ring-1 focus:ring-accent transition-all font-bold text-primary"
                    />
                  </div>
                </label>
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-5 bg-accent hover:bg-accent/90 text-white rounded-md text-xs font-black uppercase tracking-[0.2em] shadow-lg transition-all flex items-center justify-center gap-3 active:scale-[0.98]"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Neural Audit in Progress...
                </>
              ) : (
                <>Execute Valuation Model</>
              )}
            </button>
          </form>

          <div className={cn(
            "mt-10 p-8 rounded-lg bg-slate-50 border border-border transition-all duration-700 overflow-hidden",
            result ? "max-h-[300px] opacity-100 translate-y-0" : "max-h-0 opacity-0 translate-y-10"
          )}>
            <div className="text-center">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Neural Market Consensus</div>
              <motion.div 
                key={result}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-4xl font-extrabold text-primary flex items-center justify-center gap-1"
              >
                <DollarSign size={24} className="text-accent" />
                {result?.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </motion.div>
              <div className="mt-4 flex items-center justify-center gap-4 text-[10px] font-bold text-success uppercase tracking-widest">
                <span className="flex items-center gap-1"><CheckCircle2 size={12} /> Confidence: 94.2%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
