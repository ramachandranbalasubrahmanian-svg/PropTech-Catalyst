import React from 'react';
import { motion } from 'motion/react';
import { Database, AlertTriangle, Timer, CheckCircle2, Zap, Brain, TrendingDown } from 'lucide-react';

export const ProblemStatement = () => {
  const currentIssues = [
    {
      title: "Fragmented Data Silos",
      desc: "Property history and buyer intent stuck in disconnected systems.",
      icon: Database,
      tag: "Loss: $1.2M/yr",
      tagColor: "bg-red-100 text-red-800",
      iconColor: "bg-red-50 text-danger",
    },
    {
      title: "Manual Valuation Cycle",
      desc: "Appraisals rely on spreadsheets, taking 7-14 days per unit.",
      icon: Timer,
      tag: "TAT: 14 Days",
      tagColor: "bg-red-100 text-red-800",
      iconColor: "bg-red-50 text-danger",
    },
    {
      title: "Unqualified Lead Fatigue",
      desc: "Sales spend 70% time calling low-intent leads.",
      icon: TrendingDown,
      tag: "Conv: 2.1%",
      tagColor: "bg-red-100 text-red-800",
      iconColor: "bg-red-50 text-danger",
    },
  ];

  const aiSolutions = [
    {
      title: "Unified Intelligence Layer",
      desc: "Real-time data lake aggregating internal and external GIS records.",
      icon: Brain,
      tag: "100% Visibility",
      tagColor: "bg-emerald-100 text-emerald-800",
      iconColor: "bg-emerald-50 text-success",
    },
    {
      title: "Automated Valuation Models",
      desc: "Neural networks provide instant, precise market estimates.",
      icon: Zap,
      tag: "TAT: < 5 Mins",
      tagColor: "bg-emerald-100 text-emerald-800",
      iconColor: "bg-emerald-50 text-success",
    },
    {
      title: "Predictive Lead Scoring",
      desc: "AI identifies ready-to-buy signals from digital footprints.",
      icon: CheckCircle2,
      tag: "Conv: 12.4%",
      tagColor: "bg-emerald-100 text-emerald-800",
      iconColor: "bg-emerald-50 text-success",
    },
  ];

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto" id="problems">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-extrabold tracking-tight text-primary mb-4 uppercase">
          PropTech Transformation Engine
        </h2>
        <p className="text-lg text-slate-500 max-w-3xl mx-auto font-medium">
          Executive Strategy & ROI Roadmap: Replacing inefficient manual cycles with AI-native execution.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* CURRENT STATE */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-xl border border-border shadow-sm flex flex-col overflow-hidden"
        >
          <div className="px-6 py-4 border-b border-border flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-danger"></div>
            <h3 className="font-bold text-primary uppercase tracking-wider text-sm">Current State: Process-Poor</h3>
          </div>
          <div className="p-8 space-y-8 flex-grow">
            {currentIssues.map((issue, idx) => (
              <div key={idx} className="flex gap-4 pb-8 border-b border-slate-50 last:border-0 last:pb-0">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center shrink-0 ${issue.iconColor}`}>
                  <issue.icon size={22} />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-primary">{issue.title}</h4>
                  <p className="text-sm text-slate-500 leading-relaxed mb-2">{issue.desc}</p>
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${issue.tagColor}`}>
                    {issue.tag}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* AI-POWERED */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl border border-border shadow-sm flex flex-col overflow-hidden"
        >
          <div className="px-6 py-4 border-b border-border flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-success"></div>
            <h3 className="font-bold text-primary uppercase tracking-wider text-sm">AI-Powered: Data-Rich Future</h3>
          </div>
          <div className="p-8 space-y-8 flex-grow">
            {aiSolutions.map((solution, idx) => (
              <div key={idx} className="flex gap-4 pb-8 border-b border-slate-50 last:border-0 last:pb-0">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center shrink-0 ${solution.iconColor}`}>
                  <solution.icon size={22} />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-primary">{solution.title}</h4>
                  <p className="text-sm text-slate-500 leading-relaxed mb-2">{solution.desc}</p>
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${solution.tagColor}`}>
                    {solution.tag}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
