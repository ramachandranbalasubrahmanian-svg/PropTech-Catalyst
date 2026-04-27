import React from 'react';
import { motion } from 'motion/react';
import { 
  Building2, 
  ArrowRight, 
  LineChart as LineChartIcon,
  ShieldCheck,
  Zap,
  ChevronDown,
  LayoutDashboard,
  BrainCircuit,
  BarChart3
} from 'lucide-react';
import { ProblemStatement } from './components/ProblemStatement';
import { LeadAnalyzer } from './components/LeadAnalyzer';
import { ImpactComparison } from './components/ImpactComparison';
import { PropertyValuation } from './components/PropertyValuation';

export default function App() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 selection:bg-accent/10">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-primary border-b-4 border-accent text-white">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center">
              <Building2 className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white leading-none">PropTech Catalyst</h1>
              <div className="text-[10px] opacity-80 uppercase tracking-widest mt-1">Executive Strategy Engine</div>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest">
            <button onClick={() => scrollTo('problems')} className="hover:text-accent transition-colors">Issues</button>
            <button onClick={() => scrollTo('lead-ai')} className="hover:text-accent transition-colors">AI Lead Scoring</button>
            <button onClick={() => scrollTo('valuation')} className="hover:text-accent transition-colors">Valuation Engine</button>
            <button onClick={() => scrollTo('impact')} className="hover:text-accent transition-colors">Impact & ROI</button>
          </div>

          <button className="bg-accent text-white px-6 py-2.5 rounded-md text-xs font-bold hover:bg-accent/90 transition-all shadow-md">
            View Roadmap
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-48 pb-24 overflow-hidden bg-white">
        <div className="absolute top-0 right-0 w-[40%] h-[100%] bg-slate-50 -z-10 border-l border-border" />
        
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 text-slate-600 text-xs font-bold uppercase tracking-widest mb-8 border border-border">
                <Zap size={14} className="text-accent" />
                Phase 1: Revenue Optimization
              </div>
              <h1 className="text-5xl md:text-6xl font-extrabold leading-[1.1] text-primary mb-8 tracking-tight">
                Data-Rich Future, <br />
                <span className="text-accent underline decoration-border underline-offset-8">AI-Powered Today.</span>
              </h1>
              <p className="text-lg text-slate-600 mb-10 max-w-xl leading-relaxed font-medium">
                PropTech Transformation Engine is the bridge between fragmented data silos and executive ROI. 
                Reducing operational friction and maximizing asset velocity.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={() => scrollTo('problems')}
                  className="px-8 py-4 bg-accent text-white rounded-md font-bold flex items-center gap-2 hover:bg-accent/90 transition-all shadow-lg"
                >
                  View Strategy <ArrowRight size={20} />
                </button>
                <button className="px-8 py-4 bg-white border border-border text-slate-600 rounded-md font-bold hover:bg-slate-50 transition-all shadow-sm">
                  Executive Overview
                </button>
              </div>

              <div className="mt-12 flex items-center gap-8 grayscale opacity-40">
                <div className="flex items-center gap-2 font-black text-slate-900 text-lg tracking-tighter">
                    <LayoutDashboard size={20} /> Dashboard.ai
                </div>
                <div className="flex items-center gap-2 font-black text-slate-900 text-lg tracking-tighter">
                    <BrainCircuit size={20} /> NeuralProp
                </div>
                <div className="flex items-center gap-2 font-black text-slate-900 text-lg tracking-tighter">
                    <BarChart3 size={20} /> MetricBase
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative bg-slate-900 rounded-[3rem] p-4 shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1000&auto=format&fit=crop" 
                  alt="Modern Real Estate"
                  className="rounded-[2.5rem] w-full h-[500px] object-cover opacity-80"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-90 rounded-[3rem]" />
                
                <div className="absolute bottom-12 left-12 right-12">
                   <div className="p-6 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/10">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-indigo-500 rounded-lg flex items-center justify-center">
                          <Zap className="text-white" />
                        </div>
                        <div>
                          <div className="text-white font-bold">Optimization in Progress</div>
                          <div className="text-indigo-300 text-xs font-medium uppercase tracking-widest">AI Agent: Market-Pulse v4.0</div>
                        </div>
                      </div>
                      <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: "75%" }}
                          transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
                          className="h-full bg-indigo-400" 
                        />
                      </div>
                      <div className="flex justify-between mt-2 text-[10px] text-indigo-200 font-bold uppercase">
                        <span>Analyzing Trends</span>
                        <span>75% Efficiency Lift</span>
                      </div>
                   </div>
                </div>
              </div>
              
              {/* Floating Stat Card */}
              <div className="absolute -top-6 -right-6 bg-white p-6 rounded-3xl shadow-xl border border-slate-100 flex items-center gap-4">
                <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                  <ShieldCheck size={28} />
                </div>
                <div>
                  <div className="text-2xl font-black text-slate-900">92%</div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Risk Mitigation</div>
                </div>
              </div>

              {/* Float Graph Card */}
              <div className="absolute top-1/2 -left-12 bg-white p-6 rounded-3xl shadow-xl border border-slate-100 flex items-center gap-4 -translate-y-1/2">
                <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                  <LineChartIcon size={28} />
                </div>
                <div>
                  <div className="text-2xl font-black text-indigo-600">+14.2%</div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Revenue Alpha</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer" onClick={() => scrollTo('problems')}>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] mb-1">Scroll to Roadmap</span>
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <ChevronDown className="text-indigo-600" />
            </motion.div>
        </div>
      </header>

      <main>
        <ProblemStatement />
        <LeadAnalyzer />
        <PropertyValuation />
        <ImpactComparison />

        {/* Closing Strategy CTA */}
        <section className="py-32 px-6 bg-primary overflow-hidden relative border-t-8 border-accent">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 blur-[120px] rounded-full" />
          
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <h2 className="text-5xl md:text-6xl font-extrabold text-white mb-8 tracking-tight">
              Ready to automate your <br />
              <span className="text-accent underline decoration-white/10 underline-offset-8 decoration-4">Competitive Edge?</span>
            </h2>
            <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
              The data exists. The infrastructure is ready. 
              The only variable remaining is the execution roadmap. 
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button className="w-full sm:w-auto px-10 py-5 bg-accent text-white rounded-md font-bold text-lg hover:bg-accent/90 transition-all shadow-xl shadow-accent/20">
                Launch Implementation
              </button>
              <button className="w-full sm:w-auto px-10 py-5 bg-white/5 border border-white/10 text-white rounded-md font-bold text-lg hover:bg-white/10 transition-all uppercase tracking-widest">
                Request Data Audit
              </button>
            </div>
            
            <div className="mt-20 flex flex-wrap justify-center gap-12 grayscale opacity-20 invert">
                <Building2 size={40} />
                <Zap size={40} />
                <ShieldCheck size={40} />
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 px-6 border-t border-border bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
           <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Building2 className="text-white" size={18} />
            </div>
            <span className="text-lg font-bold tracking-tight text-primary">
              PropTech Catalyst
            </span>
          </div>
          <p className="text-[10px] text-slate-400 font-bold tracking-[0.3em] uppercase">
            © 2026 Executive AI Strategy . PropTech Industries
          </p>
          <div className="flex gap-6 text-[10px] font-black uppercase tracking-widest text-slate-400">
            <a href="#" className="hover:text-accent transition-colors">Privacy</a>
            <a href="#" className="hover:text-accent transition-colors">Compliance</a>
            <a href="#" className="hover:text-accent transition-colors">Ethics</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
