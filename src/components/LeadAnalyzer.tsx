import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Brain, CheckCircle2, XCircle, Clock, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';

interface Lead {
  id: string;
  name: string;
  inquiry: string;
  behaviorScore: number;
  lastActive: string;
}

const mockLeads: Lead[] = [
  { id: '1', name: 'John Miller', inquiry: 'Looking for 3BHK in downtown area, pre-approved.', behaviorScore: 92, lastActive: '2 mins ago' },
  { id: '2', name: 'Sarah Chen', inquiry: 'Just browsing pricing for next year.', behaviorScore: 24, lastActive: '5 hours ago' },
  { id: '3', name: 'Mike Ross', inquiry: 'Want to sell my 2BHK and buy a bigger villa.', behaviorScore: 78, lastActive: '1 day ago' },
  { id: '4', name: 'David Kim', inquiry: 'Institutional investor looking for portfolio of 10+ distressed properties. Cash ready.', behaviorScore: 98, lastActive: '10 mins ago' },
  { id: '5', name: 'Elena Rodriguez', inquiry: 'First time buyer. Looking for studio near tech hub. High savings but needs credit guidance.', behaviorScore: 65, lastActive: '3 hours ago' },
  { id: '6', name: 'Emma Wilson', inquiry: 'Inquired about school zones and property taxes for suburban 4BHK. Ready to move by summer.', behaviorScore: 84, lastActive: '45 mins ago' },
];

export const LeadAnalyzer = () => {
  const [analyzingId, setAnalyzingId] = useState<string | null>(null);
  const [analyzedLeads, setAnalyzedLeads] = useState<Record<string, any>>({});

  const analyzeLead = (lead: Lead) => {
    setAnalyzingId(lead.id);
    // Simulate AI analysis delay
    setTimeout(() => {
      const inquiry = lead.inquiry.toLowerCase();
      let customInsights = 'Standard interest detected.';
      let action = lead.behaviorScore > 80 ? 'Call immediately' : 'Nurture via email';

      if (inquiry.includes('institutional') || inquiry.includes('portfolio')) {
        customInsights = 'STRATEGIC ACCOUNT: High-volume asset acquisition potential.';
        action = 'Escalate to Portfolio Manager';
      } else if (inquiry.includes('distressed') || inquiry.includes('cash')) {
        customInsights = 'URGENT: High-velocity transaction lead (Cash Buyer).';
      } else if (inquiry.includes('school') || inquiry.includes('tax')) {
        customInsights = 'Nurture path: Send suburban lifestyle & tax benefit report.';
        action = 'Schedule Virtual Tour';
      } else if (inquiry.includes('first time')) {
        customInsights = 'Growth Lead: Requires mortgage partnership intro.';
      } else if (inquiry.includes('pre-approved')) {
        customInsights = 'Strong financial intent validated via pre-approval.';
      }

      setAnalyzedLeads(prev => ({
        ...prev,
        [lead.id]: {
          priority: lead.behaviorScore > 90 ? 'CRITICAL' : lead.behaviorScore > 60 ? 'HIGH' : 'LOW',
          sentiment: 'Positive',
          recommendedAction: action,
          insights: customInsights
        }
      }));
      setAnalyzingId(null);
    }, 1500);
  };

  return (
    <section className="py-24 px-6 bg-white border-y border-border" id="lead-ai">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slate-100 text-slate-600 text-xs font-bold uppercase tracking-widest mb-4 border border-border">
              <Brain size={14} className="text-accent" />
              Neural Lead Analysis
            </div>
            <h2 className="text-4xl font-extrabold text-primary mb-4 tracking-tight">Automated Lead Prioritization</h2>
            <p className="text-lg text-slate-500 font-medium">
              Reduce response TAT from days to minutes by identifying high-intent buyers using behavioral intelligence.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-4 max-h-[800px] overflow-y-auto pr-2 custom-scrollbar">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6 border-b border-border pb-4 sticky top-0 bg-white z-10">Incoming Leads Queue</h3>
            {mockLeads.map((lead) => (
              <div 
                key={lead.id}
                className="bg-white p-6 rounded-xl border border-border shadow-sm hover:border-accent/40 transition-all cursor-pointer group"
                onClick={() => analyzeLead(lead)}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-lg font-bold text-primary">{lead.name}</h4>
                    <p className="text-slate-400 text-xs flex items-center gap-1 mt-1 font-medium">
                      <Clock size={12} /> {lead.lastActive}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-accent">
                      {lead.behaviorScore}%
                    </div>
                    <div className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Intent</div>
                  </div>
                </div>
                <p className="text-slate-600 mb-6 italic text-sm">"{lead.inquiry}"</p>
                
                <button 
                  className={cn(
                    "w-full py-3 rounded-md font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all",
                    analyzingId === lead.id ? "bg-slate-50 text-slate-400" : "bg-primary text-white hover:bg-accent"
                  )}
                  disabled={analyzingId !== null}
                >
                  {analyzingId === lead.id ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      <Sparkles size={16} />
                    </motion.div>
                  ) : (
                    <>Run Neural Audit</>
                  )}
                </button>
              </div>
            ))}
          </div>

          <div className="bg-primary rounded-xl p-8 lg:p-12 text-white overflow-hidden relative border-l-8 border-accent">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 blur-[100px] rounded-full" />
            <div className="relative z-10 h-full flex flex-col">
              <h3 className="text-xl font-bold mb-8 flex items-center gap-2 border-b border-white/10 pb-4">
                <Sparkles className="text-accent" />
                Executive Intel
              </h3>

              <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                <AnimatePresence mode="wait">
                {analyzingId ? (
                  <motion.div
                    key="animating"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center py-20"
                  >
                    <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin mb-6" />
                    <p className="text-slate-400 font-bold text-xs uppercase tracking-[0.3em]">Processing Logic...</p>
                  </motion.div>
                ) : Object.keys(analyzedLeads).length > 0 ? (
                  <motion.div
                    key="results"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-8"
                  >
                    {mockLeads.map(lead => analyzedLeads[lead.id] && (
                      <div key={lead.id} className="border-l-4 border-accent pl-6 py-2 bg-white/5 rounded-r-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-white font-bold text-xs uppercase tracking-widest">{lead.name}</span>
                          <span className={cn(
                            "px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase",
                            analyzedLeads[lead.id].priority === 'CRITICAL' ? "bg-danger/20 text-danger" : "bg-success/20 text-success"
                          )}>
                            {analyzedLeads[lead.id].priority}
                          </span>
                        </div>
                        <p className="text-lg font-bold text-white mb-1">
                          {analyzedLeads[lead.id].recommendedAction}
                        </p>
                        <p className="text-slate-400 text-sm font-medium">
                          {analyzedLeads[lead.id].insights}
                        </p>
                      </div>
                    ))}
                  </motion.div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-20 text-center">
                    <Brain size={48} className="text-white/10 mb-4" />
                    <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">Select record for logic audit</p>
                  </div>
                )}
              </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
